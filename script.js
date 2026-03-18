/* ══════════════════════════════════════
   DATA
══════════════════════════════════════ */
const NICKS=['Premii 💕','Pakhiii 🕊️','Sweetheart 🌸','Golappp 🌹','Bou 💍','Valobashaa 💖','Valobashiii 💝','Dreamy ✨','Beautiful 🌙','Happiness 🌟','Gift 🎁','Bebs 🫶','Queen 👑','Bibijan 💫'];

const MSGS=[
  {ic:'☪️',tx:'<em>Eid Mubarak my Bibijan.</em>',tag:'Eid Greeting'},
  {ic:'🕊️',tx:`I don't need Eid Salami, my Bibijan…<br><em>My Eid Salami is the peace I feel when you are beside me.</em>`,tag:'Peace'},
  {ic:'😊',tx:`<em>My Eid Salami is your laugh,</em><br>because every time you smile, <em>my world becomes brighter.</em>`,tag:'Your Smile'},
  {ic:'🎁',tx:`People search for gifts on Eid,<br>but <em>Allah already gave me the most beautiful gift - you.</em>`,tag:"Allah's Gift"},
  {ic:'🤲',tx:`Every Eid dua I make has only one wish…<br><em>May Allah keep you in my life forever.</em>`,tag:'My Dua'},
  {ic:'💖',tx:`If someone asks me what my Eid happiness is,<br>I will simply say: <em>it is you, my Premii.</em>`,tag:'My Happiness'},
  {ic:'🌙',tx:`My dream is simple - <em>celebrating Eid with you in this world,</em><br>and <em>walking beside you in Jannatul Ferdous.</em>`,tag:'Our Dream'},
  {ic:'✨',tx:`I don't need Eid Salami.<br><em>My Eid Salami is your beautiful smile.</em>`,tag:'Beautiful'},
  {ic:'👁️',tx:'<em>My Eid Salami is the happiness in your eyes.</em>',tag:'Your Eyes'},
  {ic:'💍',tx:'<em>My Eid Salami is hearing you call me your husband.</em>',tag:'My Heart'},
  {ic:'⏳',tx:'<em>My Eid Salami is every moment I spend with you.</em>',tag:'Every Moment'},
  {ic:'🌱',tx:'<em>You are my best investment in life.</em><br><em>You are my dua that Allah answered.</em>',tag:'Forever'},
  {ic:'🌸',tx:`Every Eid I only ask Allah one thing -<br><em>Keep you beside me forever.</em>`,tag:'One Wish'},
  {ic:'💫',tx:`You are not just my Eid joy.<br><em>You are my every day joy, my Bibijan.</em>`,tag:'My Joy'},
];

const TL=[
  {date:'February 14, 2020',ev:'First Meeting',em:'🤝',desc:'The universe quietly arranged our first encounter - two souls unknowingly beginning a beautiful journey.',future:false},
  {date:'May 10, 2023',ev:'First Crush',em:'✨',desc:"That flutter. That moment when the heart whispered something the mind wasn't ready to admit.",future:false},
  {date:'August 1, 2025',ev:'Second Crush',em:'🌟',desc:'In front of Motijheel Ideal School main gate - the heart spoke louder, and this time, it was undeniable.',future:false},
  {date:'June 17, 2025',ev:'Love Officially Began',em:'💕',desc:'The day two hearts became one. A day Basharul will carry in his heart for the rest of his life.',future:false},
  {date:'July 1, 2025',ev:'First Date',em:'🌙',desc:'A memory woven in moonlight - the first time the world felt perfectly complete.',future:false},
  {date:'Future - InshaAllah',ev:'Our Nikah',em:'💍',desc:'The day Allah seals our love with His blessing. The most beautiful chapter yet to be written.',future:true},
  {date:'Every Eid · Forever',ev:'Eid Together',em:'☪️',desc:'Every Eid celebrated side by side, from this world to Jannatul Ferdous - forever and always.',future:true},
];

const DREAMS=[
  {ic:'🌙',t:'Eid After Nikah',d:'Waking up beside you on Eid morning, praying Fajr together, starting every blessed day as one.'},
  {ic:'🤲',t:'Making Dua Together',d:'Raising our hands in prayer, two hearts making the same dua, wrapped in peace and gratitude.'},
  {ic:'🎁',t:'Eid Gifts for You',d:'Surprising you every Eid with something that makes your eyes light up - that smile is my greatest gift.'},
  {ic:'🌸',t:'Walking Under Moonlight',d:'Strolling under the crescent moon, your hand in mine, talking about everything and nothing.'},
  {ic:'👨‍👩‍👧',t:'Our Future Family',d:'A home filled with laughter, love, and the sound of little feet - built on faith and endless love.'},
  {ic:'🌟',t:'Jannatul Ferdous',d:"The ultimate dream - walking beside you in paradise, forever reunited in Allah's eternal grace."},
];

