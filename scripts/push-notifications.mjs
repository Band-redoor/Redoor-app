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
async function api(path,body){const res=await fetch('https://api.onesignal.com/'+path,{method:body?'POST':'GET',headers:{Authorization:'Key '+key,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})});if(!res.ok)throw Error('OneSignal HTTP '+res.status);return res.json()}
async function send(title,body,tags,id){const result=await api('notifications',{app_id,target_channel:'push',headings:{en:title},contents:{en:body},filters:tags.map(t=>({field:'tag',key:t,relation:'=',value:'1'})),url:base+'schedule.html',chrome_web_icon:base+'icons/icon-maskable.svg',idempotency_key:uuid(id)});if(result.errors&&!result.id)throw Error('OneSignal rejected notification');}
if(process.env.MODE==='check'){await api('apps/'+app_id);console.log('API connection OK');}
else if(process.env.MODE==='updates'){
const old=parse(execFileSync('git',['show',process.env.BEFORE+':events.js'],{encoding:'utf8'}));
const fields=['date','time','kstTime','location','ticketOpen','ticket','ticketLinks'];
for(const e of events.filter(e=>!e.yearly&&e.date>=today)){
const exact=old.find(o=>o.title===e.title&&o.date===e.date);
const candidates=old.filter(o=>o.title===e.title);
const prev=exact||(candidates.length===1&&events.filter(x=>x.title===e.title).length===1?candidates[0]:null);
const changed=prev?fields.filter(f=>JSON.stringify(prev[f]??'')!==JSON.stringify(e[f]??'')):[];
if(!prev||changed.length)await send(prev?'일정이 변경되었습니다':'새로운 일정이 등록되었습니다',e.date+' '+e.title+(e.time?' · '+e.time:''),['schedule'],process.env.GITHUB_SHA+e.date+e.title);
}}
else {
for(const e of events.filter(e=>!e.yearly&&e.date>=today&&e.ticketOpen)){
const m=e.ticketOpen.match(/(\d{4})\.\s*(\d{1,2})\.\s*(\d{1,2})\..*?(\d{1,2}):(\d{2})/);
if(!m)continue;
const p=x=>x.padStart(2,'0'), open=Date.parse(m[1]+'-'+p(m[2])+'-'+p(m[3])+'T'+p(m[4])+':'+m[5]+':00+09:00');
for(const n of [1440,30,15]){const due=open-n*60000;if(now>=due&&now<Math.min(open,due+10*60000))await send('티켓 오픈 '+(n===1440?'1일':n+'분')+' 전',e.title+' · '+m[4]+':'+m[5],['ticket','ticket_'+n],e.title+open+n);}
}}
