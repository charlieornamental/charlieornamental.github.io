// Charlie Ornamental LLC — shared site features (static site, local-only tools)
(function(){
"use strict";
const $=(s,c)=> (c||document).querySelector(s);
const $$=(s,c)=> Array.from((c||document).querySelectorAll(s));
const money=n=>"$"+n.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
const money0=n=>"$"+Math.round(n).toLocaleString("en-US");

/* Toast */
let toastTimer;
function toast(msg){const t=$("#toast");if(!t)return;t.textContent=msg;t.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2600);}

/* Hamburger menu */
const menuBtn=$("#menuBtn"),nav=$("#mainNav");
if(menuBtn&&nav){
  menuBtn.addEventListener("click",()=>{
    const open=nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded",open);
    menuBtn.innerHTML=open?'<span class="sym" aria-hidden="true">✕</span><span class="symlab">Close</span>':'<span class="sym" aria-hidden="true">☰</span><span class="symlab">Menu</span>';
    menuBtn.setAttribute("aria-label",open?"Close menu":"Open menu");
  });
  $$("a",nav).forEach(a=>a.addEventListener("click",()=>{
    nav.classList.remove("open");menuBtn.setAttribute("aria-expanded","false");menuBtn.setAttribute("aria-label","Open menu");menuBtn.innerHTML='<span class="sym" aria-hidden="true">☰</span><span class="symlab">Menu</span>';
  }));
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"&&nav.classList.contains("open")){
      nav.classList.remove("open");menuBtn.setAttribute("aria-expanded","false");
      menuBtn.setAttribute("aria-label","Open menu");
      menuBtn.innerHTML='<span class="sym" aria-hidden="true">☰</span><span class="symlab">Menu</span>';menuBtn.focus();
    }});
  document.addEventListener("click",e=>{
    if(nav.classList.contains("open")&&!e.target.closest("header")){
      nav.classList.remove("open");menuBtn.setAttribute("aria-expanded","false");menuBtn.setAttribute("aria-label","Open menu");menuBtn.innerHTML='<span class="sym" aria-hidden="true">☰</span><span class="symlab">Menu</span>';
    }});
}

/* Reveal on scroll */
const revealEls=$$(".reveal");
if("IntersectionObserver" in window){
  const io=new IntersectionObserver(entries=>{
    entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target);}});
  },{threshold:.12});
  revealEls.forEach(el=>io.observe(el));
}else{revealEls.forEach(el=>el.classList.add("in"));}
setTimeout(()=>revealEls.forEach(el=>el.classList.add("in")),1200);

/* Back to top */
const toTop=$("#toTop");
if(toTop){
  addEventListener("scroll",()=>toTop.classList.toggle("show",scrollY>500),{passive:true});
  toTop.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
}

/* Share + copy buttons */
async function copyText(text,label){
  try{await navigator.clipboard.writeText(text);toast(label||"Copied");}
  catch(e){
    const ta=document.createElement("textarea");ta.value=text;document.body.appendChild(ta);
    ta.select();try{document.execCommand("copy");toast(label||"Copied");}catch(_){toast(text);}
    ta.remove();
  }
}
$$("[data-copy]").forEach(b=>b.addEventListener("click",()=>copyText(b.dataset.copy,b.dataset.copyLabel)));
$$("[data-copy-link]").forEach(b=>b.addEventListener("click",()=>copyText(location.href.split("#")[0],"🔗 ✔️")));
$$("[data-share]").forEach(b=>b.addEventListener("click",async()=>{
  const data={title:"Charlie Ornamental LLC",text:"Charlie Ornamental LLC — Welding & Ornamental Iron, Upper Marlboro, MD. Call (240) 690-5523.",url:location.href.split("#")[0]};
  if(navigator.share){try{await navigator.share(data);}catch(e){/* user cancelled */}}
  else copyText(data.url,"Link copied — share it anywhere");
}));

/* Forms open visitor email app */
$$("form[data-mailto]").forEach(f=>f.addEventListener("submit",e=>{
  e.preventDefault();
  const lines=[];new FormData(f).forEach((v,k)=>lines.push(k+": "+v));
  location.href="mailto:charles.ornamental@yahoo.com?subject="+encodeURIComponent(f.dataset.mailto)+
    "&body="+encodeURIComponent(lines.join("\n"));
  toast("✉️ →");
  setTimeout(()=>f.reset(),600);
}));

