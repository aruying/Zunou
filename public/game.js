(()=>{
const css=`#bar,#info #help{display:none}#info{top:64px}#map{top:64px}
.ov{position:fixed;inset:0;z-index:20;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:20px;overflow:auto;background:#0b0316e8;text-align:center}
.home{background:repeating-conic-gradient(from 30deg,#1c0836 0 60deg,#2e1065 0 120deg,#0b0316 0 180deg) 0 0/96px 166px}
.card{width:min(360px,92vw);max-height:90vh;overflow:auto;background:#10041fee;border:1px solid #8b5cf6;border-radius:14px;padding:18px}
.ov input,.ov button{width:100%;margin:4px 0;padding:12px;font-size:16px;background:#2e1065;border:1px solid #8b5cf6;border-radius:10px;color:#fff;box-sizing:border-box}
#time{position:fixed;top:8px;left:12px;right:12px;z-index:5;text-align:center}#time i{display:block;height:8px;background:#a855f7;border-radius:4px}
#side{position:fixed;right:12px;top:45%;z-index:5;display:flex;flex-direction:column;gap:8px}#side button,#act{padding:12px;background:#2e1065dd}
#act{position:fixed;left:50%;transform:translateX(-50%);bottom:64px;z-index:5}#toast{position:fixed;top:40%;left:0;right:0;z-index:30;text-align:center;font-size:20px;text-shadow:0 0 6px #000;pointer-events:none}[hidden]{display:none!important}`;
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');
document.body.insertAdjacentHTML('beforeend',`<div id="time"></div><div id="side" hidden><button id="bk">📖 ルール (Q)</button><button id="it">🎒 アイテム (E)</button><button id="mic">🎙 ON</button></div>
<button id="act" hidden></button><div id="toast"></div><div class="ov home" id="ov"></div>`);
const $=i=>document.getElementById(i),ov=$('ov');
let ws,me,myId,end=0,stream,pcs={},av={},toastT,token=sessionStorage.tk||(sessionStorage.tk=Math.random().toString(36).slice(2)),name='',code='',dead={};
const tx=m=>ws?.readyState===1&&ws.send(JSON.stringify(m));
const toast=t=>{$('toast').textContent=t;clearTimeout(toastT);toastT=setTimeout(()=>$('toast').textContent='',4000)};
function panel(html,home){document.exitPointerLock?.();ov.className='ov'+(home?' home':'');ov.innerHTML='<div class="card">'+html+'</div>';ov.hidden=false}
const btn=(t,f,parent)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;(parent||ov.firstChild).append(b);return b};
function home(){panel('<h1>心理頭脳<br>最強決定戦</h1><input id="nm" maxlength="10" placeholder="名前（英字10文字まで）">',true);
 $('nm').value=name;const go=c=>{name=$('nm').value;if(!/^[A-Za-z]{1,10}$/.test(name))return toast('英字で名前を入力してください');enter(c)};
 btn('ルーム作成',()=>go());btn('ルーム参加',()=>{name=$('nm').value;if(!/^[A-Za-z]{1,10}$/.test(name))return toast('英字で名前を入力してください');
  panel('<input id="pin" inputmode="numeric" maxlength="4" placeholder="4桁の番号">',true);btn('参加する',()=>enter($('pin').value));btn('戻る',home)})}
async function enter(c){
 try{stream=stream||await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true}})}catch{toast('マイクなしで参加します')}
 ws?.close();ws=new WebSocket(location.origin.replace('http','ws'));code=c||'';
 ws.onopen=()=>tx({t:'enter',name,code,token});ws.onmessage=e=>on(JSON.parse(e.data));
 ws.onclose=()=>{if(code&&me&&me.phase!=='end'){toast('再接続中…');setTimeout(()=>enter(code),2000)}}}
function peer(id,offer){pcs[id]?.pc.close();pcs[id]?.a.remove();
 const pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'}]}),a=new Audio();a.autoplay=true;a.muted=true;
 const o=pcs[id]={pc,a};stream?stream.getTracks().forEach(t=>pc.addTrack(t,stream)):offer&&pc.addTransceiver('audio',{direction:'recvonly'});
 pc.onicecandidate=e=>e.candidate&&tx({t:'rtc',to:id,d:{c:e.candidate}});pc.ontrack=e=>{a.srcObject=e.streams[0];a.play().catch(()=>{})};
 if(offer)pc.createOffer().then(d=>pc.setLocalDescription(d)).then(()=>tx({t:'rtc',to:id,d:{s:pc.localDescription}}));return o}