const WISHES=[
  {ic:'⭐',tx:'May Allah bless our nikah with love, peace and barakah',sub:'Our most precious wish 💍',em:'✨'},
  {ic:'🌸',tx:'May every morning we wake up together feel like Eid',sub:'Wishing for forever mornings 🌅',em:'🌸'},
  {ic:'🌙',tx:'May the crescent moon witness our love story grow beautiful',sub:'Under the same moon, always 🌙',em:'💫'},
  {ic:'🤲',tx:"May Allah make us each other's paradise in this world",sub:'A dua from his heart to Allah 🤍',em:'🌿'},
  {ic:'💫',tx:"May our children hear the story of how we fell in love",sub:'A legacy of love to pass on 👨‍👩‍👧',em:'💝'},
  {ic:'🌹',tx:'May I be the reason you smile every single day',sub:'His promise to you, my Premii 🌹',em:'💖'},
  {ic:'💖',tx:'May we celebrate 50 Eids together, hand in hand',sub:'From now until forever 💞',em:'🕊️'},
];

const RX=['❤️','😍','🥰','😭','🌸'];
const HPS=['💖','💝','💕','💗','🌸','✨','😘','🌹','🌙','⭐'];
const RKEY='eid_rx_v1';

/* ══════════════════════════════════════
   LOCK SCREEN
══════════════════════════════════════ */
const PASS='premii';
let petalRaf=null;

function initPetalCanvas(){
  const cv=document.getElementById('lpc'),ctx=cv.getContext('2d');
  cv.width=innerWidth;cv.height=innerHeight;

  // Stars
  const stars=Array.from({length:700},()=>({
    x:Math.random()*cv.width,y:Math.random()*cv.height,
    r:Math.random()*1.3,op:Math.random(),tw:Math.random()*Math.PI*2,tws:.008+Math.random()*.018
  }));

  // Petals
  class Petal{
    reset(init){
      this.x=Math.random()*cv.width;
      this.y=init?Math.random()*cv.height:-16;
      this.sz=5+Math.random()*9;
      this.vy=.55+Math.random()*1;
      this.vx=(Math.random()-.5)*.7;
      this.rot=Math.random()*Math.PI*2;
      this.rv=(Math.random()-.5)*.038;
      this.op=.25+Math.random()*.5;
      this.wave=Math.random()*Math.PI*2;
      this.wv=.010+Math.random()*.013;
      this.col=Math.random()<.5?'245,184,204':'255,200,210';
    }
    constructor(){this.reset(true)}
    update(){this.y+=this.vy;this.wave+=this.wv;this.x+=Math.sin(this.wave)*.6+this.vx;this.rot+=this.rv;if(this.y>cv.height+14)this.reset(false)}
    draw(){ctx.save();ctx.translate(this.x,this.y);ctx.rotate(this.rot);ctx.globalAlpha=this.op;ctx.beginPath();ctx.ellipse(0,0,this.sz*.32,this.sz*.9,0,0,Math.PI*2);ctx.fillStyle=`rgb(${this.col})`;ctx.fill();ctx.restore()}
  }
  const petals=Array.from({length:30},()=>new Petal());

  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    stars.forEach(s=>{s.tw+=s.tws;const a=s.op*(.5+.5*Math.sin(s.tw));ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fillStyle=`rgba(255,245,220,${a})`;ctx.fill()});
    petals.forEach(p=>{p.update();p.draw()});
    petalRaf=requestAnimationFrame(draw);
  }
  draw();
  window.addEventListener('resize',()=>{cv.width=innerWidth;cv.height=innerHeight});
}

function togglePwd(){
  const i=document.getElementById('lpwd'),b=document.getElementById('leye');
  if(i.type==='password'){i.type='text';b.textContent='🙈'}else{i.type='password';b.textContent='👁'}
}

function tryUnlock(){
  const v=document.getElementById('lpwd').value.trim().toLowerCase();
  const e=document.getElementById('lerr');
  if(v===PASS){e.classList.remove('show');doUnlock()}
  else{
    e.classList.add('show');
    const i=document.getElementById('lpwd');
    i.classList.add('shake');
    setTimeout(()=>i.classList.remove('shake'),500);
    spawnHearts(5);
  }
}

document.addEventListener('DOMContentLoaded',()=>{
  document.getElementById('lpwd').addEventListener('keydown',e=>{if(e.key==='Enter')tryUnlock()});
  document.getElementById('sinp').addEventListener('keydown',e=>{if(e.key==='Enter')checkSecret()});
  initPetalCanvas();
  initBG();
  buildBand();buildNicks();buildMsgs();buildTL();buildDreams();buildWishes();
  initCursor();
});

function doUnlock(){
  const lock=document.getElementById('lock');
  lock.classList.add('exit');
  spawnHearts(22);launchConfetti();
  setTimeout(()=>{
    lock.style.display='none';
    if(petalRaf)cancelAnimationFrame(petalRaf);
    const site=document.getElementById('site');
    site.style.display='block';
    requestAnimationFrame(()=>requestAnimationFrame(()=>{site.classList.add('on')}));
    initScrollObs();initMusic();initGarden();
  },1900);
}

