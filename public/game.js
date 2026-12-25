(()=>{
const css=`@import url('https://fonts.googleapis.com/css2?family=Dela+Gothic+One&display=swap');
#bar,#info #help{display:none}#info,#map{top:64px}#map{width:min(240px,38%)}
.ov{position:fixed;inset:0;z-index:20;display:flex;overflow:auto;padding:16px;background:#08020fd9;backdrop-filter:blur(6px);text-align:center;color:#f5efff}
.home{background:radial-gradient(circle at 50% 0,#4c1d95,#160629 55%,#030106)}.cubes{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;opacity:.55}
.card{position:relative;margin:auto;width:min(420px,100%);background:linear-gradient(160deg,#1e0b3aee,#0a0314f2);border:1px solid #a78bfa66;border-radius:24px 4px;padding:22px;box-shadow:0 0 50px #7c3aed55}
h1,h2,.big{font-family:'Dela Gothic One',sans-serif;margin:4px 0 14px;text-shadow:0 4px 0 #4c1d95,0 0 24px #c084fc}h1{font-size:30px;line-height:1.35}
.ov button,#side button,#act{font:inherit;color:#fff;border:0;border-bottom:4px solid #2e1065;border-radius:12px;background:linear-gradient(#8b5cf6,#5b21b6);cursor:pointer}
.ov button{width:100%;margin:5px 0;padding:12px;font-weight:700}.ov button:active{transform:translateY(2px)}.ov button:disabled{filter:grayscale(1);opacity:.5}
.ov button.sub{background:#1a0b30;border:1px solid #7c3aed}
.slots{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:4px;margin:10px 0}.slots b{border-bottom:3px solid #a78bfa;height:36px;font:24px/36px 'Dela Gothic One',sans-serif}
.keys{display:grid;grid-template-columns:repeat(var(--c),1fr);gap:4px;margin-bottom:10px}.ov .keys button{margin:0;padding:10px 0}
.grid{display:grid;grid-template-columns:repeat(var(--c,4),1fr);gap:8px;margin:10px 0}
.seat{border:1px solid #6d28d9;border-radius:12px;padding:8px 2px;background:#12062499;font-size:12px;overflow:hidden}.seat.empty{opacity:.35;border-style:dashed}.seat svg{width:44px;height:56px;display:block;margin:auto}
.ov .grid button{margin:0;padding:8px 2px;font-size:12px}.ic{width:56px;height:56px;display:block;margin:0 auto 4px;object-fit:contain;border-radius:12px;background:#000}.ic.xl{width:120px;height:120px}
#time{position:fixed;top:8px;left:50%;transform:translateX(-50%);width:min(240px,60vw);z-index:5;padding:5px 12px 8px;background:#12062be6;border:1px solid #7c3aed;border-radius:14px;text-align:center;color:#fff;font-size:13px}
#time div{height:5px;background:#ffffff22;border-radius:3px;margin-top:4px}#time i{display:block;height:100%;border-radius:3px;background:linear-gradient(90deg,#f0abfc,#8b5cf6)}
#side{position:fixed;right:10px;top:46%;z-index:5;display:flex;flex-direction:column;gap:8px}#side button{width:62px;padding:8px 2px;font-size:11px}#side span{display:block;font-size:22px}
#act{position:fixed;left:50%;transform:translateX(-50%);bottom:64px;z-index:5;padding:12px 22px}
#toast{position:fixed;top:72px;left:50%;transform:translateX(-50%);z-index:30;max-width:88vw;width:max-content;padding:10px 18px;background:#2e1065f2;color:#fff;border-radius:12px;pointer-events:none}#toast:empty,[hidden]{display:none!important}`;
const css2=`#map{top:112px}#who{position:fixed;top:66px;right:10px;z-index:5;padding:7px 14px;background:#0b0306e6;border:1px solid #e0102a;border-radius:8px;color:#fff;font-weight:700}
.ov.home{background:linear-gradient(135deg,#7a0014 0 7%,#2a0007 7% 11%,#6b0012 11% 14%,#050102 14% 84%,#3a000a 84% 89%,#8a0018 89%);backdrop-filter:none;font-family:serif}
.home .card{width:min(640px,100%);background:none;border:0;box-shadow:none;padding:6px 0}.home h1,.home h2{text-shadow:0 0 14px #e0102a}
.hex,.home button{position:relative;z-index:0;background:#e0102a!important;border:0!important;border-radius:0;clip-path:polygon(22px 0,calc(100% - 22px) 0,100% 50%,calc(100% - 22px) 100%,22px 100%,0 50%)}
.hex::before,.home button::before{content:'';position:absolute;inset:2px;z-index:-1;background:#0d0205;clip-path:inherit}
.home .keys button{clip-path:none;border:1px solid #a30f24!important;background:#14040a!important}.home .keys button::before{display:none}
.home .slots b{border-color:#e0102a}.crown{color:#e0102a;font-size:34px;line-height:.8}.hex{padding:14px 30px;margin:0 0 14px}.num{font-size:clamp(36px,11vw,60px);letter-spacing:.12em;margin-left:18px}
.frame{border:2px solid #b30f26;border-radius:10px;background:#070103f2;padding:8px 14px 14px;margin-bottom:14px;text-align:left}.frame h3{margin:6px 0;padding-bottom:10px;border-bottom:2px solid #c0102a;font-weight:400}
.names{display:grid;grid-auto-flow:column;grid-template-rows:repeat(4,44px);column-gap:24px}.names div{line-height:44px;border-bottom:1px solid #ffffff22;white-space:nowrap;overflow:hidden}
.spin{display:inline-block;width:20px;height:20px;margin-right:12px;vertical-align:middle;border-radius:50%;border:3px dotted #ddd;animation:sp 1.6s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}
#op{position:fixed;inset:0;z-index:25;background:#000;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;padding:20px;overflow:auto;opacity:0;transition:opacity 2s}
#op.on{opacity:1}.story{color:#8fd8ff;text-shadow:0 0 8px #2aa8ff;font:clamp(18px,4.5vw,30px)/2 serif;white-space:pre-wrap;max-width:800px}
.medals{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;width:min(800px,100%)}.medals div{border:1px solid #2aa8ff;border-radius:10px;padding:14px 2px;font-size:14px}.medals b{display:block;font-size:24px;margin-top:8px;transition:transform .5s,color .5s}.medals b.up{color:#facc15;transform:scale(1.4)}
.rules{position:fixed;inset:0;z-index:35;background:#000;display:flex;flex-direction:column;color:#fff;text-align:center}.rules .pic{flex:1;overflow:auto;display:flex;min-height:0}.rules img{margin:auto;max-width:100%;max-height:100%}.rules img.zoom{max-width:none;max-height:none;width:240%;align-self:flex-start}
.rules nav{display:flex;justify-content:space-between;align-items:center;padding:8px}.rules button{font-size:20px;padding:10px 22px;background:#1d4ed8;color:#fff;border:0;border-radius:10px}`;
document.head.insertAdjacentHTML('beforeend','<style>'+css+css2+'</style>');
document.body.insertAdjacentHTML('beforeend',`<div id="time" hidden></div><div id="side" hidden><button id="bk"><span>📖</span>ルール Q</button><button id="it"><span>🎒</span>持ち物 E</button><button id="mic"><span>🎙</span>マイク</button></div>
<div id="who" hidden></div><button id="act" hidden></button><div id="toast"></div><div class="ov home" id="ov"></div>`);
const $=i=>document.getElementById(i),ov=$('ov');
let ws,me,myId,end=0,stream,pcs={},av={},toastT,token=sessionStorage.tk||(sessionStorage.tk=Math.random().toString(36).slice(2)),name='',code='',dead={},typing=null;
const tx=m=>ws?.readyState===1&&ws.send(JSON.stringify(m));
const toast=t=>{$('toast').textContent=t;clearTimeout(toastT);toastT=setTimeout(()=>$('toast').textContent='',4000)};
const cube=(x,y,k,r)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><path d="M0-30 26-15 0 0-26-15Z" fill="#c084fc"/><path d="M-26-15 0 0V30L-26 15Z" fill="#6d28d9"/><path d="M26-15 0 0V30L26 15Z" fill="#2e1065"/></g>`;
const CUBES='<svg class="cubes" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">'+[[35,80,1.5,-15],[360,130,1,22],[20,400,.7,8],[385,470,1.3,-25],[55,710,1.9,16],[330,740,.9,-8],[300,35,.5,30]].map(a=>cube(...a)).join('')+'</svg>';
const HERO='<svg viewBox="0 0 44 56"><g fill="#1b1b1d" stroke="#8b5cf6"><rect x="13" y="24" width="18" height="20"/><rect x="5" y="25" width="7" height="18"/><rect x="32" y="25" width="7" height="18"/><rect x="13" y="44" width="8" height="11"/><rect x="23" y="44" width="8" height="11"/><circle cx="22" cy="14" r="12"/></g><path d="M18 9v6M26 9v6M16 18q6 5 12 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
function panel(html,isHome){document.exitPointerLock?.();typing=null;window.uiOpen=true;ov.className='ov'+(isHome?' home':'');ov.innerHTML='<div class="card">'+html+'</div>';ov.hidden=false}
const close=()=>{ov.hidden=true;window.uiOpen=false;typing=null};
const card=()=>ov.querySelector('.card');
function btn(t,f,parent,cls){const b=document.createElement('button');b.innerHTML=t;b.onclick=()=>{b.blur();f()};if(cls)b.className=cls;(parent||card()).append(b);return b}
function box(cls,c){const d=document.createElement('div');d.className=cls;if(c)d.style.setProperty('--c',c);card().append(d);return d}
function keypad(chars,cols,max,value,set){const view=box('slots');view.style.setProperty('--n',max);const k=box('keys',cols);let v=value;
 const draw=()=>{view.innerHTML=Array.from({length:max},(_,i)=>'<b>'+(v[i]||'')+'</b>').join('');set(v)};
 typing=c=>{if(c==='⌫')v=v.slice(0,-1);else if(chars.includes(c)&&v.length<max)v+=c;draw()};
 [...chars,'⌫'].forEach(c=>btn(c,()=>typing(c),k));draw()}
function home(){panel('<div class="crown">♛</div><div class="hex"><h1 style="margin:0">心理頭脳<br>最強決定戦</h1></div><p>名前を入力（英字10文字まで）</p>',true);
 keypad('ABCDEFGHIJKLMNOPQRSTUVWXYZ',7,10,name,v=>name=v);
 const need=f=>()=>name?f():toast('名前を入力してください');
 btn('ルーム作成',need(()=>enter()));btn('ルーム参加',need(join),null,'sub')}
function join(){let pin='';panel('<h2>ルーム参加</h2><p>4桁の番号を入力</p>',true);keypad('1234567890',5,4,'',v=>pin=v);
 btn('参加する',()=>pin.length===4?enter(pin):toast('4桁の番号を入力してください'));btn('戻る',home,null,'sub')}
addEventListener('keydown',e=>{if(!typing)return;const c=e.code==='Backspace'?'⌫':/^(Key|Digit|Numpad)([A-Z0-9])$/.exec(e.code)?.[2];if(c){e.preventDefault();typing(c)}});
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
const ITEMS={gun:['拳銃','指定した人は次の犠牲タイムに死ぬ','<path d="M8 18h46v14H34l-4 6 4 18H18l4-20H8z" fill="#cbd5e1"/>'],virus:['ウイルス','1人を感染させる。毎日、番号の両隣へ広がる','<path d="M32 4v56M4 32h56M12 12l40 40M52 12 12 52" stroke="#4ade80" stroke-width="5"/><circle cx="32" cy="32" r="17" fill="#16a34a"/>'],pen:['筆ペン','1人の役職を知る。30%で嘘、同じ人の2回目は本当','<path d="M44 6l14 14-28 28-14-14z" fill="#f87171"/><path d="M16 34l14 14L6 58z" fill="#e5e7eb"/>'],cure:['薬','自分のウイルスを消す','<g transform="rotate(45 32 32)"><rect x="20" y="6" width="24" height="52" rx="12" fill="#fff"/><path d="M20 32V18a12 12 0 0 1 24 0v14z" fill="#f472b6"/></g>'],delay:['即時薬','1人の死亡を1日延ばす','<path d="M16 6h32v6L36 32l12 20v6H16v-6l12-20L16 12z" fill="#fbbf24"/>'],syringe:['注射器','半径5mの1人が免疫細胞を持つなら抗体を得る','<g transform="rotate(45 32 32)" fill="#bae6fd"><path d="M24 14h16v32H24zM30 46h4v18h-4zM30 2h4v12h-4zM20 2h24v5H20z"/></g>'],antibody:['抗体','研究室で使うと薬の開発が始まる','<path d="M32 60V34L10 8M32 34 54 8" stroke="#a78bfa" stroke-width="10" fill="none" stroke-linecap="round"/>']};
const icon=(k,cls='')=>`<img class="ic ${cls}" src="/icons/${k}.png" alt="" onerror="this.outerHTML=ITEMS_SVG('${k}','${cls}')">`;
window.ITEMS_SVG=(k,cls)=>`<svg class="ic ${cls}" viewBox="0 0 64 64">${ITEMS[k][2]}</svg>`;
function items(){if(!me?.alive)return;panel('<h2>持ち物</h2>');const g=box('grid',3),own=Object.entries(me.items).filter(x=>x[1]>0);
 own.forEach(([k])=>btn(icon(k)+ITEMS[k][0],()=>detail(k),g,'sub'));if(!own.length)g.outerHTML='<p>使えるアイテムはありません</p>';btn('閉じる',close)}
function detail(k){panel(icon(k,'xl')+'<h2>'+ITEMS[k][0]+'</h2><p>'+ITEMS[k][1]+'</p>');
 btn('使用する',()=>{if(k==='cure'||k==='antibody'){tx({t:'use',item:k});return close()}
  panel('<h2>誰に使う？</h2>');const P=window.G.player,g=box('grid',4);
  me.list.filter(p=>p.alive&&(k!=='syringe'||p.id!==myId&&av[p.id]&&Math.hypot(av[p.id].position.x-P.x,av[p.id].position.z-P.z)<=5))
   .forEach(p=>btn(HERO+p.no+'. '+p.name,()=>{tx({t:'use',item:k,target:p.id});close()},g,'sub'));btn('やめる',close,null,'sub')});btn('戻る',items,null,'sub')}
function book(){if(opening||document.querySelector('.rules'))return;document.exitPointerLock?.();window.uiOpen=true;viewer(()=>window.uiOpen=!ov.hidden)}
$('bk').onclick=book;$('it').onclick=items;$('mic').onclick=()=>{const t=stream?.getAudioTracks()[0];if(t){t.enabled=!t.enabled;$('mic').innerHTML=t.enabled?'<span>🎙</span>マイク':'<span>🔇</span>OFF'}};
addEventListener('keydown',e=>{if(!me||e.repeat||typing||opening)return;if(e.code==='KeyQ')book();if(e.code==='KeyE')items();if(e.code==='KeyF')act?.()});
let act,mon,ring,booth,doorState=[],sent=0;
function label(text,w,h,size){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),bg=g.createLinearGradient(0,0,w,h);bg.addColorStop(0,'#3b0764');bg.addColorStop(1,'#0b0316');g.fillStyle=bg;g.fillRect(0,0,w,h);g.strokeStyle='#c084fc';g.lineWidth=h/30;g.strokeRect(0,0,w,h);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='bold '+size+'px sans-serif';
 text.forEach((t,i)=>g.fillText(t,w/2,h*(i+1)/(text.length+1),w-20));const x=new G.T.CanvasTexture(c);x.colorSpace=G.T.SRGBColorSpace;return x}
function world(){if(mon)return;const{T,scene,W}=G,[x,z]=W(478,121);
 const g=new T.Group();g.position.set(x,23,z+1.5);g.rotation.x=.3;mon=new T.Mesh(new T.PlaneGeometry(23.9,14),new T.MeshBasicMaterial({toneMapped:false}));mon.position.z=.2;g.add(mon);scene.add(g);
 const [bx,bz]=W(478,130);booth={x:bx,z:bz};const green=new T.MeshBasicMaterial({color:0x15803d});
 for(const [w,h,d,dx,y,dz] of [[1.8,2.4,.1,0,1.2,-.7],[.1,2.4,1.4,-.9,1.2,0],[.1,2.4,1.4,.9,1.2,0],[1.9,.1,1.5,0,2.45,0],[.3,.3,.15,0,1.2,-.58]]){
  const m=new T.Mesh(new T.BoxGeometry(w,h,d),w===.3?new T.MeshBasicMaterial({color:0xef4444}):green);m.position.set(bx+dx,y,bz+dz);scene.add(m)}
 ring=new T.Mesh(new T.RingGeometry(0,5,64),new T.MeshBasicMaterial({color:0xfacc15,transparent:true,opacity:.42,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.04;ring.add(new T.Mesh(new T.RingGeometry(4.85,5,64),new T.MeshBasicMaterial({color:0xfacc15})));scene.add(ring)}
function avatar(p){const{T,scene,hero}=G,g=hero.clone(true),mats=[];g.visible=true;
 g.traverse(o=>{if(o.material){o.material=o.material.clone();o.material.transparent=true;mats.push(o.material)}});
 const n=new T.Mesh(new T.CircleGeometry(.17,24),new T.MeshBasicMaterial({map:label([String(p.no)],128,128,80),toneMapped:false}));n.position.set(0,.85,-.18);n.rotation.y=Math.PI;
 const tag=new T.Sprite(new T.SpriteMaterial({map:label([p.name],256,64,36)}));tag.position.y=2.05;tag.scale.set(1,.25,1);
 g.add(n,tag);g.userData={mats,limbs:g.children.slice(1,5),walk:0};scene.add(g);return av[p.id]=g}
let opening=0;
function viewer(onClose){const d=document.createElement('div');d.className='rules';let n=1;
 d.innerHTML='<div class="pic"><img></div><nav><button>◀</button><span></span><button>▶</button></nav>';
 const img=d.querySelector('img'),[l,r]=d.querySelectorAll('button'),info=d.querySelector('span');
 const show=()=>{img.src='/rules/'+n+'.jpg';img.className='';l.style.visibility=n>1?'visible':'hidden';r.style.visibility=n<2?'visible':'hidden'};
 l.onclick=()=>{n=1;show()};r.onclick=()=>{n=2;show()};img.onclick=()=>img.classList.toggle('zoom');
 if(onClose){const b=document.createElement('button');b.textContent='閉じる';b.onclick=()=>{d.remove();onClose()};info.after(b)}
 show();document.body.append(d);return{d,info}}
async function intro(m){const id=++opening,wait=s=>new Promise(r=>setTimeout(r,s*1000)),live=()=>id===opening;
 close();window.uiOpen=true;document.exitPointerLock?.();
 const op=document.createElement('div');op.id='op';document.body.append(op);await wait(.05);op.classList.add('on');
 ov.hidden=false;await wait(2);ov.hidden=true;
 const story=async(text,sec)=>{if(!live())return;op.innerHTML='<div class="story"></div>';const e=op.firstChild,t0=Date.now();
  for(const c of text){if(!live())return;e.textContent+=c;await wait(.06)}await wait(Math.max(0,sec-(Date.now()-t0)/1000))};
 if(m.first){
  await story('『デビルズ・プラン ルール説明』\n予選として５つのゲームを行います。ゲームで勝利や活躍することでメダルを獲得します。',7);
  await story('予選で５ゲーム終了時点で最もメダルを獲得している人がファイナリスト１人目となります。',5);
  await story('ファイナリスト１人を除くプレイヤーでエクストラゲームを行います。その後時点で最もメダルを所持している人がファイナリスト２人目になります',6);
  await story('ファイナリスト２名には決勝戦として１vs１のゲームを行い優勝者が決まります。',4);
  await story('メダルは現在１枚ずつ配布しています。このメダルが０枚になってしまうと、脱落となり、そのプレイヤーはゲーム終了です。',5);
  if(!live())return;op.innerHTML='<div class="medals">'+m.list.map(p=>'<div>'+p.name+'<b>🏅 0</b></div>').join('')+'</div>';
  await wait(1.5);op.querySelectorAll('b').forEach((b,i)=>{b.textContent='🏅 '+m.list[i].medals+'  (+1)';b.className='up'});await wait(3.5);
  op.classList.remove('on');await wait(2)}
 if(!live())return;op.innerHTML='<div class="story">予選第一ゲーム『ウイルス』開始</div>';op.classList.add('on');await wait(5);
 if(!live())return;const v=viewer();for(let s=60;s>0&&live();s--){v.info.textContent='開始まで '+s+'秒';await wait(1)}v.d.remove()}
function endIntro(){opening=0;$('op')?.remove();document.querySelectorAll('.rules').forEach(e=>e.remove())}
function on(m){
 if(m.t==='note')return toast(m.text);
 if(m.t==='joined'){myId=m.id;return m.peers.forEach(id=>peer(id,true))}
 if(m.t==='rtc')return rtc(m.from,m.d);
 if(m.t==='lobby'){code=m.code;if(opening||me&&me.phase!=='end')return;
  const PERSON='<svg width="22" height="22" viewBox="0 0 24 24" fill="#ddd" style="vertical-align:middle;margin-right:14px"><circle cx="12" cy="7" r="5"/><path d="M2 23c0-13 20-13 20 0z"/></svg>';
  panel('<div class="crown">♛</div><div class="hex">ルーム番号<b class="num">'+m.code+'</b></div><div class="frame"><h3>'+PERSON+'参加プレイヤー　'+m.list.length+' / 8</h3><div class="names" style="grid-template-columns:repeat('+(m.list.length>4?2:1)+',1fr)">'+m.list.map(p=>'<div>'+PERSON+p.name+'</div>').join('')+'</div></div>',true);
  const host=m.list[0].id===myId||m.list[0].name===name;
  if(host&&m.list.length>=m.min)btn('ゲーム開始',()=>tx({t:'start'}));else card().insertAdjacentHTML('beforeend','<div class="hex"><i class="spin"></i>ゲームの開始を待っています…</div>');return}
 if(m.t==='open')return intro(m);
 if(!window.G)return;world();
 if(m.t==='me'){me=m;myId=m.id;end=Date.now()+m.left;$('side').hidden=false;$('who').hidden=false;$('who').textContent=me.role+'｜番号 '+me.no;dead={};m.list.forEach(p=>dead[p.id]=!p.alive)}
 if(m.t==='role'){endIntro();opening=0;Object.values(av).forEach(g=>G.scene.remove(g));av={};panel('<h1>あなたは<br>'+me.role+'です</h1><p>番号 '+me.no+'</p>');setTimeout(close,5000)}
 if(m.t==='tp')G.go(['',m.px,m.py,0]);
 if(m.t==='door'){const d=G.doors[m.i];if(d){d.target=m.v;doorState[m.i]=m.v}}
 if(m.t==='monitor'){mon.material.map=label(m.lines,1024,600,70);mon.material.needsUpdate=true;toast(m.lines.join(' / '))}
 if(m.t==='pos')for(const [id,x,z,yaw] of m.ps){if(id===myId)continue;const p=me.list.find(q=>q.id===id);if(!p)continue;const g=av[id]||avatar(p);const u=g.userData,moved=Math.hypot(x-g.position.x,z-g.position.z)>.03;u.walk+=moved?1:0;const sw=moved?Math.sin(u.walk)*.7:0;u.limbs.forEach((l,i)=>l.rotation.x=i===0||i===3?-sw:sw);g.position.set(x,0,z);g.rotation.y=yaw;
   g.visible=!dead[id]||!me.alive;u.mats.forEach(q=>q.opacity=dead[id]?.3:1)}
 if(m.t==='end'){panel('<h2>'+m.title+'</h2>'+m.res.map(r=>'<p>'+r+'</p>').join(''));btn('もう一度（作成者）',()=>tx({t:'start'}));btn('閉じる',close)}}
window.tickGame=now=>{if(!me||!mon)return;const P=G.player;ring.position.x=P.x;ring.position.z=P.z;
 const left=Math.max(0,end-Date.now());$('time').hidden=me.phase!=='day';
 $('time').innerHTML=me.day+'日目　残り '+Math.floor(left/60000)+':'+String(Math.floor(left/1000)%60).padStart(2,'0')+'<div><i style="width:'+Math.min(100,left/2400)+'%"></i></div>';
 if(now-sent>100){sent=now;tx({t:'pos',x:P.x,z:P.z,yaw:G.yaw()});
  G.doors.forEach((d,i)=>{if(d.target!==(doorState[i]||0)){doorState[i]=d.target;tx({t:'door',i,v:d.target})}});
  for(const id in pcs){const g=av[id];pcs[id].a.muted=!(g&&Math.hypot(g.position.x-P.x,g.position.z-P.z)<=5&&(!dead[id]||!me.alive))}}
 const lab=P.x>49&&P.x<73&&P.z>-37&&P.z<-3;
 act=me.alive&&me.phase==='day'?(Math.hypot(P.x-booth.x,P.z-booth.z)<2?()=>tx({t:'check'}):lab&&me.role==='ドクター'?()=>tx({t:'lab'}):null):null;
 $('act').hidden=!act;if(act){$('act').textContent=lab?'研究する (F)':'感染を確認 (F)';$('act').onclick=act}};
home();
})();
