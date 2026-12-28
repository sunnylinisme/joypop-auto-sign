const {chromium}=require('playwright-core');
const inspect=require('./inspect.cjs');
const fs=require('node:fs');
const base='https://joypop.gg/h5/';
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function run(browser,{email,password,id,sign},stage){
 const p=await browser.newPage({locale:'zh-TW',timezoneId:'Asia/Taipei'});
 p.setDefaultTimeout(12000);
 const click=text=>p.getByText(text,{exact:true}).click();
 const safe=()=>{if(p.url().split(/[?#]/)[0]!==base+'mine')throw Error()};
 stage('載入會員頁');
 await p.goto(base+'mine',{waitUntil:'domcontentloaded'});
 await click('登入 / 註冊');await click('Email 登入');
 stage('開啟 Email 登入');safe();
 await p.locator('input[type=email]:visible').fill(email);await click('繼續');
 const field=p.locator('input[type=password]:visible');await field.waitFor();
 stage('登入，可能需要額外驗證');safe();
 await field.fill(password);await click('登入');
 try{await field.waitFor({state:'hidden'})}catch(e){
  if(await p.getByText(/密碼錯誤|密碼不正確|帳號或密碼有誤|incorrect password/i).first().isVisible())stage('登入失敗，請核對帳號密碼');
  else if(await p.getByText(/驗證碼|人機驗證|captcha/i).first().isVisible())stage('登入需要額外驗證');
  throw e;
 }
 await wait(1500);
 stage('核對會員編號');
 await p.goto(base+'mine',{waitUntil:'domcontentloaded'});
 const member=(await p.locator('.user-info-item-id').innerText()).trim();
 if(member!==id){stage('會員編號不符，已停止');throw Error()}
 stage('辨識每日簽到卡片');
 await p.goto(base+'task/daily',{waitUntil:'domcontentloaded'});
 async function read(){
  for(let i=0;i<20;i++){
   await wait(600);const d=await p.evaluate(inspect);
   if(d&&d.after&&/^\d+(\.\d+)?$/.test(d.after))return d;
  }
  if(process.argv.includes('--diagnose')){
   const detail=await p.evaluate(()=>{
    const c=document.querySelectorAll('.daily-sign-in-card');
    return {cards:c.length,days:[...document.querySelectorAll('.daily-sign-in-card .day-item')].map(x=>({label:x.querySelector('.day-text')?.innerText,class:x.className,value:x.querySelector('.day-value')?.innerText})),buttons:[...document.querySelectorAll('.daily-sign-in-card button,.daily-sign-in-card .sign-action-btn')].map(x=>({text:x.innerText,class:x.className}))};
   });
   console.log('卡片診斷 '+JSON.stringify(detail));
  }
  throw Error();
 }
 const first=await read();
 if(first.state==='already'||!sign)return first;
 stage('送出前二次核對');
 await p.reload({waitUntil:'domcontentloaded'});
 const d=await read();
 if(d.state==='already')return d;
 if(d.state!=='ready'||first.day!==d.day||first.value!==d.value||first.before!==d.before||!!first.rollover!==!!d.rollover)throw Error();
 stage('簽到已嘗試，請人工核對，勿重複送出');
 const result=await p.evaluate(inspect,d).catch(()=>null);
 if(result&&['success','already'].includes(result.state))return result;
 await p.reload({waitUntil:'domcontentloaded'});
 const after=await read();if(after.state!=='already')throw Error();
 return {...after,state:'unverified'};
}
function summary(d,email,id,line){
 if(!d||!['success','ready','already'].includes(d.state))return line;
 const m=/^([a-z0-9])[^@\s]+@([a-z0-9.-]+)$/i.exec(email);
 const account=m?m[1]+'***@'+m[2]:'***';
 const member=/^\d{7,}$/.test(id)?id.slice(0,3)+'****':'****';
 return ['👤 帳號 `'+account+'`','🆔 會員編號 `'+member+'`','✅ '+line].join('  \n');
}
module.exports=run;
module.exports.summary=summary;
if(require.main===module)(async()=>{
 let stage='檢查設定',browser,msg,result;
 const {ACCOUNT:email,PASSWORD:password,MEMBER_ID:id}=process.env;
 const sign=process.argv.includes('--sign');
 try{
  if(!email||!password||!/^\d+$/.test(id))throw Error();
  stage='啟動 Chrome';
  const env={...process.env};for(const k of ['ACCOUNT','PASSWORD','MEMBER_ID'])delete env[k];
  browser=await chromium.launch({channel:'chrome',env});
  const d=await run(browser,{email,password,id,sign},x=>stage=x);
  if(d.state==='unverified') {stage='重查顯示已簽到，入帳未確認，請核對餘額';throw Error()}
  result=d;
  msg='會員一致 · '+({already:'今天已簽到',success:'簽到成功',ready:'可簽到（唯讀）'}[d.state]);
  if(d.day&&/^\d+$/.test(d.value))msg+=' · 第 '+d.day+' / 7 天 · '+d.value+' 點';
  if(/^\d+(\.\d+)?$/.test(d.after))msg+=' · 餘額 '+d.after;
 }catch{msg='未完成 · '+stage;process.exitCode=1}
 finally{if(browser)await browser.close()}
 if(sign){
  const text=require('./notify.cjs').format(result||{state:'error',stage},email);
  fs.writeFileSync('notice.json',JSON.stringify({text}),{mode:0o600});
 }
 const line=new Date().toLocaleString('zh-TW',{timeZone:'Asia/Taipei',hour12:false})+'（台灣） '+msg;
 console.log(line);
 const report=summary(result,email,id,line);
 fs.writeFileSync('status.txt',report+'\n');
 if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,report+'\n');
})();