/* ══════════════════════════════════════
   CURSOR
══════════════════════════════════════ */
function initCursor(){
  const c=document.getElementById('cur'),d=document.getElementById('curdot');
  if(!c)return;
  let mx=0,my=0,cx=0,cy=0;
  document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;d.style.left=mx+'px';d.style.top=my+'px'});
  (function loop(){cx+=(mx-cx)*.14;cy+=(my-cy)*.14;c.style.left=cx+'px';c.style.top=cy+'px';requestAnimationFrame(loop)})();
}

/* ══════════════════════════════════════
   GALAXY
══════════════════════════════════════ */
function initBG(){
  initGalaxy();initAurora();initMoon();initClouds();
}

function initGalaxy(){
  const cv=document.getElementById('gc'),ctx=cv.getContext('2d');
  const mob=innerWidth<600,N=mob?900:2400;
  let W,H,stars=[],shooters=[];
  let scroll=0;
  window.addEventListener('scroll',()=>scroll=scrollY,{passive:true});

  function resize(){W=cv.width=innerWidth;H=cv.height=innerHeight}
  function mkS(){
    const band=Math.random()<.44;
    let x,y;
    if(band){const t=Math.random();x=t*W+(Math.random()-.5)*W*.28;y=t*H*.5+H*.14+(Math.random()-.5)*H*.2}
    else{x=Math.random()*W;y=Math.random()*H}
    return{x,y,r:Math.random()<.55?Math.random()*.85:Math.random()<.87?Math.random()*1.5:Math.random()*2.4,a:.14+Math.random()*.7,tw:Math.random()*Math.PI*2,tws:.007+Math.random()*.016,band,drift:(Math.random()-.5)*.011,warm:Math.random()<.35}
  }
  function mkShot(){return{x:Math.random()*W,y:Math.random()*H*.38,vx:4+Math.random()*5,vy:2.8+Math.random()*3.2,life:1,dec:.022+Math.random()*.012,len:65+Math.random()*85}}

  function draw(){
    ctx.clearRect(0,0,W,H);
    const n1=ctx.createRadialGradient(W*.32,H*.26,0,W*.32,H*.26,W*.4);
    n1.addColorStop(0,'rgba(35,12,85,.13)');n1.addColorStop(1,'transparent');
    ctx.fillStyle=n1;ctx.fillRect(0,0,W,H);
    const n2=ctx.createRadialGradient(W*.71,H*.64,0,W*.71,H*.64,W*.36);
    n2.addColorStop(0,'rgba(70,20,50,.09)');n2.addColorStop(1,'transparent');
    ctx.fillStyle=n2;ctx.fillRect(0,0,W,H);
    const bg=ctx.createLinearGradient(0,H*.1,W,H*.68);
    bg.addColorStop(0,'transparent');bg.addColorStop(.3,'rgba(185,175,255,.035)');bg.addColorStop(.5,'rgba(205,195,255,.055)');bg.addColorStop(.7,'rgba(185,175,255,.035)');bg.addColorStop(1,'transparent');
    ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);

    stars.forEach(s=>{
      s.tw+=s.tws;const a=s.a*(.54+.46*Math.sin(s.tw));
      const px=(s.x+s.drift*scroll+W*3)%W;
      ctx.beginPath();ctx.arc(px,s.y,s.r*.5,0,Math.PI*2);
      ctx.fillStyle=s.warm?`rgba(255,235,190,${a})`:s.band?`rgba(198,188,255,${a})`:`rgba(255,255,255,${a})`;
      ctx.fill();
      if(s.r>1.8){ctx.beginPath();ctx.arc(px,s.y,s.r*1.6,0,Math.PI*2);ctx.fillStyle=`rgba(255,245,230,${a*.055})`;ctx.fill()}
    });

    if(Math.random()<.0025)shooters.push(mkShot());
    shooters=shooters.filter(s=>s.life>0);
    shooters.forEach(s=>{
      s.x+=s.vx;s.y+=s.vy;s.life-=s.dec;
      const g=ctx.createLinearGradient(s.x,s.y,s.x-s.vx*s.len/5,s.y-s.vy*s.len/5);
      g.addColorStop(0,`rgba(255,248,200,${s.life*.88})`);g.addColorStop(1,'rgba(255,248,200,0)');
      ctx.beginPath();ctx.moveTo(s.x,s.y);ctx.lineTo(s.x-s.vx*s.len/5,s.y-s.vy*s.len/5);
      ctx.strokeStyle=g;ctx.lineWidth=1.7;ctx.stroke();
    });
    requestAnimationFrame(draw);
  }
  resize();stars=Array.from({length:N},mkS);draw();
  window.addEventListener('resize',()=>{resize();stars=Array.from({length:N},mkS)},{passive:true});
}

