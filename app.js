const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const COL=["#d4a62a","#2f8cff","#a855f7","#22c55e","#ef4444","#14b8a6"],COL2=["#5ec8ff","#ffe08a","#e0b3ff","#9bf0b5","#ffb3b3","#8ff0e2"];
const S=Object.assign({c1:COL[0],c2:COL2[0],font:"Amiri",fs:18,spd:1,rad:20,lh:2.05,lang:"ar",night:true,snd:true,focus:false,part:true,bgfx:true,hl:true},JSON.parse(localStorage.getItem("hg2")||"{}"));
const T=k=>(I18N[S.lang]||I18N.ar)[k];
function store(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
// ===== الصور القابلة للتغيير =====
const SLOTS=[["bg","الخلفية","assets/images/bg/bg.jpg",0],["adom","أدوم","assets/images/adom.png",1],["earth","الأرض","assets/images/earth.png",1],["p_ma","محمد علي","assets/images/portraits/muhammad-ali.png",1],["p_is","إسماعيل","assets/images/portraits/ismail.png",1],["p_or","عرابي","assets/images/portraits/orabi.png",1],["p_mk","مصطفى كامل","assets/images/portraits/mustafa-kamel.png",1],["t1","جولة ١","assets/images/tour/1.jpg",0],["t2","جولة ٢","assets/images/tour/2.jpg",0],["t3","جولة ٣","assets/images/tour/3.jpg",0],["t4","جولة ٤","assets/images/tour/4.jpg",0]];
let IMG=load("hgImg",{});const getImg=(k,d)=>IMG[k]||d;
function applyImgs(){document.documentElement.style.setProperty("--bgimg",`url("${getImg("bg",SLOTS[0][2])}")`);
 $("#adomimg")&&($("#adomimg").src=getImg("adom",SLOTS[1][2]));$("#earthImg").src=getImg("earth",SLOTS[2][2]);$("#heroCut").style.display="";$("#heroCut").src=getImg("p_ma",SLOTS[3][2])}
function shrink(file,alpha,cb){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const m=alpha?700:1400,k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);cb(c.toDataURL(alpha?"image/png":"image/jpeg",.78))};im.src=r.result};r.readAsDataURL(file)}
function buildImgs(){const b=$("#imgs");b.innerHTML="";SLOTS.forEach(([k,n,d,a])=>{const r=document.createElement("div");r.className="ir";r.innerHTML=`<span>${n}</span><input type="file" accept="image/*"><button>↺</button>`;
 r.querySelector("input").onchange=e=>{const f=e.target.files[0];if(!f)return;shrink(f,a,u=>{IMG[k]=u;if(!store("hgImg",IMG)){delete IMG[k];alert("الصورة كبيرة، جرب أصغر")}applyImgs();window.refreshScenes&&refreshScenes()})};
 r.querySelector("button").onclick=()=>{delete IMG[k];store("hgImg",IMG);applyImgs();window.refreshScenes&&refreshScenes()};b.append(r)})}
// ===== التطبيق =====
function apply(){const r=document.documentElement.style;r.setProperty("--c1",S.c1);r.setProperty("--c2",S.c2);r.setProperty("--ff",`'${S.font}'`);r.setProperty("--fs",S.fs+"px");r.setProperty("--spd",S.spd);r.setProperty("--rad",S.rad+"px");r.setProperty("--lh",S.lh);
 const B=document.body.classList;B.toggle("day",!S.night);B.toggle("focus",S.focus);B.toggle("nopart",!S.part);B.toggle("nobgfx",!S.bgfx);B.toggle("nohl",!S.hl);
 document.documentElement.lang=S.lang;$$("[data-i]").forEach(e=>e.textContent=T(e.dataset.i));$$("[data-ip]").forEach(e=>e.placeholder=T(e.dataset.ip));$$("#feats .tile").forEach((e,i)=>e.textContent=T("tiles")[i]);$("#anext")&&($("#anext").textContent="→")}