/* FAQ accordion */
$$(".faq-q").forEach(q=>q.addEventListener("click",()=>{
  const a=q.nextElementSibling,open=q.getAttribute("aria-expanded")==="true";
  $$(".faq-q").forEach(o=>{o.setAttribute("aria-expanded","false");o.nextElementSibling.hidden=true;});
  q.setAttribute("aria-expanded",String(!open));a.hidden=open;
}));

/* Gallery lightbox */
const lb=$("#lightbox"),lbImg=$("#lbImg"),lbCount=$("#lbCount");
const galleryImgs=$$("img[data-lightbox]");
let lbIndex=0;
function lbVisible(){return galleryImgs.filter(img=>!img.closest("[hidden]"));}
function lbShow(i){
  const vis=lbVisible();
  if(!vis.length)return;
  lbIndex=(i+vis.length)%vis.length;
  lbImg.src=vis[lbIndex].src;
  lbImg.alt=vis[lbIndex].alt||"Charlie Ornamental work photo";
  lbCount.textContent=(lbIndex+1)+" / "+vis.length;
}
function lbOpen(i){lbShow(i);lb.hidden=false;document.body.style.overflow="hidden";}
function lbClose(){lb.hidden=true;document.body.style.overflow="";}
if(lb&&galleryImgs.length){
  galleryImgs.forEach(img=>{
    const open=()=>lbOpen(Math.max(0,lbVisible().indexOf(img)));
    img.addEventListener("click",open);
    img.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}});
  });
  $(".lb-close",lb).addEventListener("click",lbClose);
  $(".lb-prev",lb).addEventListener("click",()=>lbShow(lbIndex-1));
  $(".lb-next",lb).addEventListener("click",()=>lbShow(lbIndex+1));
  lb.addEventListener("click",e=>{if(e.target===lb)lbClose();});
  document.addEventListener("keydown",e=>{
    if(lb.hidden)return;
    if(e.key==="Escape")lbClose();
    if(e.key==="ArrowLeft")lbShow(lbIndex-1);
    if(e.key==="ArrowRight")lbShow(lbIndex+1);
  });
  let touchX=null;
  lb.addEventListener("touchstart",e=>touchX=e.changedTouches[0].clientX,{passive:true});
  lb.addEventListener("touchend",e=>{
    if(touchX===null)return;
    const dx=e.changedTouches[0].clientX-touchX;
    if(Math.abs(dx)>45)lbShow(lbIndex+(dx<0?1:-1));
    touchX=null;
  },{passive:true});
}

/* Demo estimate calculator */
const estService=$("#estService");
if(estService){
  const estQty=$("#estQty"),estUnit=$("#estUnit"),estTotal=$("#estTotal"),estNote=$("#estNote");
  function estimate(){
    const opt=estService.selectedOptions[0];
    const price=parseFloat(opt.dataset.price),unit=opt.dataset.unit;
    let qty=parseFloat(estQty.value)||0,note="demo, non-binding";
    if(estService.value==="Welding Repair"&&qty>0&&qty<2){qty=2;note="2-hour minimum applied · demo, non-binding";}
    estUnit.textContent=unit;
    estTotal.textContent=money0(price*qty);
    estNote.textContent="("+qty+" "+unit+" × "+money0(price)+" — "+note+")";
    return{service:estService.value,qty,unit,total:price*qty};
  }
  estService.addEventListener("change",estimate);
  estQty.addEventListener("input",estimate);
  estimate();
  const toQuote=$("#estToQuote");
  if(toQuote)toQuote.addEventListener("click",()=>{
    const e=estimate();
    const details=$("#quoteDetails"),sel=$("#quoteService");
    if(details){
      details.value="Demo estimate from website: "+e.service+", "+e.qty+" "+e.unit+" = "+money0(e.total)+" (demo, non-binding). Final quote after site visit.\n"+details.value;
      if(sel){
        const map={"Custom Railings":"Railings / Hand Rails","Hand Rails":"Railings / Hand Rails","Fences":"Fence",
          "Walk Gates":"Gate","Driveway Gates":"Gate","Security Doors":"Security Door","Window Guards":"Window Guards",
          "Metal Stairs":"Metal Stairs","Welding Repair":"Welding Repair"};
        if(map[e.service])sel.value=map[e.service];
      }
      document.getElementById("quote").scrollIntoView({behavior:"smooth"});
      toast("📝 ✔️");
    }else{
      location.href="index.html#quote";
    }
  });
  const estEmail=$("#estEmail");
  if(estEmail)estEmail.addEventListener("click",()=>{
    const e=estimate();
    location.href="mailto:charles.ornamental@yahoo.com?subject="+encodeURIComponent("Demo Estimate — "+e.service)+
      "&body="+encodeURIComponent("Hi Charlie Ornamental LLC,\n\nDemo estimate from your website: "+e.service+", "+e.qty+" "+e.unit+" = "+money0(e.total)+" (demo, non-binding).\n\nName:\nPhone:\nProject location:\n");
  });
}