async function rtc(id,d){const o=d.s?.type==='offer'?peer(id):pcs[id];if(!o)return;
 try{if(d.s){await o.pc.setRemoteDescription(d.s);if(d.s.type==='offer'){await o.pc.setLocalDescription(await o.pc.createAnswer());tx({t:'rtc',to:id,d:{s:o.pc.localDescription}})}}else await o.pc.addIceCandidate(d.c)}catch(e){console.warn(e)}}
const ITEMS={gun:['🔫','拳銃','指定した人は次の犠牲タイムに死ぬ'],virus:['🦠','ウイルス','1人を感染させる。毎日、番号の両隣へ広がる'],pen:['🖌','筆ペン','1人の役職を知る。30%で嘘、同じ人の2回目は本当'],cure:['💊','薬','自分のウイルスを消す'],delay:['⏳','即時薬','1人の死亡を1日延ばす'],syringe:['💉','注射器','半径5mの1人が免疫細胞を持つなら抗体を得る'],antibody:['🧪','抗体','研究室で使うと薬の開発が始まる']};
function items(){if(!me?.alive)return;panel('<h2>アイテム</h2>');
 Object.entries(me.items).filter(x=>x[1]>0).forEach(([k])=>btn(ITEMS[k][0]+' '+ITEMS[k][1],()=>{
  panel('<h2>'+ITEMS[k][0]+ITEMS[k][1]+'</h2><p>'+ITEMS[k][2]+'</p>');
  btn('使用する',()=>{if(k==='cure'||k==='antibody'){tx({t:'use',item:k});return close()}
   panel('<h2>誰に使う？</h2>');const P=window.G.player;
   me.list.filter(p=>p.alive&&(k!=='syringe'||p.id!==myId&&av[p.id]&&Math.hypot(av[p.id].position.x-P.x,av[p.id].position.z-P.z)<=5))
    .forEach(p=>btn(p.no+' '+p.name,()=>{tx({t:'use',item:k,target:p.id});close()}));btn('やめる',close)});btn('戻る',items)}));
 btn('閉じる',close)}
const close=()=>ov.hidden=true;
function book(){panel('<h2>ルール</h2><p>人狼（サイエンティスト）は他の全員が死ねば勝ち。村人はサイエンティストを倒すか薬を完成させれば勝ち。</p><p>1日は4分。その後の犠牲タイムで撃たれた人と発症した人が死亡。感染は通常、翌日の犠牲タイムで発症。</p><p>ドクターは研究室で注射器を取り、抗体を見つけて研究室で使い、翌日また研究室へ。</p><p>中央ホールの緑の箱で、自分の感染を1回だけ確認できます。</p><p>会話は半径5m。死者の声は死者にだけ届きます。</p>');btn('閉じる',close)}
$('bk').onclick=book;$('it').onclick=items;$('mic').onclick=()=>{const t=stream?.getAudioTracks()[0];if(t){t.enabled=!t.enabled;$('mic').textContent=t.enabled?'🎙 ON':'🔇 OFF'}};
addEventListener('keydown',e=>{if(!me||e.repeat||e.target.tagName==='INPUT')return;if(e.code==='KeyQ')book();if(e.code==='KeyE')items();if(e.code==='KeyF')act?.()});
let act,mon,ring,booth,doorState=[],sent=0;
function label(text,w,h,size){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.fillStyle='#14062b';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='bold '+size+'px sans-serif';
 text.forEach((t,i)=>g.fillText(t,w/2,h*(i+1)/(text.length+1),w-20));const x=new G.T.CanvasTexture(c);x.colorSpace=G.T.SRGBColorSpace;return x}