function sound(f=520,d=.09){if(!S.snd)return;try{const a=window._ac||(window._ac=new AudioContext()),o=a.createOscillator(),g=a.createGain();o.frequency.value=f;o.type="triangle";g.gain.value=.07;o.connect(g);g.connect(a.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,a.currentTime+d);o.stop(a.currentTime+d)}catch(e){}}
COL.forEach((c,i)=>[["#sw1",COL,"c1"],["#sw2",COL2,"c2"]].forEach(([id,arr,k])=>{const e=document.createElement("i");e.style.background=arr[i];e.onclick=()=>{S[k]=arr[i];apply();sound(700)};$(id).append(e)}));
$("#gear").onclick=()=>{$("#settings").classList.toggle("closed");sound(440)};$("#tset").onclick=()=>$("#settings").classList.remove("closed");
$("#font").value=S.font;$("#font").onchange=e=>{S.font=e.target.value;apply()};$("#lang").value=S.lang;$("#lang").onchange=e=>{S.lang=e.target.value;apply()};
$("#fm").onclick=()=>{S.fs=Math.max(13,S.fs-1);apply()};$("#fp").onclick=()=>{S.fs=Math.min(28,S.fs+1);apply()};$("#fr").onclick=()=>{S.fs=18;apply()};
[["spd","spd"],["rad","rad"],["lh","lh"]].forEach(([id,k])=>{$("#"+id).value=S[k];$("#"+id).oninput=e=>{S[k]=+e.target.value;apply()}});
["night","snd","focus","part","bgfx","hl"].forEach(k=>{$("#"+k).checked=S[k];$("#"+k).onchange=e=>{S[k]=e.target.checked;apply()}});
$("#save").onclick=()=>{store("hg2",S);$("#settings").classList.add("closed");sound(880,.2)};
apply();applyImgs();
const ROUTES=["home","hist","geo","lesson","sumry","tline","ginfo","chars"];
function go(id){ROUTES.forEach(x=>$("#"+x).hidden=x!==id);$$("nav a[data-go]").forEach(a=>a.classList.toggle("on",a.dataset.go===id));scrollTo({top:0,behavior:"smooth"});observe();sound(600)}
document.addEventListener("click",e=>{const t=e.target.closest("[data-go]");if(t)go(t.dataset.go)});
function observe(){const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("in")),{threshold:.08});$$(".reveal:not(.in)").forEach(el=>io.observe(el))}
const hm=t=>t.replace(/\[\[(.+?)\]\]/g,"<mark>$1</mark>");
// ===== التقدم =====
let DONE=load("hgDone",[]);const ALL=Object.values(UNITS).flat().flatMap(u=>u.lessons);
function prog(){const n=DONE.length;$("#pbar").style.width=(n/ALL.length*100)+"%";$("#ptxt").textContent=T("prog")+": "+n+" / "+ALL.length}
// ===== قوائم =====
function list(key){$("#"+key).innerHTML=UNITS[key].map(u=>`<div class="sec reveal"><h2>${u.n}: ${u.t}</h2><div class="lessons">${u.lessons.map(l=>`<div class="lc" data-l="${l.id}"><h3>${l.t}</h3><small>${l.p}</small></div>`).join("")}</div></div>`).join("")}
list("hist");list("geo");
document.addEventListener("click",e=>{const c=e.target.closest(".lc");if(c)openLesson(c.dataset.l)});
const PORT={w1:"p_ma",wars:"p_ma",w3:"p_is",u4a:"p_or",u4b:"p_mk"};
function openLesson(id){const l=ALL.find(x=>x.id===id),isH=UNITS.hist.some(u=>u.lessons.includes(l)),m=SUMM[id],el=$("#lesson"),seen=new Set();
 const li=s=>{let h=hm(s);if(S.hl)m.keys.forEach(k=>{if(seen.size<3&&!seen.has(k)&&!h.includes("<mark>"+k)&&h.includes(k)){seen.add(k);h=h.replace(k,"<mark>"+k+"</mark>")}});return h};
 const pimg=PORT[id]?getImg(PORT[id],SLOTS.find(s=>s[0]===PORT[id])[2]):`assets/images/geography/${id}-cut.png`;
 let h=`<button class="back" data-go="${isH?"hist":"geo"}">${T("back")}</button><div class="lhero"><div class="lbg" style="background-image:url(assets/images/${isH?"history":"geography"}/${id}.jpg)"></div><img class="cut" src="${pimg}" onerror="this.remove()"><h1>${l.t}</h1></div>
 <div class="sec reveal"><h2>ملخص الدرس</h2><ol class="sumlist">${m.sum.map(s=>`<li>${li(s)}</li>`).join("")}</ol><div class="chips">${m.keys.map(k=>`<b>${k}</b>`).join("")}</div>
 <button class="go doneb" id="doneb"></button></div>`;
 if(l.full)h+=winsLesson();if(l.map)h+=contMap(true);
 el.innerHTML=h;go("lesson");const b=$("#doneb");const upd=()=>b.textContent=DONE.includes(id)?T("done"):T("undone");upd();b.onclick=()=>{DONE=DONE.includes(id)?DONE.filter(x=>x!==id):[...DONE,id];store("hgDone",DONE);upd();prog();sound(800)};initMaps();observe()}