/* Reviews search / filter / sort */
const reviewList=$("#reviewList");
if(reviewList){
  const search=$("#revSearch"),filter=$("#revFilter"),sort=$("#revSort"),
        count=$("#revCount"),none=$("#revNone"),cards=$$(".review",reviewList);
  function applyReviews(){
    const q=(search.value||"").toLowerCase().trim(),f=filter.value;
    let shown=0;
    cards.forEach(c=>{
      let ok=!q||c.dataset.search.includes(q);
      if(f==="5")ok=ok&&c.dataset.stars==="5";
      if(f==="details")ok=ok&&c.textContent.length>150;
      c.style.display=ok?"":"none";if(ok)shown++;
    });
    const sorted=[...cards].sort((a,b)=>sort.value==="new"
      ?b.dataset.date.localeCompare(a.dataset.date)
      :a.dataset.date.localeCompare(b.dataset.date));
    sorted.forEach(c=>reviewList.appendChild(c));
    count.textContent="⭐ "+shown+" / "+cards.length;
    none.hidden=shown>0;
  }
  [search,filter,sort].forEach(el=>el.addEventListener("input",applyReviews));
  applyReviews();
}

/* Jobs filter + apply preselect */
const jobFilter=$("#jobFilter");
if(jobFilter){
  const jobCards=$$(".job-card"),jobCount=$("#jobCount");
  jobFilter.addEventListener("change",()=>{
    let shown=0;
    jobCards.forEach(c=>{
      const ok=jobFilter.value==="all"||c.dataset.location===jobFilter.value;
      c.style.display=ok?"":"none";if(ok)shown++;
    });
    jobCount.textContent="💼 "+shown+" / "+jobCards.length;
  });
}
$$("[data-apply]").forEach(a=>a.addEventListener("click",()=>{
  const sel=$("#positionSelect");if(sel)sel.value=a.dataset.apply;
}));