function initAurora(){
  const cv=document.getElementById('ac'),ctx=cv.getContext('2d');
  let W,H,t=0;
  function resize(){W=cv.width=innerWidth;H=cv.height=innerHeight*.44}
  function draw(){
    ctx.clearRect(0,0,W,H);
    for(let i=0;i<4;i++){
      const y=H*(.18+i*.2+Math.sin(t*.28+i)*.075);
      const g=ctx.createLinearGradient(0,y-55,0,y+55);
      const c=['rgba(70,130,255,.042)','rgba(110,50,200,.032)','rgba(190,70,155,.026)','rgba(50,170,130,.022)'][i];
      g.addColorStop(0,'transparent');g.addColorStop(.5,c);g.addColorStop(1,'transparent');
      ctx.beginPath();ctx.moveTo(0,y);
      for(let x=0;x<=W;x+=18)ctx.lineTo(x,y+Math.sin((x/W+t*.38+i)*Math.PI*3)*26);
      ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();
      ctx.fillStyle=g;ctx.fill();
    }
    t+=.005;requestAnimationFrame(draw);
  }
  resize();draw();window.addEventListener('resize',resize,{passive:true});
}

function initMoon(){
  if(typeof THREE==='undefined')return;
  const cv=document.getElementById('mc');
  const sz=parseInt(getComputedStyle(cv).width)||160;
  const ren=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
  ren.setPixelRatio(Math.min(devicePixelRatio,2));
  ren.setSize(sz,sz);ren.setClearColor(0,0);
  const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.1,100);
  cam.position.z=3.5;
  const moon=new THREE.Mesh(new THREE.SphereGeometry(1,64,64),new THREE.MeshStandardMaterial({color:0xf5ead0,roughness:.77,metalness:.04,emissive:new THREE.Color(0x3a2800),emissiveIntensity:.27}));
  sc.add(moon);
  [.06,.13].forEach((d,i)=>sc.add(new THREE.Mesh(new THREE.SphereGeometry(1+d,32,32),new THREE.MeshBasicMaterial({color:0xffe080,transparent:true,opacity:.045/(i+1),side:THREE.BackSide}))));
  sc.add(new THREE.AmbientLight(0x102244,.32));
  const ml=new THREE.DirectionalLight(0xfff5cc,3.7);ml.position.set(-2.2,.9,1.6);sc.add(ml);
  let t=0;
  (function loop(){requestAnimationFrame(loop);t+=.003;moon.rotation.y=t*.32;moon.rotation.x=Math.sin(t*.17)*.048;ml.position.x=-2.2+Math.sin(t*.11)*.16;ren.render(sc,cam)})();
  function rsz(){const s=Math.min(innerWidth*.13,190);cv.style.width=s+'px';cv.style.height=s+'px';ren.setSize(s,s)}
  window.addEventListener('resize',rsz,{passive:true});
}

function initClouds(){
  const layer=document.getElementById('cl');
  [{t:'9%',sc:1.65,op:.062,cd:'50s',dl:'0s'},{t:'5%',sc:1.15,op:.048,cd:'66s',dl:'13s'},{t:'17%',sc:1.95,op:.068,cd:'42s',dl:'5s'},{t:'4%',sc:.92,op:.040,cd:'74s',dl:'27s'},{t:'21%',sc:1.45,op:.052,cd:'57s',dl:'38s'}].forEach((c,i)=>{
    const d=document.createElement('div');
    d.className='cld';
    d.style.cssText=`top:${c.t};left:0;--cd:${c.cd};--cdl:${c.dl};--cop:${c.op};transform:scale(${c.sc})`;
    d.innerHTML=`<svg width="510" height="112" viewBox="0 0 510 112" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="255" cy="76" rx="224" ry="38" fill="rgba(255,248,240,.86)"/><ellipse cx="160" cy="64" rx="112" ry="49" fill="rgba(255,248,240,.8)"/><ellipse cx="325" cy="61" rx="97" ry="44" fill="rgba(255,248,240,.76)"/><ellipse cx="220" cy="50" rx="86" ry="48" fill="rgba(255,252,245,.86)"/><ellipse cx="358" cy="51" rx="70" ry="40" fill="rgba(255,252,245,.7)"/><ellipse cx="112" cy="68" rx="66" ry="34" fill="rgba(255,248,240,.66)"/><ellipse cx="395" cy="46" rx="50" ry="28" fill="rgba(255,236,150,.1)"/></svg>`;
    layer.appendChild(d);
  });
}