function winsLesson(){const W=WARS,m=t=>t;return `<div class="sec reveal"><h2>مقدمة تاريخية</h2><p>${W.intro}</p></div>
<div class="sec reveal"><h2>خريطة حروب محمد علي — اضغط على النقطة</h2><svg class="map" viewBox="0 0 450 400"><path class="land" d="M120 20h120l40 40-20 60h60l30 60-40 40 20 80-60 60H140l-20-60-40-60 30-60-20-70z"/><text x="190" y="215" fill="#fff" font-size="14">مصر</text>${W.wars.map(w=>`<g data-w="${w.k}" style="cursor:pointer"><circle class="pin" cx="${w.x}" cy="${w.y}" r="9"/><text x="${w.x+12}" y="${w.y+4}" fill="#fff" font-size="12">${w.t}</text></g>`).join("")}</svg><div id="infop">اضغط على نقطة.</div></div>
<div class="sec reveal"><h2>الحروب بالتفصيل</h2><div class="grid2">${W.wars.map(w=>`<div class="war"><h3>${w.t}</h3><small>${w.y}</small><p class="easy"><b>بالبساطة:</b> ${w.easy}</p><p><b>الأسباب:</b> ${w.why}</p>${w.ev?`<p><b>الأحداث:</b> ${w.ev}</p>`:""}<b>النتائج:</b><ul>${w.res.map(r=>`<li>${r}</li>`).join("")}</ul></div>`).join("")}</div></div>
<div class="sec reveal"><h2>${W.london.t}</h2><p><b>أسبابها:</b> ${W.london.why}</p><b>شروطها:</b><ul>${W.london.terms.map(r=>`<li>${r}</li>`).join("")}</ul><b>النتائج:</b><ul>${W.london.res.map(r=>`<li>${r}</li>`).join("")}</ul></div>
<div class="sec reveal"><h2>مقارنة</h2><table><tr>${W.cmp.h.map(x=>`<th>${x}</th>`).join("")}</tr>${W.cmp.r.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</table></div>
<div class="sec reveal key"><h2>معلومات لازم تحفظها</h2><ul>${W.key.map(k=>`<li>${k}</li>`).join("")}</ul></div>`}
// خريطة القارات مع دبابيس المايا والإنكا
function contMap(){return `<div class="sec reveal"><h2>قارات العالم الجديد — اضغط على القارة أو الدبوس</h2><svg class="map" viewBox="0 0 600 420">${CONT2.map(c=>`<g data-c="${c.k}"><path class="land" d="${c.d}"/><text x="${c.lx}" y="${c.ly}" fill="#fff" font-size="14" pointer-events="none">${c.t}</text></g>`).join("")}${PINS.map(p=>`<g data-p="${p.k}"><circle class="pin" cx="${p.x}" cy="${p.y}" r="8"/><text x="${p.x+12}" y="${p.y+4}" fill="#f2ff1a" font-size="12">${p.t}</text></g>`).join("")}</svg><div id="infop">اضغط على قارة أو دبوس.</div></div>`}
const ip=g=>g.closest(".sec").querySelector("#infop");
function initMaps(){$$("[data-w]").forEach(g=>g.onclick=()=>{const w=WARS.wars.find(x=>x.k===g.dataset.w);ip(g).innerHTML=`<b>${w.t}</b> (${w.y})<br>${w.easy}`;sound(760)});
 $$("[data-c]").forEach(g=>g.onclick=()=>{const c=CONT2.find(x=>x.k===g.dataset.c);$$(".land.on").forEach(x=>x.classList.remove("on"));g.querySelector(".land").classList.add("on");ip(g).innerHTML=`<b>${c.t}</b><br>${hm(c.i)}`;sound(760)});
 $$("[data-p]").forEach(g=>g.onclick=e=>{e.stopPropagation();const p=PINS.find(x=>x.k===g.dataset.p);ip(g).innerHTML=`<b>${p.t}</b><br>${hm(p.i)}`;sound(900)})}