function world(){if(mon)return;const{T,scene,W}=G,[x,z]=W(478,121);
 const g=new T.Group();g.position.set(x,23,z+1.5);g.rotation.x=.3;mon=new T.Mesh(new T.PlaneGeometry(23.9,14),new T.MeshBasicMaterial({toneMapped:false}));mon.position.z=.2;g.add(mon);scene.add(g);
 const [bx,bz]=W(478,130);booth={x:bx,z:bz};const green=new T.MeshBasicMaterial({color:0x15803d});
 for(const [w,h,d,dx,y,dz] of [[1.8,2.4,.1,0,1.2,-.7],[.1,2.4,1.4,-.9,1.2,0],[.1,2.4,1.4,.9,1.2,0],[1.9,.1,1.5,0,2.45,0],[.3,.3,.15,0,1.2,-.58]]){
  const m=new T.Mesh(new T.BoxGeometry(w,h,d),w===.3?new T.MeshBasicMaterial({color:0xef4444}):green);m.position.set(bx+dx,y,bz+dz);scene.add(m)}
 ring=new T.Mesh(new T.RingGeometry(0,5,48),new T.MeshBasicMaterial({color:0xfde68a,transparent:true,opacity:.18,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.04;scene.add(ring)}
function avatar(p){const{T,scene}=G,g=new T.Group(),mat=new T.MeshStandardMaterial({color:new T.Color().setHSL(p.no/8,.6,.5),transparent:true});
 const body=new T.Mesh(new T.CapsuleGeometry(.35,.9,4,10),mat),head=new T.Mesh(new T.SphereGeometry(.27,12,10),mat);body.position.y=.8;head.position.y=1.75;
 const n=new T.Mesh(new T.PlaneGeometry(.4,.4),new T.MeshBasicMaterial({map:label([String(p.no)],128,128,90)}));n.position.set(0,.85,-.37);n.rotation.y=Math.PI;
 const tag=new T.Sprite(new T.SpriteMaterial({map:label([p.name],256,64,40)}));tag.position.y=2.3;tag.scale.set(1.2,.3,1);
 g.add(body,head,n,tag);g.userData.mat=mat;scene.add(g);return av[p.id]=g}
function on(m){
 if(m.t==='note')return toast(m.text);
 if(m.t==='joined'){myId=m.id;return m.peers.forEach(id=>peer(id,true))}
 if(m.t==='rtc')return rtc(m.from,m.d);
 if(m.t==='lobby'){code=m.code;if(me&&me.phase!=='end')return;
  panel('<h2>パスワード '+m.code+'</h2>'+m.list.map(p=>'<p>'+p.name+'　🏅'+p.medals+'</p>').join('')+'<p>'+m.list.length+' / 8人</p>',true);
  if(m.list[0].name===name){const b=btn('ゲーム開始',()=>tx({t:'start'}));b.disabled=m.list.length<m.min}return}
 if(!window.G)return;world();
 if(m.t==='me'){me=m;myId=m.id;end=Date.now()+m.left;$('side').hidden=false;dead={};m.list.forEach(p=>dead[p.id]=!p.alive)}
 if(m.t==='role'){Object.values(av).forEach(g=>G.scene.remove(g));av={};panel('<h1>あなたは<br>'+me.role+'です</h1><p>番号 '+me.no+'</p>');setTimeout(close,5000)}
 if(m.t==='tp')G.go(['',m.px,m.py,0]);
 if(m.t==='door'){const d=G.doors[m.i];if(d){d.target=m.v;doorState[m.i]=m.v}}
 if(m.t==='monitor'){mon.material.map=label(m.lines,1024,600,70);mon.material.needsUpdate=true;toast(m.lines.join(' / '))}
 if(m.t==='pos')for(const [id,x,z,yaw] of m.ps){if(id===myId)continue;const p=me.list.find(q=>q.id===id);if(!p)continue;const g=av[id]||avatar(p);g.position.set(x,0,z);g.rotation.y=yaw;
   g.visible=!dead[id]||!me.alive;g.userData.mat.opacity=dead[id]?.3:1}
 if(m.t==='end'){panel('<h2>'+m.title+'</h2>'+m.res.map(r=>'<p>'+r+'</p>').join(''));btn('もう一度（作成者）',()=>tx({t:'start'}));btn('閉じる',close)}}
window.tickGame=now=>{if(!me||!mon)return;const P=G.player;ring.position.x=P.x;ring.position.z=P.z;
 const left=Math.max(0,end-Date.now());$('time').hidden=me.phase!=='day';
 $('time').innerHTML=me.day+'日目　残り '+Math.floor(left/60000)+':'+String(Math.floor(left/1000)%60).padStart(2,'0')+'<i style="width:'+Math.min(100,left/2400)+'%"></i>';
 if(now-sent>100){sent=now;tx({t:'pos',x:P.x,z:P.z,yaw:G.yaw()});
  G.doors.forEach((d,i)=>{if(d.target!==(doorState[i]||0)){doorState[i]=d.target;tx({t:'door',i,v:d.target})}});
  for(const id in pcs){const g=av[id];pcs[id].a.muted=!(g&&Math.hypot(g.position.x-P.x,g.position.z-P.z)<=5&&(!dead[id]||!me.alive))}}
 const lab=P.x>49&&P.x<73&&P.z>-37&&P.z<-3;
 act=me.alive&&me.phase==='day'?(Math.hypot(P.x-booth.x,P.z-booth.z)<2?()=>tx({t:'check'}):lab&&me.role==='ドクター'?()=>tx({t:'lab'}):null):null;
 $('act').hidden=!act;if(act){$('act').textContent=lab?'研究する (F)':'感染を確認 (F)';$('act').onclick=act}};
home();
})();
