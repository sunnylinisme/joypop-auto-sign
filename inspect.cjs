async function inspectSign(action=false,selectors={}){
 if(location.origin!=='https://joypop.gg'||location.pathname!=='/h5/task/daily')return null;
 const cards=document.querySelectorAll('.daily-sign-in-card'),c=cards[0];
 if(cards.length!==1)return null;
 const days=[...c.querySelectorAll('.day-item')],idx=days.findIndex(e=>/^(Today|今天|今日)$/i.test(e.querySelector('.day-text')?.innerText.trim()));
 const a=days[idx],points=e=>e?.querySelector('.day-value')?.innerText.trim();
 const balance=()=>document.querySelector('.daily-points-left-text')?.innerText.trim().replaceAll(',','')||'';
 const before=balance(),value=points(a);
 if(days.length!==7)return null;

 // Completed seven-day card is a rollover transition, not a missing Today.
 if(!a&&days.every(e=>e.classList.contains('ispast'))){
  const visible=e=>!!e?.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';
  const buttons=[...c.querySelectorAll(selectors.sign||'.sign-action-btn.sign-btn-box')].filter(e=>visible(e)&&e.innerText.trim()==='簽到');
  const reward=points(days[0]),button=buttons[0];
  if(buttons.length!==1||!/^\d+(\.\d+)?$/.test(before)||!Number(reward)||button.matches('[disabled],[aria-disabled=true],[aria-busy=true],.disabled')||getComputedStyle(button).pointerEvents==='none')return null;
  const data={state:'ready',rollover:true,day:1,value:reward,next:points(days[1]),before,after:before,progress:days.map(d=>[points(d),true]),element:button.className,today:'七天完成，待開啟新一輪'};
  if(!action)return data;
  if(!action.rollover||action.day!==1||action.value!==reward||action.before!==before)return {...data,state:'changed'};
  button.click();
  for(let i=0;i<20;i++){
   await new Promise(r=>setTimeout(r,500));
   const fresh=await inspectSign(false,selectors);
   const card=document.querySelector('.daily-sign-in-card'),items=card?.querySelectorAll('.day-item');
   const signed=card?.querySelector('.signed-btn-box')?.innerText.trim()==='已簽到';
   if(items?.length===7&&signed&&fresh?.day===1&&fresh.state==='already'&&Math.abs(Number(fresh.after)-Number(before)-Number(reward))<0.001)
    return {...fresh,state:'success',rollover:true,before,value:reward,next:points(items[1])};
  }
  return {...data,state:'unverified',after:balance()};
 }
 if(!a||!Number(value))return c.querySelector('.signed-btn-box')?.innerText.trim()==='已簽到'?{state:'already',day:null,value:null,before,after:before,progress:days.map(d=>[points(d),d.classList.contains('ispast')]),element:'signed-btn-box',today:'日期待確認'}:null;
 const visible=e=>!!e?.getClientRects().length&&getComputedStyle(e).visibility==='visible'&&getComputedStyle(e).opacity!=='0';
 const find=(q,t)=>{
  const current=document.querySelectorAll(".daily-sign-in-card");if(current.length!==1)return null;
  const matches=[...current[0].querySelectorAll(q)].filter(e=>visible(e)&&e.innerText.trim()===t);
  return matches.length===1?matches[0]:null;
 };
 const signed=()=>find(selectors.signed||'.sign-action-btn.signed-btn-box','已簽到');
 const b=signed()||find(selectors.sign||'.sign-action-btn.sign-btn-box','簽到');
 const data={day:idx+1,value,next:points(days[idx+1]),before,after:before,progress:days.map(d=>[points(d),d.classList.contains('ispast')]),element:b?.className||'未辨識',today:a.className};
 if(signed())return {...data,state:'already'};
 if(!b||!a.matches('.today:not(.ispast)')||!a.querySelector('.future-img')||b.matches('[disabled],[aria-disabled=true],[aria-busy=true],.disabled')||getComputedStyle(b).pointerEvents==='none'||!Number.isFinite(Number(before))||!before)return null;
 if(!action)return {...data,state:'ready'};
 if(action.day!==idx+1||action.value!==value||action.before!==before)return {...data,state:'changed'};
 b.click();
 for(let i=0;i<20;i++){
  await new Promise(r=>setTimeout(r,500));
  data.after=balance();
  const msg=document.querySelector('.redeem-preview')?.innerText.replace(/\s/g,'');
  const fresh=[...document.querySelectorAll(".daily-sign-in-card .day-item")];
  if(signed()&&fresh.length===7&&data.after&&Math.abs(Number(data.after)-Number(before)-Number(value))<0.001)return {...data,state:'success',element:signed().className,today:fresh[idx].className,confirmed:msg==='簽到成功+'+value+'點數',progress:fresh.map(d=>[points(d),d.classList.contains('ispast')])};
 }
 return {...data,state:'unverified'};
}
module.exports = inspectSign;