// ===== تابات: ملخص المنهج / خط زمني / معلومات =====
$("#sumry").innerHTML=`<div class="sec"><h2>ملخص المنهج — ٤٠ نقطة أساسية</h2><p>عشر نقاط لكل وحدة: ذاكرها قبل أي مراجعة.</p></div>`+CUR.map(u=>`<div class="unit reveal"><h2>${u.n}: ${u.t}</h2><div class="pts">${u.p.map(p=>`<div class="pt">${hm(p)}</div>`).join("")}</div></div>`).join("");

$("#ginfo").innerHTML=contMap()+`<div class="gi">`+GF.map(g=>`<div class="war reveal"><h3>${g.t}</h3><ul>${g.p.map(p=>`<li>${hm(p)}</li>`).join("")}</ul></div>`).join("")+`</div>`;initMaps();
(function(){const c=$("#pc"),x=c.getContext("2d");function rs(){c.width=innerWidth;c.height=innerHeight}rs();onresize=rs;const P=Array.from({length:22},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:1+Math.random()*2.5,v:.2+Math.random()*.5}));
(function f(){if(S.part){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.y-=p.v*S.spd;if(p.y<-5){p.y=c.height+5;p.x=Math.random()*c.width}x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fillStyle=S.c2+"88";x.fill()})}requestAnimationFrame(f)})()})();
prog();

// ===== الخط الزمني ثلاثي الأبعاد: ٣ طرق عرض =====
let tlMode=load("hgTl","path"),cfI=0;
function tlInit(){$("#tline").innerHTML=`<div class="sec"><h2>الخط الزمني — قصة مصر من ١٧٩٨ حتى ١٩١٩</h2><p>اختر طريقة العرض:</p><div class="tabs" id="tlm">${[["path","مسار ثلاثي الأبعاد"],["cover","دوّار 3D"],["flip","بطاقات تنقلب"]].map(([k,n])=>`<button data-m="${k}">${n}</button>`).join("")}</div></div><div id="tlbox"></div>`;
 $$("#tlm button").forEach(b=>b.onclick=()=>{tlMode=b.dataset.m;store("hgTl",tlMode);tlDraw();sound(700)});tlDraw()}
