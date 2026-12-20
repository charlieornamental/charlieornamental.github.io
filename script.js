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