function initLanterns(){
  const wrap=document.getElementById('lwrap');
  [{l:'7%',ld:'15s',ldd:'1s',c:'#f0c060'},{l:'17%',ld:'20s',ldd:'5s',c:'#f5b8cc'},{l:'69%',ld:'13s',ldd:'3s',c:'#c9a4f0'},{l:'82%',ld:'17s',ldd:'8s',c:'#ffe89a'},{l:'48%',ld:'22s',ldd:'11s',c:'#f5b8cc'},{l:'33%',ld:'16s',ldd:'15s',c:'#c9a4f0'},{l:'58%',ld:'19s',ldd:'19s',c:'#f0c060'}].forEach((l,i)=>{
    const d=document.createElement('div');
    d.className='lantern';
    d.style.cssText=`left:${l.l};bottom:-10%;--ld:${l.ld};--ldl:${l.ldd};--lr:${(Math.random()-.5)*12}deg`;
    d.innerHTML=`<svg width="28" height="48" viewBox="0 0 28 48" fill="none"><line x1="14" y1="0" x2="14" y2="5" stroke="${l.c}" stroke-width="1.5"/><rect x="3" y="5" width="22" height="28" rx="11" fill="${l.c}" opacity="0.48"/><rect x="3" y="5" width="22" height="28" rx="11" fill="url(#lg${i})"/><rect x="1" y="5" width="26" height="4.5" rx="2.2" fill="${l.c}" opacity="0.72"/><rect x="1" y="28.5" width="26" height="4.5" rx="2.2" fill="${l.c}" opacity="0.72"/><line x1="14" y1="33" x2="14" y2="40" stroke="${l.c}" stroke-width="1.5"/><circle cx="14" cy="41" r="2.8" fill="${l.c}" opacity="0.52"/><defs><radialGradient id="lg${i}" cx="50%" cy="40%"><stop offset="0%" stop-color="white" stop-opacity="0.32"/><stop offset="100%" stop-color="${l.c}" stop-opacity="0"/></radialGradient></defs></svg>`;
    wrap.appendChild(d);
  });
}

/* ══════════════════════════════════════
   MARQUEE BAND
══════════════════════════════════════ */
function buildBand(){
  const msgs=['Eid Mubarak My Premii 💖','Valobashiii Valobashaa 😘','My Bibijan, my everything ✨','You are my answered dua 🤲','My Eid is you, my Premii 🌙','Ya Allah keep her mine forever 💍'];
  const bi=document.getElementById('band-inner');
  let html='';
  for(let r=0;r<3;r++) msgs.forEach(m=>{html+=`<span class="band-item">${m}</span><span class="band-item band-sep">✦</span>`});
  bi.innerHTML=html;
}

/* ══════════════════════════════════════
   NICKNAMES
══════════════════════════════════════ */
function buildNicks(){
  const c=document.getElementById('ncloud');
  NICKS.forEach((n,i)=>{
    const p=document.createElement('span');p.className='npill';p.textContent=n;
    p.addEventListener('click',()=>{p.classList.toggle('act');spawnHeartsAt(p.getBoundingClientRect().left+38,p.getBoundingClientRect().top,4)});
    c.appendChild(p);
  });
}

/* ══════════════════════════════════════
   MESSAGES
══════════════════════════════════════ */
function loadRx(){try{return JSON.parse(localStorage.getItem(RKEY)||'{}')}catch(e){return{}}}
function saveRx(r){try{localStorage.setItem(RKEY,JSON.stringify(r))}catch(e){}}

function buildMsgs(){
  const g=document.getElementById('mgrid'),rx=loadRx();
  MSGS.forEach((m,mi)=>{
    if(!rx[mi])rx[mi]={};
    const rxHtml=RX.map(e=>`<button class="rxb${rx[mi][e]?' on':''}" onclick="doRx(${mi},'${e}',this)">${e}<span class="rxn">${rx[mi][e]?'1':''}</span></button>`).join('');
    const c=document.createElement('div');c.className='mcard';c.style.transitionDelay=(mi*.065)+'s';
    c.innerHTML=`<span class="micon">${m.ic}</span><p class="mtext">${m.tx}</p><span class="mtag">${m.tag}</span><div class="mrx">${rxHtml}</div>`;
    g.appendChild(c);
  });
  saveRx(rx);
}

function doRx(mi,e,btn){
  const rx=loadRx();if(!rx[mi])rx[mi]={};
  rx[mi][e]=rx[mi][e]?0:1;saveRx(rx);
  const on=rx[mi][e];
  btn.classList.toggle('on',on);btn.querySelector('.rxn').textContent=on?'1':'';
  const r=btn.getBoundingClientRect();
  const p=document.createElement('div');p.className='rxburst';p.textContent=e;p.style.left=r.left+'px';p.style.top=r.top+'px';
  document.body.appendChild(p);setTimeout(()=>p.remove(),850);
  if(on)spawnHeartsAt(r.left+10,r.top,3);
}

