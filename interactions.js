// ===== الدخول مع صورة البروفايل =====
const users=()=>load("hgU",{});let avTmp=null;
$("#av").onchange=e=>{const f=e.target.files[0];if(!f)return;shrink(f,true,u=>{avTmp=u;$("#avp").style.backgroundImage=`url(${u})`;$("#avp").textContent=""})};
function who(){const n=localStorage.getItem("hgNow"),u=users()[n];return {n,av:u&&u.av}}
function hello(){const {n,av}=who();$("#hello").textContent=n?(S.lang==="ar"?"أهلاً يا ":"Welcome, ")+n:"";const m=$("#me");if(av){m.src=av;m.hidden=false}else m.hidden=true}
function welcome(cb){const {n,av}=who(),w=$("#welcome"),i=$("#wimg");$("#wname").textContent=(S.lang==="ar"?"أهلاً يا ":"Welcome, ")+n;if(av){i.src=av;i.style.display="block"}else i.style.display="none";w.style.animation="none";void w.offsetWidth;w.style.animation="";w.hidden=false;sound(700,.5);setTimeout(()=>{w.hidden=true;cb()},2600)}
$("#lf").onsubmit=e=>{e.preventDefault();const n=$("#un").value.trim(),p=$("#pw").value,U=users();let u=U[n];if(typeof u==="string")u={pw:u};
 if(u&&u.pw!==p){$("#lerr").textContent=S.lang==="ar"?"كلمة السر غلط":"Wrong password";sound(200,.3);return}
 u=u||{pw:p};if(avTmp)u.av=avTmp;U[n]=u;if(!store("hgU",U)){delete u.av;U[n]=u;store("hgU",U)}localStorage.setItem("hgNow",n);hello();
 const L=$("#login");L.style.transition="opacity .8s";L.style.opacity=0;setTimeout(()=>{L.hidden=true;welcome(startTour)},800)};
$("#logout").onclick=()=>{localStorage.removeItem("hgNow");location.reload()};
// ===== الجولة: الوحدات الأربع بالترتيب =====
const SC=$("#scenes"),V=$("#tvid");let ti=0,tt,D=4000;
function refreshScenes(){SC.innerHTML="";TOUR.forEach((s,i)=>{const d=document.createElement("div");d.className="scene";d.innerHTML=`<i class="n">${i+1}</i><img class="simg" src="${getImg("t"+(i+1),"assets/images/tour/"+(i+1)+".jpg")}" onerror="this.remove()"><h2>${s.t}</h2><p>${s.s}</p>`;SC.append(d)})}
window.refreshScenes=refreshScenes;refreshScenes();
V.src="assets/videos/tour.mp4";V.onerror=()=>V.remove();V.onended=()=>endTour();
function startTour(){$("#tour").classList.remove("off");$("#tour").style.opacity=1;clearTimeout(tt);
 if(V.isConnected&&!V.error&&V.networkState!==3){V.style.display="block";V.currentTime=0;V.play().catch(()=>{V.muted=true;V.play()});return}
 ti=0;D=4000/S.spd;$$(".scene").forEach(s=>s.style.setProperty("--d",D+"ms"));step()}
function step(){const ss=$$(".scene");ss.forEach(x=>x.classList.remove("on"));void SC.offsetWidth;ss[ti].classList.add("on");$("#tprog i").style.width=((ti+1)/TOUR.length*100)+"%";sound(300+ti*120,.4);tt=setTimeout(()=>{ti++<TOUR.length-1?step():endTour()},D)}
function endTour(){clearTimeout(tt);V.isConnected&&V.pause();const t=$("#tour");t.style.transition="opacity 1s";t.style.opacity=0;setTimeout(()=>{t.classList.add("off");adom(0)},1000)}
$("#skip").onclick=endTour;$("#replay").onclick=startTour;
// ===== أدوم: كبير + بلور على كل شيء ما عدا اللي بيشرحه =====
const STEPS=[["أهلاً! أنا (آدم ياسر). هعرّفك على الموقع في خطوات سريعة.","Hi! I'm Adom (Adam Yasser). A quick tour of the site.",null],
["من هنا بتتنقل بين التاريخ والجغرافيا وملخص المنهج والخط الزمني والمعلومات والخرائط.","Use this bar to move between History, Geography, Summary, Timeline and Maps.","header#top nav"],
["دي اختصارات سريعة: ملخص المنهج (٤٠ نقطة)، الخط الزمني، الخرائط، شرح الدروس، والتخصيص.","Quick shortcuts: summary, timeline, maps, lessons and customization.","#feats"],
[   "من الترس بتغيّر الألوان والخط واللغة والصور وكل حاجة. وكل درس ليه ملخص طويل.الموقع لسة تحت الانشاء الموقع ده اضمنلك انه هلخصلك المنهج انا عارف انه لسة محتاج حجات بس انشاء الله او ما النسخة تخلص هبعتها  بس لحد دلوقتي هو ممكن يعتمد عليه!","The gear changes colors, fonts, language and images. Good luck!","#gear"]];
let ai=0,typ,cur=null;
function hole(){const d=$("#dim"),r=$("#ring");if(!cur){d.style.clipPath="none";r.style.display="none";return}const b=cur.getBoundingClientRect(),p=8,x=Math.max(0,b.left-p),y=Math.max(0,b.top-p),X=Math.min(innerWidth,b.right+p),Y=Math.min(innerHeight,b.bottom+p),W=innerWidth,H=innerHeight;
 d.style.clipPath=`polygon(evenodd,0 0,${W}px 0,${W}px ${H}px,0 ${H}px,0 0,${x}px ${y}px,${x}px ${Y}px,${X}px ${Y}px,${X}px ${y}px,${x}px ${y}px)`;Object.assign(r.style,{display:"block",left:x+"px",top:y+"px",width:(X-x)+"px",height:(Y-y)+"px"})}
addEventListener("scroll",()=>cur&&hole(),{passive:true});addEventListener("resize",()=>cur&&hole());
function adom(i){ai=i;go("home");$("#adom").style.display="flex";$("#dim").style.display="block";const [a,e,sel]=STEPS[i],t=S.lang==="ar"?a:e;cur=sel?$(sel):null;
 if(cur){cur.scrollIntoView({block:"center",behavior:"smooth"});setTimeout(hole,450)}else hole();
 clearInterval(typ);const el=$("#atext");el.textContent="";let k=0;typ=setInterval(()=>{el.textContent=t.slice(0,++k);if(k>=t.length)clearInterval(typ)},26);sound(660)}
function closeA(){clearInterval(typ);cur=null;$("#dim").style.display="none";$("#ring").style.display="none";$("#adom").style.display="none"}
$("#anext").onclick=()=>ai<STEPS.length-1?adom(ai+1):closeA();$("#askip").onclick=closeA;$("#dim").onclick=()=>{};
document.addEventListener("mousemove",e=>{const t=e.target.closest(".tilt");if(!t)return;const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform=`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg)`});
document.addEventListener("mouseout",e=>{const t=e.target.closest(".tilt");if(t)t.style.transform=""});
document.addEventListener("click",()=>{window._ac&&_ac.state==="suspended"&&_ac.resume()},{once:true});
hello();observe();
setTimeout(()=>{$("#intro").remove();if(localStorage.getItem("hgNow"))welcome(startTour);else $("#login").hidden=false},2800);