/* ---------- Payroll page: staff, timecards, payroll (local only) ---------- */
function downloadCSV(filename,rows){
  const csv=rows.map(r=>r.map(v=>'"'+String(v==null?"":v).replace(/"/g,'""')+'"').join(",")).join("\n");
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));
  a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  toast("⬇️ CSV");
}
const store={
  get(k,d){try{return JSON.parse(localStorage.getItem(k))||d;}catch(e){return d;}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
};

const staffTable=$("#staffTable");
if(staffTable){
  const tbody=$("tbody",staffTable),empty=$("#staffEmpty");
  let staff=store.get("co_staff",[]);
  function renderStaff(){
    tbody.innerHTML="";
    staff.forEach((s,i)=>{
      const tr=document.createElement("tr");
      tr.innerHTML="<td></td><td></td><td></td><td><button class='row-del' aria-label='Remove this row'>🗑️</button></td>";
      tr.children[0].textContent=s.name;tr.children[1].textContent=s.role||"—";
      tr.children[2].textContent=s.rate?money(parseFloat(s.rate))+"/hr":"—";
      $(".row-del",tr).addEventListener("click",()=>{staff.splice(i,1);store.set("co_staff",staff);renderStaff();});
      tbody.appendChild(tr);
    });
    empty.style.display=staff.length?"none":"";
  }
  $("#staffForm").addEventListener("submit",e=>{
    e.preventDefault();
    const name=$("#staffName").value.trim();if(!name)return;
    staff.push({name,role:$("#staffRole").value.trim(),rate:$("#staffRate").value});
    store.set("co_staff",staff);renderStaff();e.target.reset();toast(name+" added to staff list");
  });
  $("#staffCsv").addEventListener("click",()=>
    downloadCSV("charlie-ornamental-staff.csv",[["Name","Role","Hourly Rate"]].concat(staff.map(s=>[s.name,s.role,s.rate]))));
  renderStaff();
  window.__coStaff=()=>staff;
}

/* Timecards */
const timeTable=$("#timeTable");
if(timeTable){
  const tbody=$("tbody",timeTable);
  function timeRow(data){
    data=data||{name:"",days:["","","","","","",""]};
    const tr=document.createElement("tr");
    var dayNames=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
    tr.innerHTML="<td><input type='text' placeholder='Name' aria-label='Employee name'></td>"+
      data.days.map(function(d,i){return "<td><input type='number' min='0' step='0.25' aria-label='"+dayNames[i]+" hours'></td>"}).join("")+
      "<td class='t-total'>0</td><td class='t-ot'>0</td><td><button class='row-del' aria-label='Remove this timecard row'>🗑️</button></td>";
    const inputs=$$("input",tr);
    inputs[0].value=data.name;
    data.days.forEach((d,i)=>inputs[i+1].value=d);
    function calc(){
      const total=inputs.slice(1).reduce((s,inp)=>s+(parseFloat(inp.value)||0),0);
      $(".t-total",tr).textContent=total.toFixed(2).replace(/\.?0+$/,"");
      $(".t-ot",tr).textContent=Math.max(0,total-40).toFixed(2).replace(/\.?0+$/,"");
      saveTime();
    }
    inputs.forEach(inp=>inp.addEventListener("input",calc));
    $(".row-del",tr).addEventListener("click",()=>{tr.remove();saveTime();});
    tbody.appendChild(tr);calc();
  }
  function saveTime(){
    const rows=$$("tr",tbody).map(tr=>{
      const inputs=$$("input",tr);
      return{name:inputs[0].value,days:inputs.slice(1).map(i=>i.value)};
    });
    store.set("co_timecards",rows);
  }
  const saved=store.get("co_timecards",[]);
  (saved.length?saved:[{}]).forEach(timeRow);
  $("#addTimeRow").addEventListener("click",()=>timeRow());
  $("#timeCsv").addEventListener("click",()=>{
    const rows=[["Name","Mon","Tue","Wed","Thu","Fri","Sat","Sun","Total Hours","Overtime Hours"]];
    $$("tr",tbody).forEach(tr=>{
      const inputs=$$("input",tr);
      rows.push(inputs.map(i=>i.value).concat([$(".t-total",tr).textContent,$(".t-ot",tr).textContent]));
    });
    downloadCSV("charlie-ornamental-timecards.csv",rows);
  });
}

/* Payroll calculator */
const payTable=$("#payTable");
if(payTable){
  const tbody=$("tbody",payTable),grand=$("#payGrand");
  function weekPay(rate,hrs){
    const reg=Math.min(hrs,40),ot=Math.max(0,hrs-40);
    return{reg,ot,pay:reg*rate+ot*rate*1.5};
  }
  function payRow(data){
    data=data||{name:"",rate:"",w1:"",w2:""};
    const tr=document.createElement("tr");
    tr.innerHTML="<td><input type='text' placeholder='Name' aria-label='Employee name'></td>"+
      "<td><input type='number' min='0' step='0.01' placeholder='25.00' aria-label='Hourly rate in dollars'></td>"+
      "<td><input type='number' min='0' step='0.25' aria-label='Week 1 hours'></td>"+
      "<td><input type='number' min='0' step='0.25' aria-label='Week 2 hours'></td>"+
      "<td class='p-reg'>0</td><td class='p-ot'>0</td><td class='p-gross'><strong>$0.00</strong></td>"+
      "<td><button class='row-del' aria-label='Remove this payroll row'>🗑️</button></td>";
    const inputs=$$("input",tr);
    inputs[0].value=data.name;inputs[1].value=data.rate;inputs[2].value=data.w1;inputs[3].value=data.w2;
    function calc(){
      const rate=parseFloat(inputs[1].value)||0;
      const a=weekPay(rate,parseFloat(inputs[2].value)||0);
      const b=weekPay(rate,parseFloat(inputs[3].value)||0);
      $(".p-reg",tr).textContent=(a.reg+b.reg).toFixed(2).replace(/\.?0+$/,"")+" hrs";
      $(".p-ot",tr).textContent=(a.ot+b.ot).toFixed(2).replace(/\.?0+$/,"")+" hrs";
      $(".p-gross",tr).innerHTML="<strong>"+money(a.pay+b.pay)+"</strong>";
      tr.dataset.gross=a.pay+b.pay;
      grand.textContent=money($$("tr",tbody).reduce((s,r)=>s+(parseFloat(r.dataset.gross)||0),0));
      savePay();
    }
    inputs.forEach(inp=>inp.addEventListener("input",calc));
    $(".row-del",tr).addEventListener("click",()=>{tr.remove();calc();});
    tbody.appendChild(tr);calc();
  }
  function savePay(){
    const rows=$$("tr",tbody).map(tr=>{
      const i=$$("input",tr);
      return{name:i[0].value,rate:i[1].value,w1:i[2].value,w2:i[3].value};
    });
    store.set("co_payroll",rows);
  }
  const saved=store.get("co_payroll",[]);
  (saved.length?saved:[{}]).forEach(payRow);
  $("#addPayRow").addEventListener("click",()=>payRow());
  const toPay=$("#staffToPayroll");
  if(toPay)toPay.addEventListener("click",()=>{
    const staff=(window.__coStaff?window.__coStaff():[]);
    if(!staff.length){toast("Add staff members first");return;}
    staff.forEach(s=>payRow({name:s.name,rate:s.rate,w1:"",w2:""}));
    document.getElementById("payrollCalc").scrollIntoView({behavior:"smooth"});
    toast("Staff sent to payroll calculator");
  });
  $("#payCsv").addEventListener("click",()=>{
    const start=$("#payStart").value||"";
    const rows=[["Charlie Ornamental LLC — Bi-Weekly Payroll (gross, calculate/export only)"],
      ["Pay period starting",start],
      ["Name","Hourly Rate","Week 1 Hours","Week 2 Hours","Regular Hours","Overtime Hours","Gross Pay"]];
    $$("tr",tbody).forEach(tr=>{
      const i=$$("input",tr);
      rows.push([i[0].value,i[1].value,i[2].value,i[3].value,
        $(".p-reg",tr).textContent,$(".p-ot",tr).textContent,
        (parseFloat(tr.dataset.gross)||0).toFixed(2)]);
    });
    rows.push(["","","","","","Total Gross",grand.textContent.replace(/[$,]/g,"")]);
    downloadCSV("charlie-ornamental-payroll.csv",rows);
  });
  $("#payPrint").addEventListener("click",()=>window.print());
}
})();