/* ══════════════════════════════════════
   TIMELINE
══════════════════════════════════════ */
function buildTL(){
  const t=document.getElementById('tltrack');
  TL.forEach((ev,i)=>{
    const c=document.createElement('div');
    c.className='tcard'+(ev.future?' future':'');
    c.style.transitionDelay=(i*.1)+'s';
    c.innerHTML=`<div class="tcard-top"></div><span class="tcard-emoji">${ev.em}</span><p class="tcard-date">${ev.date}</p><p class="tcard-ev">${ev.ev}</p><p class="tcard-desc">${ev.desc}</p><p class="tcard-hint">Tap to expand ▾</p>`;
    c.addEventListener('click',()=>c.classList.toggle('open'));
    t.appendChild(c);
  });
}

/* ══════════════════════════════════════
   GARDEN
══════════════════════════════════════ */
let gFlowers=[],gType='rose',gRaf=null;

function setFtype(t,btn){
  gType=t;
  document.querySelectorAll('.gbtn').forEach(b=>b.classList.remove('sel'));
  btn.classList.add('sel');
}

function initGarden(){
  const wrap=document.querySelector('.gcanvas-wrap');
  const cv=document.getElementById('gcanvas'),ctx=cv.getContext('2d');
  cv.width=wrap.clientWidth;cv.height=wrap.clientHeight;

  try{gFlowers=JSON.parse(localStorage.getItem('eid_gv3')||'[]')}catch(e){gFlowers=[]}
  updGCnt();

  const handleInput=e=>{
    e.preventDefault();
    const rect=cv.getBoundingClientRect();
    const src=e.touches?e.changedTouches[0]:e;
    const x=(src.clientX-rect.left)*(cv.width/rect.width);
    const y=(src.clientY-rect.top)*(cv.height/rect.height);
    plantFlower(x,y);
  };
  cv.addEventListener('click',handleInput);
  cv.addEventListener('touchend',handleInput,{passive:false});

  function loop(){
    ctx.clearRect(0,0,cv.width,cv.height);
    gFlowers.forEach(f=>{f.age=Math.min(f.age+.012,1);f.sway+=f.sw;drawFlower(ctx,f)});
    gRaf=requestAnimationFrame(loop);
  }
  loop();
}

function plantFlower(x,y){
  const f={x,y,type:gType,age:0,sway:Math.random()*Math.PI*2,sw:.012+Math.random()*.010,sz:15+Math.random()*11};
  gFlowers.push(f);
  if(gFlowers.length>55)gFlowers.shift();
  try{localStorage.setItem('eid_gv3',JSON.stringify(gFlowers.slice(-55)))}catch(e){}
  updGCnt();spawnHearts(3);
}

function drawFlower(ctx,f){
  const s=f.sz*f.age,sw=Math.sin(f.sway)*2.5;
  ctx.save();ctx.translate(f.x+sw,f.y);ctx.scale(s/18,s/18);
  ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,20);ctx.strokeStyle=`rgba(70,155,55,${f.age*.65})`;ctx.lineWidth=2;ctx.stroke();
  if(f.type==='rose'){
    for(let p=0;p<5;p++){ctx.save();ctx.rotate(p*Math.PI*2/5);ctx.beginPath();ctx.ellipse(0,-8.5,4,7.5,0,0,Math.PI*2);ctx.fillStyle=`rgba(215,70,95,${f.age*.78})`;ctx.fill();ctx.restore()}
    ctx.beginPath();ctx.arc(0,0,3.5,0,Math.PI*2);ctx.fillStyle=`rgba(255,200,55,${f.age})`;ctx.fill();
  }else if(f.type==='lily'){
    for(let p=0;p<6;p++){ctx.save();ctx.rotate(p*Math.PI*2/6);ctx.beginPath();ctx.ellipse(0,-9,3,8.5,0,0,Math.PI*2);ctx.fillStyle=`rgba(240,175,195,${f.age*.76})`;ctx.fill();ctx.restore()}
    ctx.beginPath();ctx.arc(0,0,3,0,Math.PI*2);ctx.fillStyle=`rgba(255,235,90,${f.age})`;ctx.fill();
  }else{
    for(let p=0;p<8;p++){ctx.save();ctx.rotate(p*Math.PI/4);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-11);ctx.strokeStyle=`rgba(255,235,110,${f.age*.88})`;ctx.lineWidth=2.2;ctx.stroke();ctx.restore()}
    ctx.beginPath();ctx.arc(0,0,3,0,Math.PI*2);ctx.fillStyle=`rgba(255,255,175,${f.age})`;ctx.fill();
  }
  ctx.restore();
}
function updGCnt(){document.getElementById('gcnt').textContent=gFlowers.length}
function clearGarden(){gFlowers=[];localStorage.removeItem('eid_gv3');updGCnt()}

/* ══════════════════════════════════════
   LETTER
══════════════════════════════════════ */
let letterDone=false;
function openLetter(){
  if(letterDone)return;letterDone=true;
  document.getElementById('eflap3').classList.add('open');
  document.getElementById('eseal').classList.add('brkn');
  document.getElementById('lhint').style.opacity='0';
  setTimeout(()=>{document.getElementById('lpaper').classList.add('open');spawnHearts(10)},650);
}