function tlDraw(){const box=$("#tlbox"),N=TL.length;$$("#tlm button").forEach(b=>b.classList.toggle("on",b.dataset.m===tlMode));
 if(tlMode==="path"){let last="";box.innerHTML=`<div class="tl3">`+TL.map((t,i)=>{let h="";if(t.e!==last){last=t.e;h=`<div class="era reveal">${t.e}</div>`}return h+`<div class="t3 ${i%2?"r":"l"} reveal"><div class="coin">${t.y}</div><span class="chip">${t.e}</span><h3>${t.t}</h3><p>${hm(t.d)}</p><small>${i+1} / ${N}</small></div>`}).join("")+`</div>`;observe()}
 else if(tlMode==="cover"){box.innerHTML=`<div class="cfw"><button class="cfn" id="cp">‹</button><div class="cf" id="cf">${TL.map((t,i)=>`<div class="cfi" data-i="${i}"><span class="chip">${t.e}</span><b>${t.y}</b><h3>${t.t}</h3><p>${hm(t.d)}</p></div>`).join("")}</div><button class="cfn" id="cn">›</button></div><div class="cfc" id="cfc"></div>`;
  const upd=()=>{const w=innerWidth<800?110:250;$$(".cfi").forEach((el,i)=>{const o=i-cfI,a=Math.abs(o);el.style.transform=`translateX(${o*w}px) translateZ(${-a*150}px) rotateY(${Math.max(-65,Math.min(65,-o*42))}deg)`;el.style.opacity=a>3?0:1-a*.2;el.style.zIndex=100-a;el.style.pointerEvents=a>3?"none":"auto"});$("#cfc").textContent=(cfI+1)+" / "+N},mv=d=>{cfI=Math.max(0,Math.min(N-1,cfI+d));upd();sound(500+cfI*8,.12)};
  upd();$("#cp").onclick=()=>mv(-1);$("#cn").onclick=()=>mv(1);$$(".cfi").forEach(el=>el.onclick=()=>{cfI=+el.dataset.i;upd()});window._cfmv=mv;
  let x0=null;const cf=$("#cf");cf.onpointerdown=e=>x0=e.clientX;cf.onpointerup=e=>{if(x0!==null&&Math.abs(e.clientX-x0)>40)mv(e.clientX<x0?1:-1);x0=null}}
 else{box.innerHTML=`<div class="fg">${TL.map((t,i)=>`<div class="fc" style="--d:${i*40}ms"><div class="fi"><div class="ff"><b>${t.y}</b><h3>${t.t}</h3><small>${t.e}</small></div><div class="fb"><p>${hm(t.d)}</p><small>${i+1}/${N}</small></div></div></div>`).join("")}</div>`;$$(".fc").forEach(c=>c.onclick=()=>{c.classList.toggle("flipped");sound(600)})}}
addEventListener("keydown",e=>{if(tlMode==="cover"&&!$("#tline").hidden&&window._cfmv){if(e.key==="ArrowRight")_cfmv(1);if(e.key==="ArrowLeft")_cfmv(-1)}});
// ===== الشخصيات =====
(function(){const F=["Reem Kufi","Aref Ruqaa","Amiri","Cairo","Tajawal"],G=[["#d4a62a","#7a4a00"],["#2f9be0","#0a3a8a"],["#b04cff","#4a0a6a"],["#2fd27b","#0a5a3a"],["#ff5a5a","#7a0a1a"],["#ff9a3c","#7a3300"],["#2fd1c4","#075a66"],["#ff4fa3","#6a0a3a"]];
 $("#chars").innerHTML=`<div class="sec"><h2>شخصيات المنهج (${CHAR.length})</h2><div class="tabs" id="cft"><button data-f="all" class="on">الكل</button><button data-f="hist">تاريخ</button><button data-f="geo">جغرافيا</button></div></div><div class="chg">`+CHAR.map((c,i)=>{const g=G[i%G.length];return `<article class="chc tilt reveal" data-k="${c.c}" style="--g1:${g[0]};--g2:${g[1]};font-family:'${F[i%5]}'"><div class="cha"><img src="assets/images/people/${i+1}.png" onerror="this.remove()"><i>${i+1}</i></div><h3>${c.n}</h3><small>${c.y}</small><em>${c.r}</em><p>${c.a}</p></article>`}).join("")+`</div>`;
 $$("#cft button").forEach(b=>b.onclick=()=>{$$("#cft button").forEach(x=>x.classList.toggle("on",x===b));$$(".chc").forEach(c=>c.style.display=(b.dataset.f==="all"||c.dataset.k===b.dataset.f)?"":"none");sound(650)})})();
setInterval(()=>document.body.classList.toggle("m2"),60000);
tlInit();prog();