/* Excitement layer: weld sparks, count-up stats, card tilt,
   testimonial auto-scroll. Lightweight, reduced-motion safe. */
(function(){
"use strict";
const reduced=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
/* count-up true numbers */
const counters=document.querySelectorAll("[data-count]");
if(counters.length&&"IntersectionObserver" in window&&!reduced){
  const io=new IntersectionObserver(es=>{es.forEach(en=>{
    if(!en.isIntersecting)return;io.unobserve(en.target);
    const el=en.target,end=parseFloat(el.dataset.count),dec=+(el.dataset.dec||0),t0=performance.now();
    const tick=t=>{const k=Math.min(1,(t-t0)/1400),e=1-Math.pow(1-k,3);
      el.textContent=(end*e).toFixed(dec);if(k<1)requestAnimationFrame(tick)};
    requestAnimationFrame(tick);
  })},{threshold:.4});
  counters.forEach(c=>io.observe(c));
}
/* weld-spark particles in hero */
const hero=document.querySelector(".hero");
if(hero&&!reduced){
  const cv=document.createElement("canvas");cv.id="sparkCanvas";cv.setAttribute("aria-hidden","true");
  hero.prepend(cv);
  const ctx=cv.getContext("2d");let W=0,H=0,sparks=[],running=true;
  const resize=()=>{W=cv.width=hero.clientWidth;H=cv.height=hero.clientHeight};
  resize();addEventListener("resize",resize,{passive:true});
  const spawn=()=>({x:Math.random()*W,y:H*0.55+Math.random()*H*0.45,
    vx:(Math.random()-.5)*1.6,vy:-(0.6+Math.random()*1.8),
    life:1,decay:0.006+Math.random()*0.012,r:0.8+Math.random()*1.9});
  for(let i=0;i<16;i++){const s=spawn();s.y=Math.random()*H;sparks.push(s)}
  new IntersectionObserver(es=>{running=es[0].isIntersecting}).observe(hero);
  (function loop(){
    requestAnimationFrame(loop);
    if(!running||document.hidden)return;
    ctx.clearRect(0,0,W,H);
    sparks=sparks.map(s=>{
      s.x+=s.vx;s.y+=s.vy;s.vy+=0.012;s.life-=s.decay;
      if(s.life<=0||s.y<-6)return spawn();
      ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,7);
      ctx.fillStyle="rgba(255,"+Math.round(150+80*s.life)+",40,"+(0.85*s.life)+")";
      ctx.fill();
      return s;
    });
  })();
}
/* gentle tilt on cards (fine pointers only) */
if(window.matchMedia&&matchMedia("(pointer:fine)").matches&&!reduced){
  document.querySelectorAll(".card,.workcard").forEach(card=>{
    card.addEventListener("pointermove",e=>{
      const r=card.getBoundingClientRect();
      const rx=((e.clientY-r.top)/r.height-.5)*-5,ry=((e.clientX-r.left)/r.width-.5)*6;
      card.style.transform="perspective(800px) rotateX("+rx+"deg) rotateY("+ry+"deg) translateY(-5px)";
    });
    card.addEventListener("pointerleave",()=>{card.style.transform=""});
  });
}
/* testimonial auto-scroll row */
const testi=document.querySelector("#testimonials");
if(testi){
  const reviews=Array.from(testi.querySelectorAll(":scope > .review"));
  if(reviews.length>1){
    const row=document.createElement("div");row.className="reviews-row";
    reviews[0].before(row);reviews.forEach(r=>row.appendChild(r));
    if(!reduced){
      let paused=false;
      ["pointerdown","touchstart","mouseenter","focusin"].forEach(ev=>
        row.addEventListener(ev,()=>{paused=true},{passive:true}));
      ["mouseleave","focusout"].forEach(ev=>
        row.addEventListener(ev,()=>{paused=false},{passive:true}));
      setInterval(()=>{if(paused||document.hidden)return;
        const max=row.scrollWidth-row.clientWidth;
        row.scrollTo({left:row.scrollLeft>=max-10?0:row.scrollLeft+Math.min(354,row.clientWidth*.86),behavior:"smooth"});
      },4200);
    }
  }
}
})();