/* ══════════════════════════════════════
   WISHES
══════════════════════════════════════ */
function buildWishes(){
  const g=document.getElementById('wgrid');
  WISHES.forEach((w,i)=>{
    const b=document.createElement('div');b.className='wstar';b.style.transitionDelay=(i*.07)+'s';
    b.innerHTML=`<span class="wsicon">${w.ic}</span><span class="wnum">Wish ${i+1}</span>`;
    b.addEventListener('click',()=>{
      document.querySelectorAll('.wstar').forEach(x=>x.classList.remove('wished'));
      b.classList.add('wished');
      document.getElementById('wtxt').textContent=w.em+' '+w.tx;
      document.getElementById('wsub').textContent=w.sub;
      document.getElementById('wpanel').classList.add('open');
      spawnHearts(4);
    });
    g.appendChild(b);
  });
}

/* ══════════════════════════════════════
   DREAMS
══════════════════════════════════════ */
function buildDreams(){
  const g=document.getElementById('dgrid');
  DREAMS.forEach((d,i)=>{
    const c=document.createElement('div');c.className='dcard';c.style.transitionDelay=(i*.08)+'s';
    c.innerHTML=`<span class="dicon">${d.ic}</span><p class="dtit">${d.t}</p><p class="ddesc">${d.d}</p>`;
    g.appendChild(c);
  });
}

/* ══════════════════════════════════════
   SECRET
══════════════════════════════════════ */
function checkSecret(){
  const v=document.getElementById('sinp').value.trim().toLowerCase();
  const e=document.getElementById('serr'),p=document.getElementById('proposal');
  if(v==='nikah2026'){
    e.classList.remove('show');p.style.display='block';
    launchConfetti();spawnHearts(35);
    setTimeout(()=>p.scrollIntoView({behavior:'smooth',block:'center'}),200);
  }else{
    e.classList.add('show');
    const i=document.getElementById('sinp');
    i.classList.add('shake');i.style.borderColor='#ff8899';
    setTimeout(()=>{i.classList.remove('shake');i.style.borderColor=''},650);
  }
}

/* ══════════════════════════════════════
   CONFETTI
══════════════════════════════════════ */
function launchConfetti(){
  const cv=document.getElementById('cc'),ctx=cv.getContext('2d');
  cv.width=innerWidth;cv.height=innerHeight;
  const cols=['#f0c060','#f5b8cc','#c9a4f0','#ffe89a','#fff','#ff6b9d','#ffd700'];
  const sh=['circle','rect','heart'];
  const ps=Array.from({length:200},()=>({x:Math.random()*cv.width,y:-20-Math.random()*450,vx:(Math.random()-.5)*3.8,vy:1.7+Math.random()*4.2,r:4+Math.random()*5.5,col:cols[Math.floor(Math.random()*cols.length)],rot:Math.random()*Math.PI*2,rv:(Math.random()-.5)*.13,sh:sh[Math.floor(Math.random()*sh.length)]}));
  let raf2;
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    let alive=0;
    ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.rot+=p.rv;p.vy+=.05;
      if(p.y>cv.height)return;alive++;
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.globalAlpha=Math.min(1,p.y<50?p.y/50:1);ctx.fillStyle=p.col;
      if(p.sh==='circle'){ctx.beginPath();ctx.arc(0,0,p.r,0,Math.PI*2);ctx.fill()}
      else if(p.sh==='rect'){ctx.fillRect(-p.r,-p.r/2,p.r*2,p.r)}
      else{ctx.beginPath();ctx.moveTo(0,-p.r*.55);ctx.bezierCurveTo(p.r,-p.r*1.1,p.r*1.4,p.r*.2,0,p.r);ctx.bezierCurveTo(-p.r*1.4,p.r*.2,-p.r,-p.r*1.1,0,-p.r*.55);ctx.fill()}
      ctx.restore();
    });
    if(alive>0)raf2=requestAnimationFrame(draw);else ctx.clearRect(0,0,cv.width,cv.height);
  }
  cancelAnimationFrame(raf2);draw();
}

/* ══════════════════════════════════════
   HEARTS
══════════════════════════════════════ */
function spawnHearts(n){
  for(let i=0;i<n;i++){
    setTimeout(()=>{
      const el=document.createElement('div');el.className='hp';
      el.textContent=HPS[Math.floor(Math.random()*HPS.length)];
      el.style.cssText=`left:${8+Math.random()*84}%;bottom:${18+Math.random()*50}%;font-size:${.78+Math.random()*1.1}rem;--hd:${1.8+Math.random()*2}s;--hr:${(Math.random()-.5)*28}deg;animation-delay:${Math.random()*.35}s`;
      document.body.appendChild(el);setTimeout(()=>el.remove(),3400);
    },i*65);
  }
}
function spawnHeartsAt(x,y,n){
  for(let i=0;i<n;i++){
    setTimeout(()=>{
      const el=document.createElement('div');el.className='hp';
      el.textContent=HPS[Math.floor(Math.random()*HPS.length)];
      el.style.cssText=`left:${x+(Math.random()-.5)*55}px;top:${y}px;font-size:${.78+Math.random()}rem;position:fixed;--hd:${1.4+Math.random()*1.4}s;--hr:${(Math.random()-.5)*22}deg;`;
      document.body.appendChild(el);setTimeout(()=>el.remove(),2400);
    },i*55);
  }
}

