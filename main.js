import {CONFIG} from "./config.js";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
const wa=t=>`https://wa.me/${CONFIG.phoneNumber}?text=${encodeURIComponent(t)}`;
/* config-driven content: hide anything not filled in */
$$("[data-cfg]").forEach(e=>{const v=CONFIG[e.dataset.cfg];if(!v)e.remove();else{const s=$("[data-v]",e);if(s)s.textContent=v}});
$$("[data-mail]").forEach(a=>{a.href="mailto:"+CONFIG.email;a.textContent=CONFIG.email});
$$("[data-phones]").forEach(e=>e.innerHTML=CONFIG.phones.map(p=>`<a class="link" href="tel:+91${p}">${p}</a>`).join(" &nbsp; "));
$$("[data-wa]").forEach(a=>{let m=CONFIG.messages[a.dataset.wa];if(a.dataset.room)m=m.replace("\n\nName:","\n\nRoom of interest: "+a.dataset.room+"\nName:");a.href=wa(m);a.target="_blank";a.rel="noopener"});
$$("[data-ig]").forEach(a=>{a.href=CONFIG.instagram;a.target="_blank";a.rel="noopener"});
const q=encodeURIComponent(CONFIG.mapsQuery),link=CONFIG.mapsLink||`https://www.google.com/maps/search/?api=1&query=${q}`;
["dir","dir2"].forEach(i=>{const a=$("#"+i);a.href=link;a.target="_blank";a.rel="noopener"});
$("#mapf").src=`https://maps.google.com/maps?q=${q}&z=16&output=embed`;
/* real testimonials only */
if(CONFIG.testimonials.length){$("#gbody").innerHTML='<h2 id="h-guest">Guest <em>experiences</em></h2><div class="quotes">'+CONFIG.testimonials.map(t=>`<figure><blockquote></blockquote><cite></cite></figure>`).join("")+"</div>";
 $$("#gbody figure").forEach((f,i)=>{$("blockquote",f).textContent="“"+CONFIG.testimonials[i].quote+"”";$("cite",f).textContent=CONFIG.testimonials[i].name})}
/* word reveal */
$$("[data-split]").forEach(el=>{let n=0;el.setAttribute("aria-label",el.textContent.trim());(function k(p){[...p.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w.trim())f.append(" ");else{const o=document.createElement("span");o.className="w";o.setAttribute("aria-hidden","true");o.innerHTML='<span class="wi" style="--d:'+(n++)+'"></span>';o.firstChild.textContent=w;f.append(o)}});c.replaceWith(f)}else if(c.nodeType===1)k(c)})})(el)});
/* loader */
let done=false;const go=()=>{if(done)return;done=true;$("#ld").classList.add("go");document.body.classList.remove("lock");setTimeout(()=>{document.body.classList.add("ready");$$(".hero [data-split]").forEach(e=>e.classList.add("in"))},RM?0:500)};
RM?go():addEventListener("load",()=>setTimeout(go,1100));setTimeout(go,4500);
/* reveal on scroll */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");if(e.target.matches(".strip"))$$(".rv",e.target).forEach(x=>x.classList.add("in"));io.unobserve(e.target)}}),{threshold:.12});
$$(".rv,.up,.strip,[data-split],.film").filter(e=>!e.closest(".hero")).forEach(e=>io.observe(e));
setTimeout(()=>$$(".rv,.up,[data-split]").forEach(e=>{if(e.getBoundingClientRect().top<innerHeight*1.5)e.classList.add("in")}),5000);
/* nav */
const nav=$("#nav"),menu=$("#menu"),bg=$("#burger");let ly=0,tick=false;
const pars=$$("img[data-par]");
function frame(){tick=false;const y=scrollY;nav.classList.toggle("solid",y>40);nav.classList.toggle("hide",y>ly&&y>500&&!menu.classList.contains("open"));ly=y;
 if(!RM)pars.forEach(i=>{const hero=i.closest(".bgp"),b=hero||i.parentElement,r=b.getBoundingClientRect();if(r.bottom<-80||r.top>innerHeight+80)return;
  if(hero){b.style.transform=`translateY(${(y*.22).toFixed(1)}px)`}else{const k=(r.top+r.height/2-innerHeight/2)/innerHeight;i.style.transform=`translateY(${(k*-5).toFixed(2)}%) scale(1.12)`}})}
