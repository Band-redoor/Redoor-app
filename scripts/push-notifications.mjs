import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
const app_id='7a7133e8-e163-41d3-a34a-c870d9b66751';
const base='https://band-redoor.github.io/Redoor-app/';
const key=process.env.ONESIGNAL_API_KEY;
if(!key) throw Error('Missing API secret');
const parse=s=>vm.runInNewContext(s+'\nREDOOR_EVENTS',{}, {timeout:1000});
const events=parse(fs.readFileSync('events.js','utf8'));
const now=Date.now(), today=new Date(now+9*3600000).toISOString().slice(0,10);
const uuid=s=>{let h=crypto.createHash('sha256').update(s).digest('hex');return h.slice(0,8)+'-'+h.slice(8,12)+'-4'+h.slice(13,16)+'-8'+h.slice(17,20)+'-'+h.slice(20,32)};
async function api(path,body,method=body?'POST':'GET'){const res=await fetch('https://api.onesignal.com/'+path,{method,headers:{Authorization:'Key '+key,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})});if(!res.ok)throw Error('OneSignal HTTP '+res.status);return res.json()}
async function send(title,body,tags,id,when,name){const result=await api('notifications',{app_id,target_channel:'push',headings:{en:title},contents:{en:body},filters:tags.map(t=>({field:'tag',key:t,relation:'=',value:'1'})),url:base+'schedule.html',chrome_web_icon:base+'icons/icon-maskable.svg',idempotency_key:uuid(id),...(when?{send_after:new Date(when).toISOString(),name}: {})});if(result.errors&&!result.id)throw Error('OneSignal rejected notification');return result;}
if(process.env.MODE==='check'){await api('apps/'+app_id);console.log('API connection OK');}
else if(process.env.MODE==='updates'){
const old=parse(execFileSync('git',['show',process.env.BEFORE+':events.js'],{encoding:'utf8'}));
// Only new performances and first publication of a performance time send schedule pushes.
const hasTime=e=>/\b(?:[01]?\d|2[0-3]):[0-5]\d\b/.test(String(e?.time??''));
const scheduleHeading=(prev,e)=>!prev?'새로운 공연 일정이 등록되었습니다':!hasTime(prev)&&hasTime(e)?'공연 시간이 공개되었습니다':null;
for(const e of events.filter(e=>!e.yearly&&e.date>=today&&['LIVE','FESTIVAL'].includes(e.type))){
const exact=old.find(o=>o.title===e.title&&o.date===e.date);
const candidates=old.filter(o=>o.title===e.title);
const sameSlot=o=>o.date===e.date&&o.type===e.type&&o.location===e.location&&o.time===e.time;
const slots=old.filter(sameSlot);
const prev=exact||(candidates.length===1&&events.filter(x=>x.title===e.title).length===1?candidates[0]:null)||(slots.length===1&&events.filter(sameSlot).length===1&&!events.some(x=>x.title===slots[0].title&&x.date===slots[0].date)?slots[0]:null);
const heading=scheduleHeading(prev,e);
if(heading)await send(heading,e.date+' '+e.title+(e.time?' · '+e.time:''),['schedule'],process.env.GITHUB_SHA+e.date+e.title);
}}
function reminders(list){
 const out=new Map();
 for(const e of list.filter(e=>!e.yearly&&e.date>=today&&e.ticketOpen)){
 const m=e.ticketOpen.match(/(\d{4})\.\s*(\d{1,2})\.\s*(\d{1,2})\..*?(\d{1,2}):(\d{2})/);
 if(!m){console.warn('Unrecognized ticket date: '+e.title);continue;}
 const p=x=>x.padStart(2,'0'), open=Date.parse(m[1]+'-'+p(m[2])+'-'+p(m[3])+'T'+p(m[4])+':'+m[5]+':00+09:00');
 for(const n of [1440,30,15]){
 const due=open-n*60000;if(!Number.isFinite(due)||due<=now)continue;
 const id=uuid(e.title+'|'+open+'|'+n);
 out.set(id,{due,n,title:e.title,time:p(m[4])+':'+m[5]});
 }}
 return out;
}
if(process.env.MODE==='updates'||process.env.MODE==='reconcile'){
 const wanted=reminders(events);
 const existing=new Map();
 for(let offset=0;;offset+=50){
 const page=await api('notifications?app_id='+app_id+'&limit=50&offset='+offset);
 const items=page.notifications||[];
 for(const msg of items){
 if(typeof msg.name!=='string'||!msg.name.startsWith('REDOOR_AUTO_TICKET:')||msg.canceled)continue;
 const when=Number(msg.send_after)*1000;
 if(when>now)existing.set(msg.name.slice('REDOOR_AUTO_TICKET:'.length),msg);
 }
 if(items.length<50)break;
 }
 for(const [id,msg] of existing)if(!wanted.has(id)){
 await api('notifications/'+msg.id+'?app_id='+app_id,undefined,'DELETE');
 console.log('Cancelled obsolete reminder '+id);
 }
 for(const [id,x] of wanted)if(!existing.has(id)){
 const result=await send('티켓 오픈 '+(x.n===1440?'1일':x.n+'분')+' 전',x.title+' · '+x.time,['ticket','ticket_'+x.n],id+'|'+process.env.GITHUB_SHA,x.due,'REDOOR_AUTO_TICKET:'+id);
 console.log('Reservation result: '+(result.id?'created':'no recipients'));
 }
 console.log('Reconciliation complete; future reminders: '+wanted.size);
}
