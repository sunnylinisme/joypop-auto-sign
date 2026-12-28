const fs=require('node:fs');
function format(d,email='',now=new Date(),chromeSource=false,uid=''){
 if(['already','ready'].includes(d.state))return '';
 const time=now.toLocaleString('zh-TW',{timeZone:'Asia/Taipei',hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'}).replace(/\s+/g,' ');
 const lines=['Joypop 每日簽到助手'];
 if(d.state==='test')lines.push('🧪 格式測試｜範例資料，未登入或簽到');
 const m=/^([a-z0-9])[^@\s]*@([a-z0-9.-]+)$/i.exec(email);
 if(m)lines.push('👤 '+m[1]+'***@'+m[2]);
 else if(uid)lines.push('👤 會員尾碼 '+uid.slice(-3));
 const valid=n=>/^\d+(\.\d+)?$/.test(n);
 if(d.state==='success'||d.state==='test'){
  lines.push('✅ 簽到成功');
  if(/^[1-7]$/.test(d.day))lines.push('📅 第 '+d.day+' / 7 天');
  if(valid(d.value))lines.push('🎁 今日獲得 '+d.value+' 點');
  if(valid(d.after))lines.push('💰 餘額 '+(valid(d.before)?Number(d.before).toFixed(2)+' → ':'')+Number(d.after).toFixed(2)+' 點');
  if(valid(d.next))lines.push('🎯 明日獎勵 '+d.next+' 點');
 }else lines.push('⚠️ 未完成 · '+(d.stage||'請查看執行紀錄'));
 lines.push(chromeSource?'🖥 執行來源 Chrome':'☁️ 執行來源 GitHub Actions','🕒 '+time+'（台灣）');
 return lines.join('\n');
}
async function send(text,env,request=fetch){
 if(!text)return false;
 const token=env.TELEGRAM_BOT_TOKEN?.trim(),chat_id=env.TELEGRAM_CHAT_ID?.trim();
 if(!/^\d+:[\w-]+$/.test(token)||! /^-?\d+$/.test(chat_id))throw Error();
 const res=await request('https://api.telegram.org/bot'+token+'/sendMessage',{
  method:'POST',headers:{'content-type':'application/json'},redirect:'error',
  signal:AbortSignal.timeout(12000),body:JSON.stringify({chat_id,text})
 });
 if(!res.ok)throw Error();
 const data=await res.json();
 if(data.ok!==true||String(data.result?.chat?.id)!==chat_id||!data.result.message_id)throw Error();
 return true;
}
module.exports={format,send};
if(require.main===module)(async()=>{
 const test=process.argv.includes('--test');
 if(!test&&[process.env.TELEGRAM_BOT_TOKEN,process.env.TELEGRAM_CHAT_ID].some(v=>!v||v==='NOT_CONFIGURED')){console.log('::warning::尚未設定 Telegram');return}
 if(test){
  const demo={state:'test',day:3,value:'60',before:'60.00',after:'120.00',next:'80'};
  const now=new Date();
  for(const chrome of process.env.PREVIEW_BOTH==='true'?[true,false]:[false]){
   await send(format(demo,'sample@example.com',now,chrome),process.env);
   console.log('Telegram 已確認傳送至指定對話 · '+(chrome?'Chrome':'GitHub Actions'));
  }
  return;
 }
 let text=format({state:'error'});
 if(!test&&fs.existsSync('notice.json'))text=JSON.parse(fs.readFileSync('notice.json','utf8')).text;
 console.log(await send(text,process.env)?'Telegram 已確認傳送至指定對話':'今天已簽到，略過通知');
})().catch(()=>{console.error('Telegram 未確認送達，請檢查 Secrets、Bot 權限與網路。');process.exitCode=1});