addEventListener("scroll",()=>{if(!tick){tick=true;requestAnimationFrame(frame)}},{passive:true});frame();
const tog=o=>{menu.classList.toggle("open",o);bg.setAttribute("aria-expanded",o);document.body.classList.toggle("lock",o)};
bg.onclick=()=>tog(!menu.classList.contains("open"));$$("#menu a").forEach(a=>a.onclick=()=>tog(false));
const links=$$("#menu a[href^='#']:not(.btn)");
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle("on",l.hash==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
$$("main section[id]").forEach(s=>so.observe(s));
/* lightbox */
const lb=$("#lb"),li=$("img",lb);
$("#mas").onclick=e=>{const b=e.target.closest("button");if(b){li.src=b.dataset.full;li.alt=b.querySelector("img").alt;lb.classList.add("on")}};
lb.onclick=()=>lb.classList.remove("on");addEventListener("keydown",e=>{if(e.key==="Escape"){lb.classList.remove("on");tog(false)}});
/* enquiry form */
const F=$("#enq"),st=$("#st");
const bad=(el,m)=>{el.setAttribute("aria-invalid",!!m);el.closest(".f").querySelector(".err").textContent=m||"";return !m};
const today=new Date().toISOString().slice(0,10);$("#d").min=today;
F.onsubmit=e=>{e.preventDefault();const n=$("#n"),p=$("#p"),em=$("#e"),d=$("#d"),g=$("#g"),m=$("#m");
 const ph=p.value.replace(/[\s-]/g,"").replace(/^(\+91|91|0)(?=\d{10}$)/,"");
 const ok=[bad(n,n.value.trim().length<2?"Please enter your name.":""),
  bad(p,/^[6-9]\d{9}$/.test(ph)?"":"Enter a valid 10-digit mobile number."),
  bad(em,em.value&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em.value)?"Enter a valid email address.":""),
  bad(d,d.value&&d.value<today?"Choose today or a later date.":""),
  bad(g,g.value&&(+g.value<1||+g.value>100)?"Enter 1 to 100 guests.":""),
  bad(m,m.value.trim().length<5?"Tell us a little about what you need.":"")].every(Boolean);
 if(!ok){st.textContent="";return}
 const lines=[CONFIG.messages[$("#t").value].split("\n")[0],"","Name: "+n.value.trim(),"Mobile: "+ph];
 if(em.value)lines.push("Email: "+em.value);if(d.value)lines.push("Date: "+d.value);if(g.value)lines.push("Number of Guests: "+g.value);lines.push("Message: "+m.value.trim());
 st.textContent="Opening WhatsApp. Press send there to deliver your enquiry.";open(wa(lines.join("\n")),"_blank","noopener")};

/* film section: muted, lazy-loaded, accessible */
const reel=$("#reel"),pp=$("#pp"),bar=$("#bar"),film=$("#film"),chaps=$$("#chap button");
const saveData=!!(navigator.connection&&navigator.connection.saveData);
let loaded=false,userPaused=false,raf=0;
const res=innerWidth<700?"540":"720";
function loadReel(){if(loaded)return;loaded=true;
 [["webm",'video/webm; codecs="vp9"'],["mp4","video/mp4"]].forEach(([e,t])=>{const s=document.createElement("source");s.src=`/video/casa-reel-${res}.${e}`;s.type=t;reel.append(s)});
 reel.preload="auto";reel.load();
 const last=reel.lastChild;last.addEventListener("error",()=>{pp.hidden=true;$(".prog").hidden=true})}
const setState=p=>{pp.dataset.state=p?"playing":"paused";pp.setAttribute("aria-label",p?"Pause video":"Play video")};
const play=()=>{loadReel();const r=reel.play();if(r&&r.catch)r.catch(()=>setState(false))};
const ready=()=>$(".frame").classList.add("ready");reel.addEventListener("loadeddata",ready);reel.addEventListener("playing",ready);
reel.addEventListener("play",()=>{setState(true);cancelAnimationFrame(raf);const t=()=>{if(reel.duration)bar.style.transform=`scaleX(${reel.currentTime/reel.duration})`;
 const c=[...chaps].reverse().find(b=>reel.currentTime>=+b.dataset.t);chaps.forEach(b=>b.classList.toggle("on",b===c));raf=requestAnimationFrame(t)};t()});
reel.addEventListener("pause",()=>{setState(false);cancelAnimationFrame(raf)});
pp.onclick=()=>{if(reel.paused){userPaused=false;play()}else{userPaused=true;reel.pause()}};
reel.onclick=pp.onclick;
chaps.forEach(b=>b.onclick=()=>{userPaused=false;loadReel();const go=()=>{reel.currentTime=+b.dataset.t;play()};reel.readyState>0?go():reel.addEventListener("loadedmetadata",go,{once:true})});
if(!RM&&!saveData){new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){if(!userPaused)play()}else if(loaded)reel.pause()}),{threshold:.4}).observe(reel)}
else{setState(false)}
