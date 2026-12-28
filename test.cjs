const {test}=require('node:test'),assert=require('node:assert/strict');
const run=require('./joypop.cjs'),{chromium}=require('playwright-core');
test('login, wrong member, read only, sign once and skip',async()=>{
 const b=await chromium.launch({channel:'chrome'});
 try{
 let clicks=0;
 const mock={newPage:async()=>{
  const p=await b.newPage();
  p.on('console',m=>{if(m.text()==='signed')clicks++});
  await p.route('**/*',r=>{
   const mine='<button>登入 / 註冊</button><button>Email 登入</button><input type=email><button>繼續</button><input type=password><button onclick="document.querySelector(\'input[type=password]\').remove()">登入</button><div class=user-info-item-id>42</div>';
   const days=Array.from({length:7},(_,i)=>'<div class="day-item '+(i===0?'today':'')+'"><span class=day-text>'+(i?'Day':'Today')+'</span><i class=future-img></i><span class=day-value>20</span></div>').join('');
   const card='<div class=daily-points-left-text>20</div><section class=daily-sign-in-card>'+days+'<button class="sign-action-btn '+(clicks?'signed-btn-box':'sign-btn-box')+'">'+(clicks?'已簽到':'簽到')+'</button></section><script>document.querySelector("button").onclick=function(){console.log("signed");this.className="sign-action-btn signed-btn-box";this.innerText="已簽到";document.querySelector(".daily-points-left-text").innerText="40"}</script>';
   return r.fulfill({contentType:'text/html;charset=utf-8',body:r.request().url().endsWith('/mine')?mine:card});
  });return p;
 }};
 const opts={email:'test@example.invalid',password:'test',id:'42',sign:false};
 const attempt=x=>run(mock,{...opts,...x},()=>{});
 let stage;
 await assert.rejects(run(mock,{...opts,id:'43',sign:true},s=>stage=s));
 assert.match(stage,/會員編號不符/);
 assert.equal((await attempt({})).state,'ready');assert.equal(clicks,0);
 assert.equal((await attempt({sign:true})).state,'success');
 assert.equal((await attempt({sign:true})).state,'already');assert.equal(clicks,1);
 }finally{await b.close()}
});
const {format,send}=require('./notify.cjs');
test('Telegram filter, masking, Taipei and points',async()=>{
 for(const state of ['ready','already'])assert.equal(await send(format({state}),{}),false);
 const text=format({state:'success',day:3,value:'20',after:'40.5',next:'30'},'abc@example.org',new Date('2026-12-21T16:05:00Z'));
 for(const v of ['a***@example.org','第 3 / 7 天','20 點','40.50 點','30 點','00:05'])assert.ok(text.includes(v));
 assert.ok(!text.includes('abc'));
 const sample={state:'success',day:3,before:'60',after:'120',value:'60',next:'80'};
 const now=new Date('2026-12-21T16:05:00Z');
 const github=format(sample,'abc@example.org',now);
 assert.ok(github.includes('💰 餘額 60.00 → 120.00 點'));
 assert.ok(github.includes('☁️ 執行來源 GitHub Actions'));
 assert.equal(github.replace('☁️ 執行來源 GitHub Actions','🖥 執行來源 Chrome'),format(sample,'abc@example.org',now,true));
 assert.match(format({stage:'登入失敗'}),/登入失敗/);
 assert.match(format({state:'test'}),/未登入/);
});
test('Telegram confirms target and never retries an ambiguous send',async()=>{
 const env={TELEGRAM_BOT_TOKEN:'1:mock',TELEGRAM_CHAT_ID:'-42'};
 let calls=0;
 const mock=async(_,opts)=>{
  calls++;assert.equal(JSON.parse(opts.body).chat_id,'-42');
  return {ok:true,json:async()=>({ok:true,result:{chat:{id:-42},message_id:1}})};
 };
 assert.equal(await send('test',env,mock),true);
 await assert.rejects(send('test',env,async()=>{calls++;throw Error()}));
 assert.equal(calls,2);
 await assert.rejects(send('test',env,async()=>({ok:true,json:async()=>({ok:true,result:{chat:{id:1},message_id:1}})})));
});

test('verified identity is masked in reports only',()=>{
 const {summary}=require('./joypop.cjs');
 for(const state of ['success','already','ready']){
  const text=summary({state},'sunny@example.org','1234567','會員一致');
  assert.ok(text.includes('s***@example.org')&&text.includes('123****'));
  assert.doesNotMatch(text,/sunny|1234567/);
 }
 for(const d of [null,undefined,{state:'unverified'}])assert.equal(summary(d,'abc@example.org','1234567','未完成'),'未完成');
 assert.doesNotMatch(summary({state:'already'},'x@example.org','1234','ok'),/x@|1234/);
});
test('seven-day rollover requires complete card and verifies first-day credit',async()=>{
 const b=await chromium.launch({channel:'chrome'});
 try{
 const p=await b.newPage();
 const inspect=require('./inspect.cjs');
 let clicks=0;p.on('console',m=>{if(m.text()==='credit')clicks++});
 const card='<div class=daily-points-left-text>640</div><div class=daily-sign-in-card>'+Array.from({length:7},(_,i)=>'<div class="day-item ispast"><span class=day-text>Day'+(i+1)+'</span><span class=day-value>'+[20,40,60,80,100,140,200][i]+'</span></div>').join('')+'<button class="sign-action-btn sign-btn-box" onclick="console.log(\'credit\');this.className=\'sign-action-btn signed-btn-box\';this.innerText=\'已簽到\';document.querySelector(\'.daily-points-left-text\').innerText=\'660\';document.querySelector(\'.day-text\').innerText=\'Today\';document.querySelectorAll(\'.day-item\').forEach((e,i)=>{e.className=\'day-item\'+(i===0?\' today ispast\':\'\')})">簽到</button></div>';
 await p.route('**/*',r=>r.fulfill({contentType:'text/html;charset=utf-8',body:card}));
 await p.goto('https://joypop.gg/h5/task/daily');
 const d=await p.evaluate(inspect);assert.equal(d.rollover,true);assert.equal(d.value,'20');assert.equal(clicks,0);
 assert.equal((await p.evaluate(inspect,{...d,before:'999'})).state,'changed');assert.equal(clicks,0);
 const result=await p.evaluate(inspect,d);assert.equal(result.state,'success');assert.equal(result.after,'660');assert.equal(result.day,1);assert.equal(clicks,1);
 assert.equal((await p.evaluate(inspect)).state,'already');assert.equal(clicks,1);
 await p.reload();await p.locator('.day-item').first().evaluate(e=>e.classList.remove('ispast'));
 assert.equal(await p.evaluate(inspect),null);
 }finally{await b.close()}
});
