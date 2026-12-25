const http=require('http'),fs=require('fs'),{WebSocketServer}=require('ws');
const MIN=+process.env.MIN_PLAYERS||8, DAY=+process.env.DAY_MS||240000, rooms={};
const srv=http.createServer((q,r)=>{ const ic=q.url.match(/^\/(icons|rules)\/([a-z0-9]+)\.(png|jpg)$/);
 if(ic){const path=__dirname+'/public/'+ic[1]+'/'+ic[2]+'.'+ic[3];if(!fs.existsSync(path)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':ic[3]==='png'?'image/png':'image/jpeg'});return fs.createReadStream(path).pipe(r)}
 const f=q.url.split('?')[0]==='/game.js'?'game.js':'map.html';
 r.writeHead(200,{'content-type':(f.endsWith('js')?'text/javascript':'text/html')+';charset=utf-8'});fs.createReadStream(__dirname+'/public/'+f).pipe(r)});
const ROLES=['サイエンティスト','記者','ドクター','サイコパス','探偵','市民','市民','市民'];
const rand=a=>a[Math.random()*a.length|0], mix=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const send=(p,m)=>p.ws?.readyState===1&&p.ws.send(JSON.stringify(m));
const all=(R,m)=>R.ps.forEach(p=>send(p,m)), note=(p,text)=>send(p,{t:'note',text});
const later=(R,ms,fn)=>R.timers.push(setTimeout(fn,ms));
const wolf=p=>p.role===ROLES[0], village=p=>['市民','記者','ドクター'].includes(p.role);
const lobby=R=>all(R,{t:'lobby',code:R.code,min:MIN,list:R.ps.map(p=>({name:p.name,medals:p.medals,id:p.id}))});
function state(R){for(const p of R.ps)send(p,{t:'me',id:p.id,no:p.no,role:p.role,alive:p.alive,items:p.items,day:R.day,phase:R.phase,left:R.end-Date.now(),
 list:R.ps.map(q=>({id:q.id,no:q.no,name:q.name,alive:q.alive}))})}
const hall=R=>mix([...Array(16).keys()]).slice(0,8).forEach((k,i)=>{const p=R.ps[i];if(p?.alive){const a=k*Math.PI/8;send(p,{t:'tp',px:478.5+55*Math.cos(a),py:225+55*Math.sin(a)})}});
function start(R){
 const roles=mix([ROLES[0],...mix(ROLES.slice(1)).slice(0,R.ps.length-1)]),nos=mix(R.ps.map((_,i)=>i+1));
 R.ps.forEach((p,i)=>Object.assign(p,{role:roles[i],no:nos[i],alive:true,inf:null,bonus:0,checked:false,seen:{},items:{}}));
 for(const p of R.ps){const it=p.items;
  if(wolf(p))Object.assign(it,{gun:1,virus:1,cure:1});
  if(p.role==='記者')it.pen=1;
  if(p.role==='探偵')it.gun=1}
 const others=R.ps.filter(p=>!wolf(p));rand(others).items.delay=1;
 const im=rand(others);im.bonus=1;
 Object.assign(R,{day:0,outbreaks:[],lab:0,shot:new Set(),over:false});
 R.phase='intro';state(R);hall(R);all(R,{t:'role'});later(R,5000,()=>newDay(R))}
const infect=(R,p)=>{if(p&&p.alive&&!p.inf)p.inf={day:R.day}};
function newDay(R){
 R.day++;R.phase='day';R.end=Date.now()+DAY;
 for(const o of R.outbreaks){const k=R.day-o.day;if(k>0&&k<=4)for(const d of[-k,k]){const no=(o.no-1+d+8)%8+1;infect(R,R.ps.find(p=>p.no===no))}}
 for(const p of R.ps){if(p.role==='記者')p.items.pen=1;if(p.role==='探偵')p.items.gun=1;if(p.role==='ドクター')p.got=false}
 state(R);all(R,{t:'monitor',lines:[R.day+'日目']});later(R,DAY,()=>ceremony(R))}
function ceremony(R){
 R.phase='night';state(R);hall(R);all(R,{t:'monitor',lines:['犠牲タイム']});
 later(R,5000,()=>{
  const dead=R.ps.filter(p=>p.alive&&(R.shot.has(p.id)||(p.inf&&R.day>=p.inf.day+1+p.bonus)));
  for(const p of dead){p.alive=false;p.died=R.day;p.items={}}
  R.shot.clear();state(R);
  all(R,{t:'monitor',lines:[dead.length?dead.map(p=>p.name+'さん死亡').join('　'):'死亡者なし','感染者'+R.ps.filter(p=>p.alive&&p.inf).length+'人']});
  later(R,20000,()=>check(R)||newDay(R))})}
function check(R){
 const s=R.ps.find(wolf),vil=!s.alive||R.won, w=!vil&&R.ps.every(p=>wolf(p)||!p.alive);
 if(!vil&&!w)return false;
 finish(R,w);return true}
function finish(R,w){
 R.timers.forEach(clearTimeout);R.timers=[];R.over=true;R.phase='end';const d=R.day;
 const res=R.ps.map(p=>{let m=0;
  if(wolf(p))m=w?5:0;else if(village(p))m=w?0:2;
  else if(p.role==='サイコパス'){const x=p.alive?(d>=6?6:0):p.died;m=!x?0:x<=2?5:x<=4?3:x===5?2:1}
  else m=(d<=3?5:d===4?3:d===5?2:1)-(w?1:0);
  p.medals+=m;return p.name+'（'+p.role+'） +'+m+' → 計'+p.medals+'枚'});
 state(R);all(R,{t:'end',title:(w?'人狼':'村人')+'陣営の勝利',res})}
const NAMES=['拳銃','ウイルス','筆ペン'];
function use(R,p,m){
 if(R.phase!=='day'||!p.alive||!p.items[m.item])return;
 const q=R.ps.find(x=>x.id===m.target), ok=q&&q.alive;
 const spend=()=>p.items[m.item]--;
 if(m.item==='gun'&&ok){spend();R.shot.add(q.id);note(p,q.name+'を撃ちました')}
 else if(m.item==='virus'&&ok){spend();infect(R,q);R.outbreaks.push({no:q.no,day:R.day});note(p,q.name+'を感染させました')}
 else if(m.item==='pen'&&ok){spend();const lie=!p.seen[q.id]&&Math.random()<.3;p.seen[q.id]=1;
  note(p,q.name+'の役職: '+(lie?rand([...new Set(ROLES)].filter(r=>r!==q.role)):q.role));if(wolf(q))note(q,'記者は '+p.name+' です')}
 else if(m.item==='cure'){spend();p.inf=null;note(p,'ウイルスを消しました')}
 else if(m.item==='delay'&&ok){spend();q.bonus++;note(p,q.name+'に即時薬を使いました')}
 else if(m.item==='syringe'&&ok&&q!==p&&Math.hypot(q.x-p.x,q.z-p.z)<=5){spend();note(q,'注射を刺された');
  const im=q.id===R.immune;if(im)p.items.antibody=1;note(p,im?'抗体を獲得しました':'免疫細胞はありませんでした')}
 else if(m.item==='antibody'&&inLab(p)){spend();R.lab=R.day;note(p,'開発開始。次の日に研究室へ来てください')}
 else note(p,'ここでは使えません');
 state(R)}
const inLab=p=>p.x>49&&p.x<73&&p.z>-37&&p.z<-3;
wss=new WebSocketServer({server:srv});
wss.on('connection',ws=>{let R,p;
 ws.on('message',raw=>{let m;try{m=JSON.parse(raw)}catch{return}if(!m)return;
  if(m.t==='enter'){if(p)return;
   if(!/^[A-Za-z]{1,10}$/.test(m.name))return;
   let code=m.code;if(!code){do code=String(1000+Math.random()*9000|0);while(rooms[code]);rooms[code]={code,ps:[],timers:[],phase:'lobby',day:0}}
   R=rooms[code];if(!R)return note({ws},'その部屋はありません');
   p=R.ps.find(x=>x.token===m.token);
   if(!p){if(R.phase!=='lobby'||R.ps.length>=8){R=null;return note({ws},'参加できません')}
    p={id:Math.random().toString(36).slice(2,8),token:m.token,name:m.name,medals:1,x:0,z:0,yaw:0};R.ps.push(p)}
   p.ws=ws;lobby(R);if(!['lobby','opening'].includes(R.phase))state(R);
   return send(p,{t:'joined',id:p.id,peers:R.ps.filter(x=>x!==p&&x.ws?.readyState===1).map(x=>x.id)})}
  if(!p)return;
  if(m.t==='pos'){p.x=+m.x||0;p.z=+m.z||0;p.yaw=+m.yaw||0}
  else if(m.t==='rtc'){const q=R.ps.find(x=>x.id===m.to);if(q)send(q,{t:'rtc',from:p.id,d:m.d})}
  else if(m.t==='door')all(R,{t:'door',i:m.i,v:m.v?1:0});
  else if(m.t==='start'&&p===R.ps[0]&&['lobby','end'].includes(R.phase)&&R.ps.length>=MIN){const first=!R.opened;R.opened=R.over=true;R.phase='opening';all(R,{t:'open',first,list:R.ps.map(x=>({name:x.name,medals:x.medals}))});
   later(R,+process.env.OPEN_MS||(first?100000:67000),()=>{R.won=false;start(R);R.immune=R.ps.find(x=>x.bonus)?.id})}
  else if(m.t==='use')use(R,p,m);
  else if(m.t==='check'&&R.phase==='day'&&p.alive&&!p.checked){p.checked=true;note(p,p.inf?'感染しています':'感染していません')}
  else if(m.t==='lab'&&R.phase==='day'&&p.alive&&p.role==='ドクター'&&inLab(p)){
   if(R.lab&&R.day>R.lab){R.won=true;finish(R,false)}else if(!p.got){p.got=true;p.items.syringe=1;state(R)}else note(p,'注射器は1日1回です')}
 });
 ws.on('close',()=>{if(!R||!p||p.ws!==ws)return;p.ws=null;
  if(R.phase==='lobby'){R.ps=R.ps.filter(x=>x!==p);lobby(R)}
  if(R.ps.every(x=>!x.ws))setTimeout(()=>{if(R.ps.every(x=>!x.ws)){R.timers.forEach(clearTimeout);delete rooms[R.code]}},60000)})});
setInterval(()=>{for(const R of Object.values(rooms))if(!['lobby','opening'].includes(R.phase))all(R,{t:'pos',ps:R.ps.map(p=>[p.id,p.x,p.z,p.yaw])})},100);
srv.listen(process.env.PORT||3000);