/* Electrified logo intro: pops out, arcs/sparks, then reveals the site.
   Once per browser session; tap/click/any key skips. */
(function(){
"use strict";
var KEY="co_intro_seen_v1";
var reduced=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function seen(){try{return sessionStorage.getItem(KEY)==="1"}catch(e){return false}}
function markSeen(){try{sessionStorage.setItem(KEY,"1")}catch(e){}}
function playIntro(force){
  if(document.querySelector(".co-intro"))return;
  if(!force&&seen())return;
  markSeen();
  var overlay=document.createElement("div");
  overlay.className="co-intro";
  overlay.setAttribute("role","button");
  overlay.setAttribute("aria-label","Charlie Ornamental intro. Activate to skip.");
  overlay.innerHTML='<canvas aria-hidden="true"></canvas>'+
    '<div class="co-intro-inner"><div class="co-intro-logo-wrap">'+
    '<img class="co-intro-logo" src="images/logo.png" alt="Charlie Ornamental LLC logo"></div>'+
    '<h2>Charlie Ornamental LLC</h2><p>Fabricate <span>·</span> Weld <span>·</span> Install</p></div>'+
    '<div class="co-intro-skip">Tap to skip</div>';
  document.body.appendChild(overlay);
  document.body.classList.add("co-intro-open");

  var canvas=overlay.querySelector("canvas"),ctx=canvas&&canvas.getContext("2d");
  var wrap=overlay.querySelector(".co-intro-logo-wrap");
  var raf=0,finished=false,start=performance.now(),sparks=[];
  var timers=[];
  function resize(){
    if(!ctx)return;
    var dpr=Math.min(window.devicePixelRatio||1,1.5);
    canvas.width=Math.round(innerWidth*dpr);canvas.height=Math.round(innerHeight*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function jagged(x1,y1,x2,y2,segments,spread){
    var pts=[[x1,y1]];
    for(var i=1;i<segments;i++){
      var t=i/segments,fall=1-Math.abs(t-.5)*1.35;
      pts.push([x1+(x2-x1)*t+(Math.random()-.5)*spread*fall,
                y1+(y2-y1)*t+(Math.random()-.5)*spread*fall]);
    }
    pts.push([x2,y2]);return pts;
  }
  function stroke(pts,color,width,blur){
    ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);
    for(var i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap="round";ctx.lineJoin="round";
    ctx.shadowColor=color;ctx.shadowBlur=blur;ctx.stroke();ctx.shadowBlur=0;
  }
  function draw(now){
    if(finished||!ctx)return;
    var elapsed=now-start;
    ctx.clearRect(0,0,innerWidth,innerHeight);
    var r=wrap.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,radius=r.width*.52;
    if(elapsed>330&&elapsed<2180){
      var arcs=window.innerWidth<640?6:9;
      for(var a=0;a<arcs;a++){
        var ang=Math.random()*Math.PI*2;
        var sx=cx+Math.cos(ang)*radius,sy=cy+Math.sin(ang)*radius;
        var reach=radius*(.45+Math.random()*.95);
        var ex=cx+Math.cos(ang)*(radius+reach)+(Math.random()-.5)*70;
        var ey=cy+Math.sin(ang)*(radius+reach)+(Math.random()-.5)*70;
        var pts=jagged(sx,sy,ex,ey,7,34);
        stroke(pts,"rgba(56,207,255,.78)",3.2,15);
        stroke(pts,"rgba(255,255,255,.96)",1.25,8);
        if(Math.random()<.55){
          var mid=pts[3];
          stroke(jagged(mid[0],mid[1],mid[0]+(Math.random()-.5)*130,mid[1]+(Math.random()-.5)*130,4,24),
                 "rgba(126,231,255,.72)",1.5,10);
        }
      }
      if(sparks.length<90&&Math.random()<.9){
        var sa=Math.random()*Math.PI*2;
        sparks.push({x:cx+Math.cos(sa)*radius,y:cy+Math.sin(sa)*radius,
          vx:Math.cos(sa)*(1.2+Math.random()*3.6),vy:Math.sin(sa)*(1.2+Math.random()*3.6)-.7,
          life:1,decay:.018+Math.random()*.025,r:.8+Math.random()*2.1});
      }
    }
    sparks=sparks.filter(function(s){
      s.x+=s.vx;s.y+=s.vy;s.vy+=.075;s.life-=s.decay;
      if(s.life<=0)return false;
      ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,7);
      ctx.fillStyle="rgba(255,"+Math.round(145+90*s.life)+",35,"+(.95*s.life)+")";
      ctx.shadowColor="#ffb347";ctx.shadowBlur=9;ctx.fill();ctx.shadowBlur=0;
      return true;
    });
    raf=requestAnimationFrame(draw);
  }
  function finish(){
    if(finished)return;finished=true;
    timers.forEach(clearTimeout);
    cancelAnimationFrame(raf);
    removeEventListener("resize",resize);
    removeEventListener("keydown",skip,true);
    document.body.classList.remove("co-intro-open");
    overlay.classList.add("leaving");
    setTimeout(function(){if(overlay.parentNode)overlay.parentNode.removeChild(overlay)},
               reduced?200:480);
  }
  function skip(e){if(e&&e.type==="keydown"){e.preventDefault();e.stopPropagation()}finish()}
  overlay.addEventListener("pointerdown",skip);
  addEventListener("keydown",skip,true);
  addEventListener("resize",resize,{passive:true});
  resize();
  if(ctx&&!reduced)raf=requestAnimationFrame(draw);
  timers.push(setTimeout(finish,reduced?550:2500));
  timers.push(setTimeout(function(){
    document.body.classList.remove("co-intro-open");
    if(overlay.parentNode)overlay.parentNode.removeChild(overlay);
  },3400));
}
var footer=document.querySelector("footer");
if(footer&&!footer.querySelector(".intro-replay")){
  var replay=document.createElement("button");
  replay.type="button";replay.className="btn alt intro-replay";
  replay.textContent="⚡ Replay Intro";
  replay.setAttribute("aria-label","Replay the electrified logo intro");
  replay.addEventListener("click",function(){playIntro(true)});
  footer.appendChild(replay);
}
playIntro(false);
})();

/* Installable app (PWA) */
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});}