/* cursor trail */
(function(){let t=0;document.addEventListener('mousemove',e=>{t++;if(t%9!==0)return;const el=document.createElement('div');el.className='hp';el.textContent=HPS[Math.floor(Math.random()*HPS.length)];el.style.cssText=`left:${e.clientX-5}px;top:${e.clientY-5}px;font-size:10px;position:fixed;--hd:.9s;--hr:${(Math.random()-.5)*16}deg;`;document.body.appendChild(el);setTimeout(()=>el.remove(),1000)})})();

/* ══════════════════════════════════════
   SCROLL
══════════════════════════════════════ */
window.addEventListener('scroll',()=>{
  document.getElementById('prog').style.width=(scrollY/(document.body.scrollHeight-innerHeight)*100)+'%';
  const bt=document.getElementById('btop');
  scrollY>380?bt.classList.add('show'):bt.classList.remove('show');
},{passive:true});

function initScrollObs(){
  const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('V')}),{threshold:.1});
  document.querySelectorAll('section,#tl .sc').forEach(s=>obs.observe(s));
  document.querySelectorAll('.mcard,.tcard,.dcard,.wstar,.npill').forEach(el=>obs.observe(el));
  initTyping();initLanterns();
}

/* ══════════════════════════════════════
   TYPING
══════════════════════════════════════ */
function initTyping(){
  const phrases=["Every Eid becomes more beautiful because you are in my life.","You are my Eid happiness, my Premii.","My dua that Allah answered. 🤲","My Bibijan, my everything. 😘💖","Valobashiii Valobashaa forever. 💝"];
  let pi=0,ci=0,typing=true,pause=0;
  const el=document.getElementById('typed');
  function tick(){
    if(pause>0){pause--;setTimeout(tick,40);return}
    const ph=phrases[pi];
    if(typing){el.textContent=ph.substring(0,ci+1);ci++;if(ci>=ph.length){typing=false;pause=85}}
    else{el.textContent=ph.substring(0,ci-1);ci--;if(ci<=0){typing=true;pi=(pi+1)%phrases.length;pause=18}}
    setTimeout(tick,typing?55:26);
  }
  setTimeout(tick,400);
}

/* ══════════════════════════════════════
   MUSIC
══════════════════════════════════════ */
function initMusic(){
  let ac=null,master=null,playing=false;
  const btn=document.getElementById('mbtn');
  function create(){
    ac=new(window.AudioContext||window.webkitAudioContext)();
    master=ac.createGain();master.gain.setValueAtTime(.09,ac.currentTime);master.connect(ac.destination);
    const notes=[261.63,293.66,329.63,392,440,523.25,587.33,659.25];
    function playNote(f,st,dur){
      const o=ac.createOscillator(),g=ac.createGain(),fl=ac.createBiquadFilter();
      o.type='sine';o.frequency.setValueAtTime(f,ac.currentTime+st);
      fl.type='lowpass';fl.frequency.setValueAtTime(850,ac.currentTime);
      g.gain.setValueAtTime(0,ac.currentTime+st);
      g.gain.linearRampToValueAtTime(.065,ac.currentTime+st+1.5);
      g.gain.linearRampToValueAtTime(.065,ac.currentTime+st+dur-1.5);
      g.gain.linearRampToValueAtTime(0,ac.currentTime+st+dur);
      o.connect(fl);fl.connect(g);g.connect(master);
      o.start(ac.currentTime+st);o.stop(ac.currentTime+st+dur);
    }
    function loop(){
      if(!playing)return;
      notes.forEach((n,i)=>{playNote(n,i*1.15,10);playNote(n*.5,i*1.15+.6,9)});
      setTimeout(loop,notes.length*1.15*1000+3800);
    }
    loop();
  }
  btn.addEventListener('click',()=>{
    if(!playing){if(!ac)create();else if(ac.state==='suspended')ac.resume();playing=true;btn.textContent='🎶';btn.classList.add('on')}
    else{playing=false;if(ac)ac.suspend();btn.textContent='🎵';btn.classList.remove('on')}
  });
}

/* ══════════════════════════════════════
   CINEMATIC ENTRY
══════════════════════════════════════ */
(function(){
  const ov=document.createElement('div');
  ov.style.cssText='position:fixed;inset:0;background:#01010c;z-index:600000;pointer-events:none;transition:opacity 1.3s ease .4s;';
  document.body.appendChild(ov);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{ov.style.opacity='0';setTimeout(()=>ov.remove(),2000)}));
})();