/* Charlie Ornamental — Design Studio
   Scan -> tape-measure calibration -> design catalog -> parametric 3D + photo overlay.
   Original implementation. Three.js via CDN. Photo never leaves the device. */
(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

var DESIGNS=[
 {id:'picket-rail',name:'Classic Picket Railing',kind:'picket',price:175,unit:'ft',blurb:'36 in high · per linear ft · Price after scan estimate',photo:'images/angi-work-18.jpg'},
 {id:'horiz-rail',name:'Horizontal Bar Railing',kind:'horizontal',price:175,unit:'ft',blurb:'36 in high · per linear ft · Price after scan estimate',photo:'images/angi-work-37.jpg'},
 {id:'scroll-rail',name:'Ornamental Scroll Railing',kind:'scroll',price:175,unit:'ft',blurb:'36 in high · per linear ft · Price after scan estimate',photo:'images/angi-work-25.jpg'},
 {id:'cable-rail',name:'Cable Railing',kind:'cable',price:175,unit:'ft',blurb:'36 in high · per linear ft · Price after scan estimate',photo:'images/angi-work-11.jpg'},
 {id:'picket-fence',name:'Picket Fence',kind:'fence',price:95,unit:'ft',blurb:'48 / 72 in high · per linear ft · Price after scan estimate',photo:'images/google-work-6.jpg'},
 {id:'walk-gate',name:'Walk Gate',kind:'gate',price:1250,unit:'each',blurb:'48 in wide standard · Price after scan estimate',photo:'images/google-work-2.jpg'},
 {id:'drive-gate',name:'Red Ornamental Driveway Gate',kind:'drivegate',price:1250,unit:'each',blurb:'12 ft wide standard · Price after scan estimate',photo:'images/angi-work-7.jpg'},
 {id:'window-guard',name:'Window Guard',kind:'window',price:375,unit:'each',blurb:'36 × 48 in standard · Price after scan estimate',photo:'images/google-work-5.jpg'},
 {id:'security-door',name:'White Security Door',kind:'door',price:1250,unit:'each',blurb:'32 / 34 / 36 x 80 in · Price after scan estimate',photo:'images/google-work-3.jpg'},
 {id:'stair-rail',name:'Wall Handrail',kind:'stair',price:95,unit:'ft',blurb:'36 in high · per linear ft · Price after scan estimate',photo:'images/angi-work-20.jpg'},
 /* recreated from our own work photos — card thumbnail is the actual job photo */
 {id:'spiral',name:'Spiral Staircase',kind:'spiral',price:725,unit:'height-ft',blurb:'72 in (6 ft) diameter standard · per ft of height · Price after scan estimate',photo:'images/c3bb54_0f8b3381fdc043d1a4472123599b1648.jpg',photo2:'images/google-work-4.jpg',star:true},
 {id:'straight-stairs',name:'Straight Metal Staircase',kind:'straight-stairs',price:850,unit:'height-ft',blurb:'Steps + platform + rails · per ft of height · Price after scan estimate',photo:'images/c3bb54_0be49505f2714e95b052240d05dd8f6c.jpg'},
 {id:'porch-railing',name:'Porch Steps Railing',kind:'porch',price:95,unit:'ft',blurb:'36 in high · per linear ft · Price after scan estimate',photo:'images/c3bb54_b8f4a74627a04440b1852ed224fe1e41.jpg'},
 {id:'steel-frame',name:'Structural Steel Frame',kind:'frame',price:0,unit:'custom',blurb:'Standard beams · custom size · Price after scan estimate',photo:'images/c3bb54_f57d36edc71d48c5bfd044b9c5d374af.jpg'},
 {id:'custom-fabrication',name:'Custom Fabrication & Welding',kind:'custom',price:175,unit:'hour',blurb:'Welding repairs from $175/hr · Price after scan estimate',photo:'images/angi-work-29.jpg'},
 {id:'juliet-balcony',name:'Juliet Balcony Railing',kind:'picket',price:175,unit:'ft',blurb:'36 in high · custom width · Price after scan estimate',photo:'images/angi-work-44.jpg'},
 {id:'front-steps-railing',name:'Front Steps Railing',kind:'porch',price:95,unit:'ft',blurb:'36 in high · per linear ft · Price after scan estimate',photo:'images/angi-work-15.jpg'},
 {id:'ramp-railing',name:'Ramp Railing',kind:'picket',price:175,unit:'ft',blurb:'36 in high · per linear ft · Price after scan estimate',photo:'images/angi-work-28.jpg'},
 {id:'circle-fence',name:'Circle-Design Fence',kind:'scroll',price:95,unit:'ft',blurb:'48 / 72 in high · per linear ft · Price after scan estimate',photo:'images/angi-work-41.jpg'},
 {id:'arched-fence',name:'Arched Fence & Railing',kind:'scroll',price:95,unit:'ft',blurb:'48 in high · per linear ft · Price after scan estimate',photo:'images/angi-work-42.jpg'},
 {id:'solid-double-gate',name:'Solid Double Gate',kind:'drivegate',price:1250,unit:'each',blurb:'12 ft wide standard · Price after scan estimate',photo:'images/angi-work-13.jpg'},
 {id:'wood-steel-gate',name:'Wood & Steel Double Gate',kind:'drivegate',price:1250,unit:'each',blurb:'10-12 ft wide standard · Price after scan estimate',photo:'images/angi-work-40.jpg'},
 {id:'ornate-security-door',name:'Ornate Security Door',kind:'door',price:1250,unit:'each',blurb:'36 x 80 in standard · Price after scan estimate',photo:'images/angi-work-4.jpg'},
 {id:'bronze-security-door',name:'Bronze Security Door',kind:'door',price:1250,unit:'each',blurb:'36 x 80 in standard · Price after scan estimate',photo:'images/angi-work-14.jpg'},
 {id:'double-security-door',name:'Double Security Door',kind:'door',price:1250,unit:'each',blurb:'60 / 72 x 80 in · Price after scan estimate',photo:'images/angi-work-3.jpg'},
 {id:'basement-window-grate',name:'Basement Window Grate',kind:'window',price:375,unit:'each',blurb:'36 x 24 in standard · Price after scan estimate',photo:'images/angi-work-10.jpg'},
 {id:'window-well-grate',name:'Window-Well Grate',kind:'window',price:375,unit:'each',blurb:'Custom well size · Price after scan estimate',photo:'images/angi-work-24.jpg'},
 {id:'exterior-staircase',name:'Exterior Metal Staircase',kind:'straight-stairs',price:850,unit:'height-ft',blurb:'10 in tread · 7.5 in rise · Price after scan estimate',photo:'images/google-work-7.jpg'},
 {id:'structural-beams',name:'Structural Steel Beams',kind:'frame',price:0,unit:'custom',blurb:'12 in beam standard · Price after scan estimate',photo:'images/c3bb54_18bbc46ff2eb409e941c514c28a29c64.jpg'},
 {id:'garage-door',name:'Garage Door',kind:'garage',price:0,unit:'custom',blurb:'96 × 84 in standard · Price after scan estimate',photo:'images/icons/icon-garage-door.jpg'}
];
var DESIGN_ICON={'picket-rail':'picket-rail','horiz-rail':'horiz-rail','scroll-rail':'scroll-rail','cable-rail':'cable-rail','picket-fence':'fence','walk-gate':'walk-gate','drive-gate':'drive-gate','window-guard':'window-guard','security-door':'security-door','stair-rail':'stair-rail','spiral':'spiral','straight-stairs':'straight-stairs','porch-railing':'porch-railing','steel-frame':'beams','custom-fabrication':'custom','garage-door':'garage-door','juliet-balcony':'picket-rail','front-steps-railing':'porch-railing','ramp-railing':'picket-rail','circle-fence':'scroll-rail','arched-fence':'scroll-rail','solid-double-gate':'drive-gate','wood-steel-gate':'drive-gate','ornate-security-door':'security-door','bronze-security-door':'security-door','double-security-door':'security-door','basement-window-grate':'window-guard','window-well-grate':'window-guard','exterior-staircase':'straight-stairs','structural-beams':'beams'};
function iconImg(name,alt,cls){return '<img class="iconimg '+(cls||'')+'" src="images/icons/icon-'+name+'.jpg" alt="'+alt+'" loading="lazy" decoding="async">'}

/* Short labels and messages. symbolOnly() formats measurements compactly. */
function symbolOnly(t){
 return String(t==null?'':t)
  .replace(/sq ft/g,'▢').replace(/(\d) ft(?!²)/g,'$1′').replace(/(\d) in\b/g,'$1″')
  .replace(/[A-Za-z]+/g,'').replace(/\s+/g,' ').replace(/ ([·×])/g,' $1').trim();
}
function setSymbolMsg(el,t){if(!el)return;el.setAttribute('aria-label',String(t==null?'':t));el.textContent=String(t==null?'':t)}
function symHtml(icon,label){return '<span class="sym" aria-hidden="true">'+icon+'</span><span class="symlab">'+label+'</span>'}
var FINISHES=[
 {name:'Matte Black',hex:'#15171c',css:'#23262e'},
 {name:'Bronze',hex:'#5a3d22',css:'#7a5636'},
 {name:'White',hex:'#e8e8e6',css:'#f2f2f0'},
 {name:'Galvanized',hex:'#9aa3ad',css:'#b7bfc9'}
];
var S={
 img:null,imgURL:null,stream:null,
 mode:'cal',pts:{cal:[],width:[],height:[],diag:[]},tapOrder:[],
 design:null,designPicked:false,finish:FINISHES[0],spacing:4,topRail:'flat', /* security door: fill-first default, no assumed rails/stairs */
 widthIn:120,heightIn:42,diagIn:0,measured:false,
 spiralDia:72,spiralHeight:108,spiralRot:270,
 ocr:[],ocrSel:[],autoBox:null,scene:null,sceneSel:null,sceneQuad:null,sceneAssumption:'',
 fitQuad:null,fitManual:false,fitDirty:false,fitSource:'',ovScalePrev:100,
 editMode:false,addType:null,editType:null,showOtherTypes:true,sceneOrig:null,sceneUndo:[],editDrag:null,measureNote:'',nudgeCorner:0,realistic:true,lightCache:null,activeParam:null,dimHits:[],drawMode:false,freehand:null,tapeAuto:null
};
function designById(id){for(var i=0;i<DESIGNS.length;i++)if(DESIGNS[i].id===id)return DESIGNS[i];return DESIGNS[0]}
function fmtIn(inches){
 if(!inches||inches<=0)return '—';
 var ft=Math.floor(inches/12),inn=Math.round((inches-ft*12)*4)/4;
 if(inn===12){ft++;inn=0}
 return ft+' ft '+(inn%1?inn.toFixed(2).replace(/0+$/,'').replace(/\.$/,''):inn)+' in';
}
function money(n){return '$'+Math.round(n).toLocaleString('en-US')}
/* Mr. Charles pricing: fence by height (~4ft $95/ft, ~6ft $125/ft),
   stairs per foot of HEIGHT (spiral $725, straight $850). */
function designUnitPrice(d,heightIn){
 if(!d)return 0;
 if(d.kind==='fence'||d.id==='circle-fence'||d.id==='arched-fence')
   return (heightIn||48)>60?125:95;
 return d.price;
}
function designEstimate(d,widthIn,heightIn,spiralHeightIn,spiralDiaIn){
 if(!d||d.unit==='custom')return 0;
 if(d.kind==='spiral')return d.price*Math.max(spiralHeightIn||heightIn||108,0)/12*((spiralDiaIn||72)>72?1.15:1);
 if(d.unit==='height-ft')return d.price*Math.max(heightIn||0,0)/12;
 if(d.unit==='ft')return designUnitPrice(d,heightIn)*Math.max(widthIn||0,0)/12;
 return d.price;
}
function estimate(){
 return designEstimate(S.design,S.widthIn,S.heightIn,S.spiralHeight,S.spiralDia);
}
function estimateText(){
 if(!S.design)return 'Pick one design';
 if(S.design.unit==='custom')return 'Custom quote';
 return money(estimate());
}
/*TAPE-STANDARD-PURE-START*/
/* Tape tick scale + standard-size double-check (pure, unit-tested).
   Tape: profile = dark-tick energy sampled along the tape strip.
   Minor ticks repeat every fraction of an inch; the long inch marks
   are taller (more dark energy), so long-peak spacing = 1 inch.
   Standards: nearest standard size for the selected item; typed
   measurements are never changed. */
function medianOf(a){
 if(!a||!a.length)return 0;
 var b=a.slice().sort(function(x,y){return x-y});
 return b[Math.floor(b.length/2)];
}
function tapeTickScale(profile){
 if(!profile||profile.length<40)return null;
 var n=profile.length,sm=new Array(n),i,j;
 for(i=0;i<n;i++){var s=0,c=0;
  for(j=-1;j<=1;j++){var t=i+j;if(t>=0&&t<n){s+=profile[t];c++}}
  sm[i]=s/c;}
 var base=medianOf(sm),maxV=0;
 for(i=0;i<n;i++){sm[i]=Math.max(0,sm[i]-base);if(sm[i]>maxV)maxV=sm[i]}
 if(!(maxV>0))return null;
 var peaks=[];
 for(i=2;i<n-2;i++){
  if(sm[i]>=sm[i-1]&&sm[i]>=sm[i+1]&&sm[i]>sm[i-2]&&sm[i]>sm[i+2]&&sm[i]>maxV*0.22){
   if(peaks.length&&i-peaks[peaks.length-1].x<3){
    if(sm[i]>peaks[peaks.length-1].v)peaks[peaks.length-1]={x:i,v:sm[i]};
   }else peaks.push({x:i,v:sm[i]});
  }
 }
 if(peaks.length<4)return null;
 function spacings(list){
  var out=[];for(var k=1;k<list.length;k++)out.push(list[k].x-list[k-1].x);
  return out;
 }
 var minor=medianOf(spacings(peaks));
 if(!(minor>=3))return null;
 var longPeaks=peaks.filter(function(p){return p.v>=maxV*0.62});
 var longPx=longPeaks.length>=3?medianOf(spacings(longPeaks)):0;
 var period=minor,ticksPerInch=1;
 if(longPx>=minor*3.2&&longPx<=minor*17){
  period=longPx;ticksPerInch=Math.max(1,Math.round(longPx/minor));
 }
 /* spacing consistency + autocorrelation at the inch period */
 var sp=spacings(longPeaks.length>=3&&period===longPx?longPeaks:peaks);
 var dev=sp.length?sp.reduce(function(a,v){return a+Math.abs(v-period)},0)/sp.length/Math.max(1,period):0.5;
 var lag=Math.max(3,Math.round(period)),num=0,den=0;
 for(i=0;i+lag<n;i++){num+=sm[i]*sm[i+lag];den+=sm[i]*sm[i]}
 var score=den>0?num/den:0;
 var conf=Math.round(Math.max(30,Math.min(94,
   42+Math.min(26,peaks.length*1.6)+score*34-dev*70)));
 return{pxPerInch:period,minorPx:minor,longPx:longPx||period,
        ticksPerInch:ticksPerInch,ticks:peaks.length,score:score,conf:conf};
}
var STANDARD_CHECKS={
 door:{w:[32,34,36],h:[80],label:'32/34/36 × 80 in'},
 'open-space':{w:[32,34,36],h:[80],label:'32/34/36 × 80 in'},
 opening:{w:[32,34,36],h:[80],label:'32/34/36 × 80 in'},
 window:{w:[24,30,36,48],h:[36,48,60],label:'36 × 48 in'},
 'window-guard':{w:[24,30,36,48],h:[36,48,60],label:'36 × 48 in'},
 'garage-door':{w:[96,108,192],h:[84,96],label:'96 × 84 in'},
 gate:{w:[36,48,60,72,96,120],h:[48,60,72],label:'48 in wide'},
 fence:{h:[48,72],label:'48/72 in high'},
 rail:{h:[36,42],label:'36 in high'},
 spiral:{w:[48,54,60,66,72],h:[96,108,120],label:'60 in diameter'},
 beam:{h:[8,12,16],label:'12 in beam'}
};
function nearestStandard(list,v){
 var best=null,bd=1e9;
 (list||[]).forEach(function(s){
  var d=Math.abs(Math.log(v/s));if(d<bd){bd=d;best=s}
 });
 return best;
}
function standardDoubleCheck(type,w,h,opts){
 opts=opts||{};
 var out={status:'none',w:w,h:h,nearestW:null,nearestH:null,offPct:0,
          confDelta:0,rangeAdd:0,label:'',note:''};
 if(!(w>0)&&!(h>0))return out;
 if(opts.userW>0&&opts.userH>0){
  out.status='typed';out.note='✓ your size';return out;
 }
 var checks=[];
 if(type==='stairs'){
  var steps=opts.steps||0;
  if(steps>0&&h>0&&!(opts.userH>0)){
   var rise=h/steps;
   checks.push({dim:'h',val:h,near:steps*7.5,off:Math.abs(rise-7.5)/7.5});
  }
  if(opts.tread>0)checks.push({dim:'tread',val:opts.tread,near:10,
   off:Math.abs(opts.tread-10)/10});
  out.label='7.5 in rise · 10 in tread';
 }else{
  var std=STANDARD_CHECKS[type];
  if(!std)return out;
  out.label=std.label;
  if(std.w&&w>0&&!(opts.userW>0)){
   var nw=nearestStandard(std.w,w);out.nearestW=nw;
   checks.push({dim:'w',val:w,near:nw,off:Math.abs(w-nw)/nw});
  }
  if(std.h&&h>0&&!(opts.userH>0)){
   var nh=nearestStandard(std.h,h);out.nearestH=nh;
   checks.push({dim:'h',val:h,near:nh,off:Math.abs(h-nh)/nh});
  }
 }
 if(!checks.length)return out;
 var maxOff=Math.max.apply(null,checks.map(function(c){return c.off}));
 out.offPct=Math.round(maxOff*100);
 if(maxOff<=0.15){
  out.status='ok';out.confDelta=6;out.rangeAdd=-2;
  out.note='✓ standard check';
  return out;
 }
 /* off standard: flag + blend toward nearest standard (log space) */
 out.status='warn';out.confDelta=-12;out.rangeAdd=8;
 out.note='⚠️ check size';
 checks.forEach(function(c){
  if(c.off<=0.15)return;
  var strength=c.off>0.4?0.62:0.5;
  var blended=Math.exp((1-strength)*Math.log(c.val)+strength*Math.log(c.near));
  if(c.dim==='w')out.w=blended;
  if(c.dim==='h')out.h=blended;
 });
 return out;
}
/*TAPE-STANDARD-PURE-END*/

function selectDesign(d){
 /* Only the user picks a design: card tap or catalogue/recreate link. */
 S.design=d;S.designPicked=true;S.fitManual=false;S.fitDirty=true;
 if(d.kind==='spiral'){S.widthIn=S.spiralDia;S.heightIn=S.spiralHeight}
 renderCatalog();renderDesignResult();buildModel();renderOverlay();renderQuote();
}
function selectedObjectsSummary(){
 var el=selectedEl();if(!el)return'';
 var d=S.design,est=d?estimate():0;
 var fillLine=(el.type==='open-space'||el.type==='opening'||el.openState)?
  (el.fillChoice?('Fill open space with '+el.fillChoice+' — opening size '):'Pick door or window fill — opening size '):'';
 return '\nSelected object: '+el.label+' — '+fillLine+(d?d.name+' — ':'')+fmtIn(elW(el))+' wide x '+fmtIn(elH(el))+' high'+
  (el.type==='stairs'?(', '+elSteps(el)+' steps'):'')+(d?(' — '+(d.unit==='custom'?'custom quote':money(est)+' starting estimate')):' — Pick one design');
}
function summaryText(){
 return (S.design?S.design.name:'Pick one design')+' · '+S.finish.name+' · '+S.spacing+' in spacing · top rail: '+S.topRail+
  '\nWidth: '+fmtIn(S.widthIn)+' · Height: '+fmtIn(S.heightIn)+(S.diagIn?(' · Diagonal: '+fmtIn(S.diagIn)):'')+
  '\nPlacement angle: about '+Math.round(placementAngleDeg())+' degrees (auto-fitted to photo)'+
  ((function(){var el=selectedEl();return isFillable(el)?
    ('\n'+(fillChoiceOf(el)?('Fill open space with '+fillChoiceOf(el)):'Pick door or window fill')+', opening size '+fmtIn(elW(el))+' x '+fmtIn(elH(el))+' ('+(elW(el)*elH(el)/144).toFixed(1)+' sq ft)') :''})())+
  ((function(){var el=selectedEl();return el&&el.measureRefs?
    ('\nMeasurements estimated from the dimensions around the selected area ('+el.measureRefs+') with perspective correction: about '+el.measureConf+'% confidence, ±'+el.measureRange+'%. Your typed measurements always win. Final measurements are confirmed at the site visit — no estimate from a photo is guaranteed exact.') :''})())+
  ((function(){var el=selectedEl();return el&&el.standardCheck&&el.standardCheck.status!=='none'?
    ('\nStandard check: '+standardCheckText(el)+' · '+el.measureConf+'% confidence, ±'+el.measureRange+'%.') :''})())+
  (S.sceneAssumption?('\n'+S.sceneAssumption):'')+
  (S.measureNote?('\nYour edited measurements: '+S.measureNote):'')+
  (S.design&&S.design.kind==='spiral'?('\nSpiral options: '+S.spiralDia+' in diameter · '+fmtIn(S.spiralHeight)+' floor-to-floor · '+S.spiralRot+' degree turn'):'')+
  (!S.design?'\nPick one design — price after scan estimate.':S.design.unit==='custom'?'\nCustom quote — final price after site visit.':
   '\nStarting estimate: '+money(estimate())+' — final quote after site visit.')+selectedObjectsSummary();
}

/* ---------- wizard ---------- */
var curStep=1;
var STEP_NAMES={1:'📷 Scan',2:'📏 Measure',3:'🎨 Design',4:'🧊 3D + Quote'};
var STEP_NEXT={1:'📏 Measure →',2:'🎨 Design →',3:'🧊 3D →',4:'📝 Quote ↓'};
function goStep(n){
 if(n===4&&!S.design){
  var dm=$('designResult');if(dm)dm.innerHTML='<strong>Pick one design</strong><br>Tap one design card. Price after scan estimate.';
  n=3;
 }
 curStep=n;
 document.querySelectorAll('.panel').forEach(function(p){p.classList.remove('active')});
 $('panel'+n).classList.add('active');
 document.querySelectorAll('.stepbtn').forEach(function(b){
   var s=+b.dataset.step;b.classList.toggle('active',s===n);b.classList.toggle('done',s<n);
   if(s===n)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
 });
 var prog=$('stepProgress');if(prog)prog.textContent='Step '+n+' of 4 · '+STEP_NAMES[n];
 var intro=$('scannerIntro');if(intro)intro.hidden=(n!==1);
 var back=$('wizBack'),next=$('wizNext');
 if(back){back.disabled=(n===1);back.innerHTML=symHtml('←','Back');back.setAttribute('aria-label','Back');}
 if(next){var np=STEP_NEXT[n].split(' ');next.innerHTML=symHtml(np[0],np.slice(1).join(' '));next.classList.add('symbtn');next.setAttribute('aria-label',STEP_NEXT[n])}
 $('panel'+n).scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});
 if(n===2)drawMeasure();
 if(n===4){initGL();buildModel();renderOverlay();renderQuote();}
}
document.querySelectorAll('.stepbtn').forEach(function(b){b.addEventListener('click',function(){goStep(+b.dataset.step)})});
document.querySelectorAll('[data-next]').forEach(function(b){b.addEventListener('click',function(){goStep(+b.dataset.next)})});
var wizBack=$('wizBack'),wizNext=$('wizNext');
if(wizBack)wizBack.addEventListener('click',function(){if(curStep>1)goStep(curStep-1)});
if(wizNext)wizNext.addEventListener('click',function(){
 if(curStep<4)goStep(curStep+1);
 else{var q=$('quoteForm');if(q)q.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});}
});

/* ---------- step 1: scan / photo ---------- */
function setPhoto(img,url){
 S.img=img;S.imgURL=url;
 var c=$('photoCanvas');c.hidden=false;
 var maxW=1400,scale=Math.min(1,maxW/img.naturalWidth);
 c.width=Math.round(img.naturalWidth*scale);c.height=Math.round(img.naturalHeight*scale);
 c.getContext('2d').drawImage(img,0,0,c.width,c.height);
 $('scanMsg').textContent='Got it. Next: Measure one object.';
 S.pts={cal:[],width:[],height:[],diag:[]};S.tapOrder=[];S.ocr=[];S.ocrSel=[];S.autoBox=null;
 S.scene=null;S.sceneSel=null;S.editType=null;S.sceneQuad=null;S.sceneAssumption='';S.sceneOrig=null;S.sceneUndo=[];S.editMode=false;S.addType=null;S.measureNote='';S.activeParam=null;S.dimHits=[];S.freehand=null;S.drawMode=false;S.grayCache=null;
 S.fitQuad=null;S.fitManual=false;S.fitDirty=true;S.tapeAuto=null;
 var tr=$('tapeResult');if(tr)tr.innerHTML='';
 var ocrR=$('ocrResults');if(ocrR)ocrR.innerHTML='';var aiM=$('aiMsg');if(aiM)aiM.textContent='';
 var sc=$('sceneChips');if(sc)sc.innerHTML='';var sm=$('sceneMsg');if(sm)sm.textContent='';if(typeof renderEditPanel==='function')renderEditPanel();
 drawMeasure();renderOverlay();
 /* analyze the photo right away: see door / wall / floor / window / stairs,
    arrange + auto-fit based on what it sees (user can tap another element) */
 setTimeout(function(){if(S.img===img){if(typeof detectTapeMeasure==='function')detectTapeMeasure(true);analyzePhoto(true)}},60);
}
function loadFile(file){
 if(!file)return;
 var url=URL.createObjectURL(file),img=new Image();
 img.onload=function(){setPhoto(img,url)};
 img.onerror=function(){$('scanMsg').textContent='✕ 🖼️'};
 img.src=url;
}
$('photoInput').addEventListener('change',function(e){loadFile(e.target.files[0])});
$('startScan').addEventListener('click',function(){
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){
   $('scanMsg').textContent='✕ 📷 → 🖼️';
   return;
 }
 navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false})
 .then(function(stream){
   S.stream=stream;var v=$('scanVideo');v.srcObject=stream;
   $('scanWrap').hidden=false;$('scanBtns').hidden=false;
   return v.play();
 })
 .catch(function(){
   $('scanMsg').textContent='✕ 📷 → 🖼️';
 });
});
function stopStream(){
 if(S.stream){S.stream.getTracks().forEach(function(t){t.stop()});S.stream=null}
 $('scanWrap').hidden=true;$('scanBtns').hidden=true;
}
$('stopScan').addEventListener('click',stopStream);
$('captureBtn').addEventListener('click',function(){
 var v=$('scanVideo');if(!v.videoWidth)return;
 var c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;
 c.getContext('2d').drawImage(v,0,0);
 stopStream();
 var url=c.toDataURL('image/jpeg',0.92),img=new Image();
 img.onload=function(){setPhoto(img,url);goStep(2)};
 img.src=url;
});
$('sampleBtn').addEventListener('click',function(){
 var c=document.createElement('canvas');c.width=1200;c.height=800;var x=c.getContext('2d');
 var g=x.createLinearGradient(0,0,0,800);g.addColorStop(0,'#8fb6d9');g.addColorStop(.55,'#d9e4ec');g.addColorStop(.56,'#7a7f72');g.addColorStop(1,'#565b4e');
 x.fillStyle=g;x.fillRect(0,0,1200,800);
 x.fillStyle='#e6ddcf';x.fillRect(150,180,900,380);
 x.fillStyle='#6b4a35';x.beginPath();x.moveTo(110,190);x.lineTo(600,60);x.lineTo(1090,190);x.closePath();x.fill();
 x.fillStyle='#3d4a57';x.fillRect(240,280,180,200);x.fillRect(780,280,180,200);
 x.fillStyle='#5b3a28';x.fillRect(540,330,130,230);
 x.fillStyle='#c9c2b4';x.fillRect(150,540,900,26);
 x.fillStyle='#f7c948';x.fillRect(200,505,800,26);
 x.fillStyle='#111';x.font='bold 20px Arial';
 for(var i=0;i<=40;i++){var px=200+i*20;x.fillRect(px,505,2,i%4===0?16:9);if(i%4===0)x.fillText(String(i*3),px-8,500)}
 x.fillStyle='#222';x.font='bold 30px Arial';x.fillText('SAMPLE — porch with tape measure',300,760);
 var url=c.toDataURL('image/png'),img=new Image();
 img.onload=function(){setPhoto(img,url)};
 img.src=url;
});

/* ---------- step 2: tape calibration + measure ---------- */
var COLORS={cal:'#ffb347',width:'#3fae5a',height:'#4da3ff',diag:'#e33b3b'};
var HINTS={cal:'👆 📏 👆',width:'👆 ↔️ 👆',height:'👆 ↕️ 👆',diag:'👆 📐 👆'};
document.querySelectorAll('.modebtn').forEach(function(b){
 b.addEventListener('click',function(){
   S.mode=b.dataset.mode;
   document.querySelectorAll('.modebtn').forEach(function(x){x.classList.toggle('active',x===b)});
   $('tapHint').textContent=HINTS[S.mode];
 });
});
function pxDist(a,b){
 if(!S.img)return 0;
 var dx=(a.x-b.x)*S.img.naturalWidth,dy=(a.y-b.y)*S.img.naturalHeight;
 return Math.sqrt(dx*dx+dy*dy);
}
function computeMeasures(){
 var calIn=parseFloat($('calInches').value)||12,ppi=0;
 if(S.pts.cal.length===2)ppi=pxDist(S.pts.cal[0],S.pts.cal[1])/calIn;
 else if(S.tapeAuto&&S.tapeAuto.ppi)ppi=S.tapeAuto.ppi;
 function len(mode){return (ppi&&S.pts[mode].length===2)?pxDist(S.pts[mode][0],S.pts[mode][1])/ppi:0}
 var w=len('width'),h=len('height'),d=len('diag');
 var mw=(parseFloat($('manWFt').value)||0)*12+(parseFloat($('manWIn').value)||0);
 var mh=(parseFloat($('manHFt').value)||0)*12+(parseFloat($('manHIn').value)||0);
 if(mw>0)w=mw; if(mh>0)h=mh;
 S.measured=!!(w||h);
 var prevW=S.widthIn,prevH=S.heightIn;
 if(w>0)S.widthIn=w; if(h>0)S.heightIn=h; S.diagIn=d;
 if(!S.fitManual&&(Math.abs(S.widthIn-prevW)>0.01||Math.abs(S.heightIn-prevH)>0.01))S.fitDirty=true;
 var el=$('measureResult');
 if(!S.img&&!mw&&!mh){el.innerHTML='📷 / ↔️ ↕️';return}
 if(!ppi&&!mw&&!mh){el.innerHTML='👆 📏 👆';return}
 var sq=(S.widthIn*S.heightIn/144);
 var selEl=(typeof selectedEl==='function')?selectedEl():null;
 var chkTxt=selEl&&typeof standardCheckText==='function'?standardCheckText(selEl):'';
 el.innerHTML='↔️ <strong>'+fmtIn(S.widthIn)+'</strong> · ↕️ <strong>'+fmtIn(S.heightIn)+'</strong>'+
  (S.diagIn?(' · 📐 '+fmtIn(S.diagIn)):'')+'<br>'+(S.widthIn/12).toFixed(2)+'′ · '+sq.toFixed(1)+' ft²'+
  (chkTxt?('<br><span class="'+(selEl.standardCheck&&selEl.standardCheck.status==='warn'?'std-warn':'std-ok')+'">'+chkTxt+'</span>'):'')+
  (selEl&&selEl.measureConf?(' · '+selEl.measureConf+'% ±'+selEl.measureRange+'%'):'');
 renderDesignResult();renderQuote();
}
function drawMeasure(){
 var c=$('measureCanvas'),x=c.getContext('2d');
 if(!S.img){c.width=1000;c.height=620;x.fillStyle='#171b23';x.fillRect(0,0,c.width,c.height);
  x.fillStyle='#b9bec9';x.font='bold 34px Arial';x.textAlign='center';
  x.fillText('📷',500,310);
  x.font='26px Arial';x.fillText('📷 / 📏',500,360);
  computeMeasures();return}
 var maxW=1400,scale=Math.min(1,maxW/S.img.naturalWidth);
 c.width=Math.round(S.img.naturalWidth*scale);c.height=Math.round(S.img.naturalHeight*scale);
 x.drawImage(S.img,0,0,c.width,c.height);
 ['cal','width','height','diag'].forEach(function(mode){
   var pts=S.pts[mode];if(!pts.length)return;
   x.strokeStyle=COLORS[mode];x.fillStyle=COLORS[mode];x.lineWidth=Math.max(3,c.width/300);
   if(pts.length===2){x.beginPath();x.moveTo(pts[0].x*c.width,pts[0].y*c.height);x.lineTo(pts[1].x*c.width,pts[1].y*c.height);x.stroke()}
   pts.forEach(function(p,i){
     x.beginPath();x.arc(p.x*c.width,p.y*c.height,Math.max(9,c.width/70),0,7);x.fill();
     x.fillStyle='#fff';x.font='bold '+Math.max(16,c.width/45)+'px Arial';x.textAlign='center';
     x.fillText(String(i+1),p.x*c.width,p.y*c.height+6);x.fillStyle=COLORS[mode];
   });
   if(pts.length===2){
     var calIn=parseFloat($('calInches').value)||12,ppi=S.pts.cal.length===2?pxDist(S.pts.cal[0],S.pts.cal[1])/calIn:0;
     var label=mode==='cal'?(calIn+' in tape'):(ppi?fmtIn(pxDist(pts[0],pts[1])/ppi):mode);
     var mx=(pts[0].x+pts[1].x)/2*c.width,my=(pts[0].y+pts[1].y)/2*c.height;
     x.font='bold '+Math.max(18,c.width/38)+'px Arial';
     var tw=x.measureText(label).width+22;
     x.fillStyle='rgba(0,0,0,.75)';x.fillRect(mx-tw/2,my-42,tw,36);
     x.fillStyle='#fff';x.fillText(label,mx,my-16);
   }
 });
 drawAIOverlay(x,c);
 drawFreehandOn(c);
 computeMeasures();
}
/* Pure: tap vs scroll vs drag. A tap is short + nearly still; a mostly
   vertical move is a page scroll; anything else is a drag. Scroll and
   drag gestures NEVER select/deselect — only a deliberate tap does. */
function classifyGesture(dx,dy,dt){
 var d=Math.sqrt(dx*dx+dy*dy);
 if(d<=12&&dt<=700)return 'tap';
 if(Math.abs(dy)>=Math.abs(dx))return 'scroll';
 return 'drag';
}
/* Pure: what a tap does to selection. Tapping empty photo keeps the
   auto-selected area; only tapping a different object switches. */
function tapSelectionAction(currentSel,hitIndex){
 if(hitIndex==null)return {action:'keep',sel:currentSel};
 if(hitIndex===currentSel)return {action:'keep',sel:currentSel};
 return {action:'select',sel:hitIndex};
}

/* ---------- freehand section -> auto-corrected shape ----------
   Draw around/over the area with a finger; on release the rough stroke
   is auto-corrected into the appropriate clean shape (quad, trapezoid,
   long thin quad, ellipse, arch), edge-snapped, classified, and the
   category selections sit underneath the scanner to confirm/change. */
/*FREEHAND-PURE-START*/
function freehandAutoCorrect(rawPts,aspect){
 aspect=aspect>0?aspect:1;
 function cl(v,a,b){return Math.max(a,Math.min(b,v))}
 if(!rawPts||rawPts.length<2)return null;
 /* dedupe + smooth jitter (moving average, isotropic coords) */
 var pts=[];
 rawPts.forEach(function(p){
  var q={x:cl(p.x,0,1),y:cl(p.y,0,1)};
  var last=pts[pts.length-1];
  if(!last||Math.hypot((q.x-last.x)*aspect,q.y-last.y)>0.004)pts.push(q);
 });
 if(pts.length<2)return null;
 /* no heavy smoothing: corners must stay where the finger put them */
 var xs=pts.map(function(p){return p.x}),ys=pts.map(function(p){return p.y});
 var x0=Math.min.apply(null,xs),x1=Math.max.apply(null,xs);
 var y0=Math.min.apply(null,ys),y1=Math.max.apply(null,ys);
 var bw=Math.max(0.01,x1-x0),bh=Math.max(0.01,y1-y0);
 var isoW=bw*aspect,isoH=bh;
 var perim=0,i;
 for(i=1;i<pts.length;i++)perim+=Math.hypot((pts[i].x-pts[i-1].x)*aspect,pts[i].y-pts[i-1].y);
 var closure=Math.hypot((pts[pts.length-1].x-pts[0].x)*aspect,pts[pts.length-1].y-pts[0].y);
 var closed=closure<Math.max(0.06,perim*0.22);
 var area2=0;
 for(i=0;i<pts.length;i++){var p=pts[i],q=pts[(i+1)%pts.length];area2+=p.x*aspect*q.y-q.x*aspect*p.y}
 var area=Math.abs(area2)/2;
 /* PCA orientation / elongation (isotropic) */
 var mx=0,my=0;pts.forEach(function(p){mx+=p.x*aspect;my+=p.y});mx/=pts.length;my/=pts.length;
 var sxx=0,syy=0,sxy=0;
 pts.forEach(function(p){var dx=p.x*aspect-mx,dy=p.y-my;sxx+=dx*dx;syy+=dy*dy;sxy+=dx*dy});
 var theta=0.5*Math.atan2(2*sxy,sxx-syy);
 var lam1=(sxx+syy)/2+Math.sqrt(Math.pow((sxx-syy)/2,2)+sxy*sxy);
 var lam2=Math.max(1e-9,(sxx+syy)/2-Math.sqrt(Math.pow((sxx-syy)/2,2)+sxy*sxy));
 var elong=Math.sqrt(lam1/lam2);
 var axisDeg=Math.abs(theta*180/Math.PI);if(axisDeg>90)axisDeg=180-axisDeg;
 function bboxQuad(){return[{x:x0,y:y0},{x:x1,y:y0},{x:x1,y:y1},{x:x0,y:y1}]}
 function orderQuad(q){
  var cx=0,cy=0;q.forEach(function(p){cx+=p.x;cy+=p.y});cx/=q.length;cy/=q.length;
  q=q.slice().sort(function(a,b){
   return Math.atan2(a.y-cy,(a.x-cx)*aspect)-Math.atan2(b.y-cy,(b.x-cx)*aspect);
  });
  /* start at top-left-ish, go clockwise in screen coords */
  var start=0,best=1e9;
  q.forEach(function(p,i){var d=(p.x-x0)*aspect+(p.y-y0);if(d<best){best=d;start=i}});
  var out=[];for(var k=0;k<q.length;k++)out.push(q[(start+k)%q.length]);
  /* ensure TL,TR,BR,BL winding (signed area positive in screen coords) */
  var sa=0;for(var j=0;j<out.length;j++){var a=out[j],b=out[(j+1)%out.length];sa+=a.x*b.y-b.x*a.y}
  if(sa<0){out=[out[0],out[3],out[2],out[1]]}
  return out.map(function(p){return{x:cl(p.x,0.003,0.997),y:cl(p.y,0.003,0.997)}});
 }
 function hull(points){
  var P=points.map(function(p){return{x:p.x*aspect,y:p.y,ox:p.x,oy:p.y}})
    .sort(function(a,b){return a.x-b.x||a.y-b.y});
  if(P.length<3)return P;
  function cross(o,a,b){return(a.x-o.x)*(b.y-o.y)-(a.y-o.y)*(b.x-o.x)}
  var lower=[],upper=[];
  P.forEach(function(p){
   while(lower.length>=2&&cross(lower[lower.length-2],lower[lower.length-1],p)<=1e-7)lower.pop();
   lower.push(p);
  });
  for(var i=P.length-1;i>=0;i--){var p=P[i];
   while(upper.length>=2&&cross(upper[upper.length-2],upper[upper.length-1],p)<=1e-7)upper.pop();
   upper.push(p);
  }
  lower.pop();upper.pop();
  return lower.concat(upper).map(function(p){return{x:p.ox,y:p.oy}});
 }
 function simplifyTo4(h){
  /* repeatedly drop the vertex whose removal loses least area */
  var q=h.slice();
  function triArea(a,b,c){return Math.abs((b.x-a.x)*aspect*(c.y-a.y)-(c.x-a.x)*aspect*(b.y-a.y))/2}
  while(q.length>4){
   var drop=0,least=1e18;
   for(var i=0;i<q.length;i++){
    var a=q[(i+q.length-1)%q.length],b=q[i],c=q[(i+1)%q.length];
    var ar=triArea(a,b,c);if(ar<least){least=ar;drop=i}
   }
   q.splice(drop,1);
  }
  return q;
 }
 /* arch: curved top, straight sides/bottom */
 var topPts=pts.filter(function(p){return p.y<y0+bh*0.38});
 var topCenter=topPts.filter(function(p){return p.x>x0+bw*0.32&&p.x<x1-bw*0.32});
 var topSides=topPts.filter(function(p){return p.x<x0+bw*0.07||p.x>x1-bw*0.07});
 if(closed&&topCenter.length&&topSides.length&&bh>bw*0.7){
  var centerTop=Math.min.apply(null,topCenter.map(function(p){return p.y}));
  var sideTop=Math.min.apply(null,topSides.map(function(p){return p.y}));
  var bottomPts=pts.filter(function(p){return p.y>y1-bh*0.05});
  var bottomSpread=bottomPts.length?(Math.max.apply(null,bottomPts.map(function(p){return p.x}))-Math.min.apply(null,bottomPts.map(function(p){return p.x}))):0;
  if(sideTop-centerTop>bh*0.13&&bottomSpread>bw*0.62){
   return{shape:'arch',quad:bboxQuad(),angle:0,closed:true,aspect:isoW/Math.max(isoH,0.01)};
  }
 }
 /* circle / ellipse: closed loop, round bbox, steady radius, wide sweep */
 var cx=(x0+x1)/2,cy=(y0+y1)/2;
 var radii=pts.map(function(p){return Math.hypot((p.x-cx)*aspect,p.y-cy)});
 var rMean=radii.reduce(function(a,b){return a+b},0)/radii.length;
 var rVar=Math.sqrt(radii.reduce(function(a,r){return a+Math.pow(r-rMean,2)},0)/radii.length);
 var angles={};pts.forEach(function(p){
  var a=Math.atan2(p.y-cy,(p.x-cx)*aspect);
  angles[Math.floor(((a+Math.PI)/(Math.PI/4)))%8]=1;
 });
 var sweep=Object.keys(angles).length;
 var roundness=Math.min(isoW,isoH)/Math.max(isoW,isoH);
 var fillRatio=area/Math.max(0.0001,isoW*isoH);
 var hullCount=hull(pts).length;
 if(closed&&hullCount>=9&&sweep>=6&&roundness>0.62&&rMean>0.03&&rVar/rMean<0.17&&fillRatio>0.72&&fillRatio<0.86){
  return{shape:'ellipse',quad:bboxQuad(),angle:0,closed:true,aspect:isoW/Math.max(isoH,0.01)};
 }
 /* open line stroke (along stairs/rail/beam): thin quad around the line */
 var lineLike=!closed&&(area<0.16*isoW*isoH||elong>3.2);
 if(lineLike&&perim>0.08){
  var ux=Math.cos(theta),uy=Math.sin(theta);
  var us=pts.map(function(p){return(p.x*aspect-mx)*ux+(p.y-my)*uy});
  var vs=pts.map(function(p){return-(p.x*aspect-mx)*uy+(p.y-my)*ux});
  var u0=Math.min.apply(null,us),u1=Math.max.apply(null,us);
  var v0=Math.min.apply(null,vs),v1=Math.max.apply(null,vs);
  var thick=Math.max(v1-v0,0.045);
  var vc=(v0+v1)/2;
  function corner(u,v){return{x:cl((mx+u*ux-v*uy)/aspect,0.003,0.997),y:cl(my+u*uy+v*ux,0.003,0.997)}}
  var quad=orderQuad([corner(u0,vc-thick/2),corner(u1,vc-thick/2),corner(u1,vc+thick/2),corner(u0,vc+thick/2)]);
  var slope=Math.abs(Math.atan2(quad[1].y-quad[0].y,(quad[1].x-quad[0].x)*aspect)*180/Math.PI);
  return{shape:(slope>12&&slope<68)?'trapezoid':'thin',quad:quad,angle:slope,closed:false,aspect:(u1-u0)/thick};
 }
 /* closed loop -> hull simplified to 4 corners (perspective quad) */
 var h=hull(pts),quad2;
 if(h.length>=4)quad2=orderQuad(simplifyTo4(h));
 else quad2=bboxQuad();
 /* straighten near-axis edges (jitter removal) */
 function straighten(q){
  q=q.map(function(p){return{x:p.x,y:p.y}});
  if(Math.abs(q[0].y-q[1].y)<0.025){var y=(q[0].y+q[1].y)/2;q[0].y=y;q[1].y=y}
  if(Math.abs(q[3].y-q[2].y)<0.025){var y2=(q[3].y+q[2].y)/2;q[3].y=y2;q[2].y=y2}
  if(Math.abs(q[0].x-q[3].x)<0.025){var x=(q[0].x+q[3].x)/2;q[0].x=x;q[3].x=x}
  if(Math.abs(q[1].x-q[2].x)<0.025){var x2=(q[1].x+q[2].x)/2;q[1].x=x2;q[2].x=x2}
  return q;
 }
 quad2=straighten(quad2);
 var topSlope=Math.abs(Math.atan2(quad2[1].y-quad2[0].y,(quad2[1].x-quad2[0].x)*aspect)*180/Math.PI);
 var leftH=Math.abs(quad2[3].y-quad2[0].y),rightH=Math.abs(quad2[2].y-quad2[1].y);
 var heightRatio=Math.min(leftH,rightH)/Math.max(leftH,rightH,0.01);
 var shape='quad';
 if(isoW/Math.max(isoH,0.01)>3||isoH/Math.max(isoW,0.01)>3)shape='thin';
 else if(topSlope>9||heightRatio<0.72)shape='trapezoid';
 return{shape:shape,quad:quad2,angle:topSlope,closed:closed,aspect:isoW/Math.max(isoH,0.01)};
}
/*FREEHAND-PURE-END*/
/* Selected item determines the shape the trace auto-corrects into. */
/*FRAME-PURE-START*/
function shapeForType(type){
 if(type==='spiral')return 'ellipse';
 if(type==='stairs'||type==='rail')return 'sloped';
 if(type==='beam')return 'thin';
 return 'rectangle'; /* door, window, guard, garage, opening, gate, fence */
}
function rectangleFromTrace(rawPts,aspect){
 /* Fit one straight line to each side of the trace (points near that
    side of the bounding box), then intersect the lines: a clean
    rectangle, perspective slant kept, finger jitter removed. */
 aspect=aspect>0?aspect:1;
 if(!rawPts||rawPts.length<4)return null;
 var pts=rawPts.map(function(p){return{x:p.x*aspect,y:p.y}});
 var xs=pts.map(function(p){return p.x}),ys=pts.map(function(p){return p.y});
 function pct(a,q){var b=a.slice().sort(function(u,v){return u-v});
  return b[Math.max(0,Math.min(b.length-1,Math.round(q*(b.length-1))))]}
 var x0=pct(xs,0.02),x1=pct(xs,0.98),y0=pct(ys,0.02),y1=pct(ys,0.98);
 var bw=Math.max(0.01,x1-x0),bh=Math.max(0.01,y1-y0);
 function fitV(sideX){ /* x = a*y+b from points near a vertical side */
  var sel=pts.filter(function(p){return Math.abs(p.x-sideX)<bw*0.20&&p.y>y0+bh*0.08&&p.y<y1-bh*0.08});
  if(sel.length<3)return{a:0,b:sideX};
  var n=sel.length,sy=0,sx=0,syy=0,sxy=0;
  sel.forEach(function(p){sy+=p.y;sx+=p.x;syy+=p.y*p.y;sxy+=p.y*p.x});
  var den=n*syy-sy*sy;if(Math.abs(den)<1e-9)return{a:0,b:sx/n};
  var a=(n*sxy-sy*sx)/den;a=Math.max(-0.6,Math.min(0.6,a));
  return{a:a,b:(sx-a*sy)/n};
 }
 function fitH(sideY){ /* y = a*x+b from points near a horizontal side */
  var sel=pts.filter(function(p){return Math.abs(p.y-sideY)<bh*0.20&&p.x>x0+bw*0.08&&p.x<x1-bw*0.08});
  if(sel.length<3)return{a:0,b:sideY};
  var n=sel.length,sx=0,sy=0,sxx=0,sxy=0;
  sel.forEach(function(p){sx+=p.x;sy+=p.y;sxx+=p.x*p.x;sxy+=p.x*p.y});
  var den=n*sxx-sx*sx;if(Math.abs(den)<1e-9)return{a:0,b:sy/n};
  var a=(n*sxy-sx*sy)/den;a=Math.max(-0.6,Math.min(0.6,a));
  return{a:a,b:(sy-a*sx)/n};
 }
 var L=fitV(x0),R=fitV(x1),T=fitH(y0),B=fitH(y1);
 function corner(v,h){ /* intersect x=v.a*y+v.b with y=h.a*x+h.b */
  var den=1-v.a*h.a;if(Math.abs(den)<0.2)return{x:v.b,y:h.b};
  var y=(h.a*v.b+h.b)/den;return{x:v.a*y+v.b,y:y};
 }
 var q=[corner(L,T),corner(R,T),corner(R,B),corner(L,B)];
 return q.map(function(p){
  return{x:Math.max(0.003,Math.min(0.997,p.x/aspect)),
         y:Math.max(0.003,Math.min(0.997,p.y))};
 });
}
function findFrameQuad(gx,gy,W,H,box){
 /* Search a band around each traced side for the strongest frame edge
    (projection of edge energy along the side, distance-penalised).
    Each side is searched in two halves so perspective slant is kept.
    box/quad are normalised; gx/gy are Sobel magnitude arrays. */
 var bx0=box.x0*W,bx1=box.x1*W,by0=box.y0*H,by1=box.y1*H;
 var bw=Math.max(8,bx1-bx0),bh=Math.max(8,by1-by0);
 var bandX=Math.max(6,bw*0.16),bandY=Math.max(6,bh*0.16);
 function bestV(cx,ya,yb){
  var best=cx,bestScore=-1;
  for(var x=Math.max(1,Math.round(cx-bandX));x<=Math.min(W-2,Math.round(cx+bandX));x++){
   var sum=0,n=0;
   for(var y=Math.max(1,Math.round(ya));y<=Math.min(H-2,Math.round(yb));y++){sum+=gx[y*W+x];n++}
   var score=(n?sum/n:0)/(1+Math.abs(x-cx)/(bandX*1.4));
   if(score>bestScore){bestScore=score;best=x}
  }
  return{pos:best,score:bestScore};
 }
 function bestH(cy,xa,xb){
  var best=cy,bestScore=-1;
  for(var y=Math.max(1,Math.round(cy-bandY));y<=Math.min(H-2,Math.round(cy+bandY));y++){
   var sum=0,n=0;
   for(var x=Math.max(1,Math.round(xa));x<=Math.min(W-2,Math.round(xb));x++){sum+=gy[y*W+x];n++}
   var score=(n?sum/n:0)/(1+Math.abs(y-cy)/(bandY*1.4));
   if(score>bestScore){bestScore=score;best=y}
  }
  return{pos:best,score:bestScore};
 }
 var insetY=bh*0.10,insetX=bw*0.10,midY=(by0+by1)/2,midX=(bx0+bx1)/2;
 var lT=bestV(bx0,by0+insetY,midY),lB=bestV(bx0,midY,by1-insetY);
 var rT=bestV(bx1,by0+insetY,midY),rB=bestV(bx1,midY,by1-insetY);
 var tL=bestH(by0,bx0+insetX,midX),tR=bestH(by0,midX,bx1-insetX);
 var bL=bestH(by1,bx0+insetX,midX),bR=bestH(by1,midX,bx1-insetX);
 /* side line through its two half positions, evaluated at a y */
 function sideX(top,bot,y){
  var yT=(by0+insetY+midY)/2,yB=(midY+by1-insetY)/2;
  if(Math.abs(yB-yT)<1)return top.pos;
  return top.pos+(bot.pos-top.pos)*(y-yT)/(yB-yT);
 }
 function sideY(left,right,x){
  var xL=(bx0+insetX+midX)/2,xR=(midX+bx1-insetX)/2;
  if(Math.abs(xR-xL)<1)return left.pos;
  return left.pos+(right.pos-left.pos)*(x-xL)/(xR-xL);
 }
 var quad=[
  {x:sideX(lT,lB,tL.pos)/W,y:tL.pos/H},
  {x:sideX(rT,rB,tR.pos)/W,y:tR.pos/H},
  {x:sideX(rT,rB,bR.pos)/W,y:bR.pos/H},
  {x:sideX(lT,lB,bL.pos)/W,y:bL.pos/H}];
 var scores=[lT.score,lB.score,rT.score,rB.score,tL.score,tR.score,bL.score,bR.score];
 var mean=scores.reduce(function(a,b){return a+b},0)/scores.length;
 /* sanity: snapped size must stay close to the traced size */
 var nw=(quad[1].x-quad[0].x+quad[2].x-quad[3].x)/2*W;
 var nh=(quad[3].y-quad[0].y+quad[2].y-quad[1].y)/2*H;
 var ok=nw>bw*0.62&&nw<bw*1.45&&nh>bh*0.62&&nh<bh*1.45&&mean>6;
 return{quad:quad,score:mean,ok:ok,
        sides:{left:(lT.pos+lB.pos)/2/W,right:(rT.pos+rB.pos)/2/W,
               top:(tL.pos+tR.pos)/2/H,bottom:(bL.pos+bR.pos)/2/H}};
}
function standardItemMeasure(std,wPx,hPx){
 /* Weak references: selected item's standard size, scaled by the
    traced rectangle's aspect (geometric fit, aspect preserved). */
 if(!std||!(wPx>0)||!(hPx>0))return null;
 if(std.w&&std.h){
  var ppi=Math.sqrt((wPx/std.w)*(hPx/std.h));
  return{w:wPx/ppi,h:hPx/ppi,ppi:ppi,conf:45,rangePct:16};
 }
 if(std.h){var p2=hPx/std.h;return{w:wPx/p2,h:std.h,ppi:p2,conf:42,rangePct:18}}
 if(std.w){var p3=wPx/std.w;return{w:std.w,h:hPx/p3,ppi:p3,ppi2:p3,conf:42,rangePct:18}}
 return null;
}
/*FRAME-PURE-END*/
function snapRectangleToFrame(el){
 /* Browser wrapper: build edge maps, snap rectangle sides to the
    actual frame edges around the trace. Typed sizes never change. */
 if(!el||!S.img)return false;
 var W=480,H=Math.max(120,Math.round(480*S.img.naturalHeight/S.img.naturalWidth));
 var c=document.createElement('canvas');c.width=W;c.height=H;
 var x=c.getContext('2d');x.drawImage(S.img,0,0,W,H);
 var px;try{px=x.getImageData(0,0,W,H).data}catch(e){return false}
 var gray=new Float32Array(W*H),i;
 for(i=0;i<W*H;i++)gray[i]=0.299*px[i*4]+0.587*px[i*4+1]+0.114*px[i*4+2];
 var gx=new Float32Array(W*H),gy=new Float32Array(W*H);
 for(var yy=1;yy<H-1;yy++)for(var xx=1;xx<W-1;xx++){
  var p=yy*W+xx;
  gx[p]=Math.abs(-gray[p-W-1]-2*gray[p-1]-gray[p+W-1]+gray[p-W+1]+2*gray[p+1]+gray[p+W+1]);
  gy[p]=Math.abs(-gray[p-W-1]-2*gray[p-W]-gray[p-W+1]+gray[p+W-1]+2*gray[p+W]+gray[p+W+1]);
 }
 var res=findFrameQuad(gx,gy,W,H,el.box);
 el.frameScore=Math.round(res.score);
 if(!res.ok)return false;
 el.quad=res.quad.map(function(pt){
  return{x:clamp(pt.x,0.003,0.997),y:clamp(pt.y,0.003,0.997)}});
 el.box={x0:Math.min(el.quad[0].x,el.quad[3].x),y0:Math.min(el.quad[0].y,el.quad[1].y),
         x1:Math.max(el.quad[1].x,el.quad[2].x),y1:Math.max(el.quad[2].y,el.quad[3].y)};
 el.snapped=true;el.frameSnapped=true;
 return true;
}
function reshapeTracedElement(el,type){
 /* Same traced area, new selected item: re-shape + re-measure. */
 if(!el)return el;
 var aspect=S.img?S.img.naturalWidth/Math.max(1,S.img.naturalHeight):1;
 var pts=(el.tracePts&&el.tracePts.length>=4)?el.tracePts:el.quad;
 var want=shapeForType(type);
 if(want==='rectangle'){
  var q=rectangleFromTrace(pts,aspect);
  if(q)el.quad=q;
  el.shape='rectangle';
 }else if(want==='ellipse'){
  var xs=pts.map(function(p){return p.x}),ys=pts.map(function(p){return p.y});
  var x0=Math.min.apply(null,xs),x1=Math.max.apply(null,xs);
  var y0=Math.min.apply(null,ys),y1=Math.max.apply(null,ys);
  el.quad=[{x:x0,y:y0},{x:x1,y:y0},{x:x1,y:y1},{x:x0,y:y1}];
  el.shape='ellipse';
 }else{
  var res=freehandAutoCorrect(pts,aspect);
  if(res){el.quad=res.quad;el.shape=res.shape;el.angle=Math.round(res.angle||el.angle||35)}
 }
 el.box={x0:Math.min(el.quad[0].x,el.quad[3].x),y0:Math.min(el.quad[0].y,el.quad[1].y),
         x1:Math.max(el.quad[1].x,el.quad[2].x),y1:Math.max(el.quad[2].y,el.quad[3].y)};
 if(el.shape==='rectangle')snapRectangleToFrame(el);
 el.autoW=null;el.autoH=null; /* re-measure for the new item; typed wins */
 return el;
}

function finishFreehand(points){
 S.freehand=null;
 if(!S.img||!points||points.length<2)return;
 var aspect=S.img.naturalWidth/Math.max(1,S.img.naturalHeight);
 var res=freehandAutoCorrect(points,aspect);
 if(!res){drawMeasure();return}
 /* Picture -> draw area -> measurement. Detection only improves
    accuracy; it NEVER picks the category or design. User's picked
    category is locked; with none picked this stays 'Your Area'
    until the user taps a category underneath. */
 var type=(S.editType&&PRIMARY_TYPES.indexOf(S.editType)>=0)?S.editType:'area';
 var quad=res.quad,shape=res.shape;
 if(shapeForType(type)==='rectangle'){
  quad=rectangleFromTrace(points,aspect)||quad;shape='rectangle';
 }else if(shapeForType(type)==='ellipse'){shape='ellipse'}
 if(!S.scene)S.scene={elements:[],floorY:0.82,floorConf:0};
 pushSceneUndo();
 /* one object per photo: a new trace replaces the old traced object */
 S.scene.elements=S.scene.elements.filter(function(e){return !e.freehand});
 var el={id:'freehand-'+Date.now()+'-'+Math.round(Math.random()*1e6),
  type:type,label:TYPE_SINGULAR[type],conf:90,added:true,edited:true,freehand:true,
  shape:shape,quad:quad,
  tracePts:points.filter(function(p,i){return i%2===0||i===points.length-1})
                 .map(function(p){return{x:p.x,y:p.y}}),
  box:{x0:Math.min(quad[0].x,quad[3].x),y0:Math.min(quad[0].y,quad[1].y),
       x1:Math.max(quad[1].x,quad[2].x),y1:Math.max(quad[2].y,quad[3].y)}};
 if(type==='open-space'||type==='opening'){
  el.baseLabel='Empty Opening — fits a door/window';
  el.openState='empty-opening';el.needsFill=true;
 }
 if(type==='stairs'||type==='spiral'){
  el.subtype=type==='spiral'?'spiral':'porch';
  el.stepCount=type==='spiral'?12:6;el.autoSteps=el.stepCount;
  el.angle=Math.round(res.angle||35);
  el.slopeLine=[{x:quad[3].x,y:quad[3].y},{x:quad[1].x,y:quad[1].y}];
 }
 if(shape==='rectangle')snapRectangleToFrame(el);
 else if(res.shape==='quad'||res.shape==='trapezoid')snapQuadToEdges(el);
 S.scene.elements.push(el);
 prepareSceneElements();renumberScene();estimateFromSurroundings(el);
 S.addType=null;if(type!=='area')S.editType=type;
 S.sceneSel=S.scene.elements.length-1;
 S.editMode=true;syncEditTouchAction(); /* rectangle corners/edges draggable */
 applyEditedToPlacement(el,false);
 renderSceneChips();renderEditPanel();drawMeasure();
 editMsg(type==='area'?('Your Area ✏️ '+fmtIn(elW(el))+' × '+fmtIn(elH(el))+'. Drag corners or edges to adjust. Pick a category underneath — your choice.'):(el.label+' ✏️ '+fmtIn(elW(el))+' × '+fmtIn(elH(el))+'. Drag corners or edges to adjust.'));
 var under=$('editPanel');
 if(under&&curStep===2)under.scrollIntoView({behavior:reduced?'auto':'smooth',block:'nearest'});
}
function syncDrawUI(){
 var on=!!S.drawMode;
 ['drawBtn','drawBtn1'].forEach(function(id){
  var b=$(id);if(!b)return;
  b.setAttribute('aria-pressed',on?'true':'false');
  b.classList.toggle('sel',on);
 });
 ['measureCanvas','photoCanvas'].forEach(function(id){
  var c=$(id);if(c)c.classList.toggle('drawing',on);
 });
 syncEditTouchAction();
}
function setDrawMode(on){
 S.drawMode=!!on;
 if(S.drawMode){S.editMode=false;S.addType=null}
 syncDrawUI();drawMeasure();
}
function canvasNormPoint(canvas,e){
 var r=canvas.getBoundingClientRect();
 return{x:clamp((e.clientX-r.left)/r.width,0,1),y:clamp((e.clientY-r.top)/r.height,0,1)};
}
function wireFreehand(canvas,after){
 if(!canvas)return;
 canvas.addEventListener('pointerdown',function(e){
  if(!S.drawMode||!S.img||S.editMode||S.addType)return;
  if(e.pointerType==='mouse'&&e.button!==0)return;
  e.preventDefault();
  try{canvas.setPointerCapture(e.pointerId)}catch(err){}
  /* One drawing only: a real new drawing erases the old one. Wait until
     the finger actually moves, so a plain tap keeps the old selection. */
  S.freehand={id:e.pointerId,pts:[canvasNormPoint(canvas,e)],t:Date.now(),cleared:false};
 });
 canvas.addEventListener('pointermove',function(e){
  var f=S.freehand;
  if(!f||e.pointerId!==f.id)return;
  e.preventDefault();
  var p=canvasNormPoint(canvas,e),last=f.pts[f.pts.length-1];
  if(!f.cleared&&Math.hypot(p.x-f.pts[0].x,p.y-f.pts[0].y)>0.01){
   f.cleared=true;
   S.sceneSel=null;S.sceneQuad=null;S.fitQuad=null;S.fitManual=false;S.fitDirty=true;
   if(S.scene&&S.scene.elements)S.scene.elements=S.scene.elements.filter(function(el){return !el.freehand});
  }
  if(Math.hypot(p.x-last.x,p.y-last.y)>0.003){f.pts.push(p);if(canvas.id==='measureCanvas')drawMeasure();else drawFreehandOn(canvas)}
 });
 function done(e,cancelled){
  var f=S.freehand;
  if(!f||e.pointerId!==f.id)return;
  S.freehand=null;
  if(cancelled){if(canvas.id==='measureCanvas')drawMeasure();else drawFreehandOn(canvas);return}
  var pts=f.pts;
  var span=0;
  if(pts.length>1){
   var xs=pts.map(function(p){return p.x}),ys=pts.map(function(p){return p.y});
   span=Math.max(Math.max.apply(null,xs)-Math.min.apply(null,xs),
                 Math.max.apply(null,ys)-Math.min.apply(null,ys));
  }
  if(span<0.02){
   /* a tap, not a drawing: keep tap-to-select behavior */
   drawMeasure();
   if(canvas.id==='measureCanvas')handleMeasureTap(editHitTest(e),e);
   return;
  }
  if(after)after();
  finishFreehand(pts);
 }
 canvas.addEventListener('pointerup',function(e){done(e,false)});
 canvas.addEventListener('pointercancel',function(e){done(e,true)});
}
function drawFreehandOn(canvas){
 if(canvas.id==='photoCanvas'&&S.img){
  var x=canvas.getContext('2d');
  x.drawImage(S.img,0,0,canvas.width,canvas.height);
 }
 var f=S.freehand;
 if(!f||f.pts.length<2)return;
 var c=canvas,x2=c.getContext('2d');
 x2.save();
 x2.strokeStyle='#ffb347';x2.lineWidth=Math.max(4,c.width/240);
 x2.lineCap='round';x2.lineJoin='round';
 x2.shadowColor='#ff8a00';x2.shadowBlur=12;
 x2.beginPath();
 f.pts.forEach(function(p,i){
  if(i===0)x2.moveTo(p.x*c.width,p.y*c.height);
  else x2.lineTo(p.x*c.width,p.y*c.height);
 });
 x2.stroke();x2.restore();
}
function declutterScanner(){
 var panel=$('panel2'),canvas=$('measureCanvas'),edit=$('editPanel');
 if(!panel||!canvas)return;
 /* selections underneath the scanner */
 var chips=$('sceneChips');
 if(chips&&canvas.nextSibling!==chips)canvas.parentNode.insertBefore(chips,canvas.nextSibling);
 /* advanced tools tucked behind ⚙️ */
 var adv=document.createElement('div');
 adv.id='advancedBox';adv.hidden=true;
 panel.querySelectorAll('.aitools:not(.editpanel)').forEach(function(n){adv.appendChild(n)});
 ['modeBtns','tapHint'].forEach(function(id){var n=$(id);if(n)adv.appendChild(n)});
 panel.querySelectorAll(':scope > .fields').forEach(function(n){adv.appendChild(n)});
 var undo=$('undoBtn');
 if(undo&&undo.parentNode)adv.appendChild(undo.parentNode);
 if(edit&&edit.nextSibling)panel.insertBefore(adv,edit.nextSibling);
 else panel.appendChild(adv);
 var confirm=$('editConfirmBtn');
 if(confirm&&confirm.parentNode)confirm.parentNode.classList.add('confirmrow');
 var gear=$('advBtn');
 if(gear)gear.addEventListener('click',function(){
  var open=adv.hidden;
  adv.hidden=!open;
  document.body.classList.toggle('adv-open',open);
  gear.setAttribute('aria-pressed',open?'true':'false');
  gear.classList.toggle('sel',open);
 });
 ['drawBtn','drawBtn1'].forEach(function(id){
  var b=$(id);
  if(b)b.addEventListener('click',function(){setDrawMode(!S.drawMode)});
 });
 wireFreehand(canvas,null);
 wireFreehand($('photoCanvas'),function(){goStep(2)});
 syncDrawUI();
}

var measureGesture=null;
$('measureCanvas').addEventListener('pointerdown',function(e){
 if(S.drawMode&&S.img&&!S.editMode&&!S.addType)return; /* freehand handler owns it */
 if(!S.img){$('tapHint').textContent='📷';return}
 /* Record only — nothing selects, deselects, or drops a tape point on
    touch-down, so starting a scroll can never lose the selection. */
 measureGesture={id:e.pointerId,x:e.clientX,y:e.clientY,t:Date.now(),
   hit:editHitTest(e),dragStarted:false,scrolled:false};
});
$('measureCanvas').addEventListener('pointermove',function(e){
 if(S.freehand)return;
 var g=measureGesture;
 if(!g||e.pointerId!==g.id)return;
 var dx=e.clientX-g.x,dy=e.clientY-g.y;
 var kind=classifyGesture(dx,dy,Date.now()-g.t);
 if(kind==='tap')return;
 if(g.hit&&g.hit.drag){
   /* Dragging a corner/box/add-box in explicit box-edit mode. */
   if(!g.dragStarted){g.dragStarted=true;startEditDrag(g.hit,e)}
   e.preventDefault();editPointerMove(e);
 }else{
   /* Scroll (or empty drag): browser scrolls the page (touch-action:
      pan-y); selection is left exactly as it was. */
   g.scrolled=true;
 }
});
function endMeasureGesture(e,cancelled){
 var g=measureGesture;measureGesture=null;
 if(!g||e.pointerId!==g.id)return;
 if(S.editDrag){editPointerUp(e);return}
 if(cancelled||g.scrolled)return; /* scroll/cancel: selection untouched */
 if(classifyGesture(e.clientX-g.x,e.clientY-g.y,Date.now()-g.t)!=='tap')return;
 handleMeasureTap(g.hit,e);
}
$('measureCanvas').addEventListener('pointerup',function(e){endMeasureGesture(e,false)});
$('measureCanvas').addEventListener('pointercancel',function(e){endMeasureGesture(e,true)});
function handleMeasureTap(hit,e){
 if(hit){
   if(hit.kind==='dim'){
     if(S.sceneSel!==hit.index)selectElement(hit.index,false);
     renderEditPanel();drawMeasure();
     activateParam(hit.param,true,$('paramHostEdit'));
     return;
   }
   if(hit.kind==='object'){
     /* Deliberate tap on a different object switches; tapping the
        already-selected object keeps it (multi mode: toggles, by design). */
     selectElement(hit.index,true);
     drawMeasure();
     return;
   }
   if(hit.kind==='corner'||hit.kind==='edge'){
     if(hit.kind==='corner')S.nudgeCorner=hit.corner;
     S.activeParam=hit.kind==='corner'?'corner':(hit.edge%2===0?'height':'width');
     renderParamControls(false);drawMeasure();
     return;
   }
   if(hit.kind==='add'){
     startEditDrag(hit,e);editPointerUp(e);return;
   }
 }
 /* Empty photo tap: keep the auto-selected area. Only tape points are
    placed, and only when not in box-edit mode. */
 if(S.editMode||S.addType)return;
 var r=e.target.getBoundingClientRect();
 var p={x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height};
 if(S.pts[S.mode].length>=2){S.pts[S.mode]=[];S.tapOrder=S.tapOrder.filter(function(m){return m!==S.mode})}
 if(S.mode==='width'||S.mode==='height'||S.mode==='diag'){S.autoBox=null;S.sceneQuad=null;S.fitManual=false}
 S.pts[S.mode].push(p);S.tapOrder.push(S.mode);
 if(S.pts[S.mode].length===2){
   var order=['cal','width','height'],i=order.indexOf(S.mode);
   if(i>-1&&i<2){var next=order[i+1];
     document.querySelectorAll('.modebtn').forEach(function(b){if(b.dataset.mode===next)b.click()});}
 }
 drawMeasure();buildModel();renderOverlay();
}
function syncEditTouchAction(){
 /* Scroll freely over the photo; only explicit box-edit/add mode
    captures touch on the canvas for dragging corners/boxes. */
 var c=$('measureCanvas');if(!c)return;
 c.classList.toggle('editing',!!(S.editMode||S.addType));
 c.classList.toggle('drawing',!!S.drawMode&&!S.editMode&&!S.addType);
}

function eraseSelection(){
 S.pts={cal:[],width:[],height:[],diag:[]};S.tapOrder=[];S.autoBox=null;S.ocrSel=[];
 S.sceneQuad=null;S.sceneSel=null;S.editType=null;S.sceneAssumption='';S.measureNote='';
 S.activeParam=null;S.dimHits=[];S.fitQuad=null;S.fitManual=false;S.fitDirty=true;S.freehand=null;
 if(S.scene&&S.scene.elements)S.scene.elements=S.scene.elements.filter(function(e){return !e.freehand});
 renderOcrChips();renderSceneChips();if(typeof renderEditPanel==='function')renderEditPanel();
 /* Repaint the Step 1 photo too, or the erased stroke stays visible there */
 var pc=$('photoCanvas');
 if(pc&&S.img)pc.getContext('2d').drawImage(S.img,0,0,pc.width,pc.height);
 drawMeasure();buildModel();renderOverlay();
 var m=$('editMsg');if(m)m.textContent='Erased. Draw or tap one object.';
 var sm=$('scanMsg');if(sm)sm.textContent='Erased.';
}
['eraseBtn1','eraseBtn2'].forEach(function(id){var b=$(id);if(b)b.addEventListener('click',eraseSelection)});
$('undoBtn').addEventListener('click',function(){
 var m=S.tapOrder.pop();if(m)S.pts[m].pop();S.fitManual=false;drawMeasure();buildModel();renderOverlay();
});
$('clearBtn').addEventListener('click',function(){
 S.pts={cal:[],width:[],height:[],diag:[]};S.tapOrder=[];S.autoBox=null;S.ocrSel=[];S.sceneQuad=null;S.sceneSel=null;S.editType=null;S.sceneAssumption='';S.measureNote='';S.activeParam=null;S.dimHits=[];S.fitQuad=null;S.fitManual=false;S.fitDirty=true;renderOcrChips();renderSceneChips();drawMeasure();buildModel();renderOverlay();
});
['calInches','manWFt','manWIn','manHFt','manHIn'].forEach(function(id){
 $(id).addEventListener('input',function(){if(id!=='calInches')S.fitManual=false;drawMeasure();buildModel();renderOverlay()});
});

/* ---------- parametric front-view SVG (thumbnails + photo overlay) ---------- */
function designSVG(kind,color,spacingIn,topRail,W,H,opts){
 W=W||600;H=H||300;
 var c=color,sw=Math.max(9,W/58),x0=W*0.04,x1=W*0.96,yT=H*0.10,yB=H*0.94; /* thick heavy-gauge bars */
 var realistic=!(opts&&opts.flat); /* realistic solid metal by default */
 var pal={ 'Matte Black':['#3a3f47','#15171c','#05070a'],Bronze:['#a97c4c','#6e4a28','#38220f'],
   White:['#ffffff','#e8e8e6','#b9bcbe'],Galvanized:['#d5dbe1','#9aa3ad','#626b75']};
 var fp=pal[(opts&&opts.finishName)||'']||['#4a5058',c,'#101216'];
 var gid='metalGrad'+Math.round(W)+'x'+Math.round(H);
 var s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="design preview">';
 if(realistic){
   s+='<defs><linearGradient id="'+gid+'" x1="0" y1="0" x2="0.35" y2="1">'+
     '<stop offset="0" stop-color="'+fp[0]+'"/><stop offset="0.38" stop-color="'+fp[1]+'"/>'+
     '<stop offset="0.55" stop-color="'+fp[0]+'"/><stop offset="1" stop-color="'+fp[2]+'"/></linearGradient>'+
     '<filter id="grainF"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/>'+
     '<feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.6 0.6 0.6 0 0"/></filter></defs>';
   c='url(#'+gid+')';
 }
 function line(a,b,cc,ww,dash){s+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+(cc||c)+'" stroke-width="'+(ww||sw)+'" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>'}
 function rect(x,y,w,h,fill){s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+(fill||c)+'"/>'}
 function circ(cx,cy,r,fill){s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+(fill||c)+'"/>'}
 var n=Math.max(3,Math.round((S.widthIn||120)/Math.max(spacingIn,2)));
 n=Math.min(n,60,Math.max(3,Math.floor((x1-x0)/(sw*2.7)))); /* thick bars stay readable */
 var xs=[];for(var i=0;i<=n;i++)xs.push(x0+(x1-x0)*i/n);
 function posts(){rect(x0-sw,yT-sw,sw*2.2,yB-yT+sw*2);rect(x1-sw*1.2,yT-sw,sw*2.2,yB-yT+sw*2);
   circ(x0,yT-sw*1.6,sw*1.5);circ(x1,yT-sw*1.6,sw*1.5)}
 function topBar(){
   if(topRail==='round')line([x0,yT],[x1,yT],c,sw*2.4);
   else if(topRail==='none'){}
   else line([x0,yT],[x1,yT],c,sw*1.7);
   line([x0,yB],[x1,yB],c,sw*1.4);
 }
 if(kind==='picket'||kind==='fence'){
   posts();topBar();
   xs.forEach(function(px){line([px,yT+(topRail==='none'?-H*0.04:0)],[px,yB]);
     if(topRail==='spear'||kind==='fence')s+='<path d="M'+(px-sw)+' '+(yT-H*0.02)+' L'+px+' '+(yT-H*0.11)+' L'+(px+sw)+' '+(yT-H*0.02)+' Z" fill="'+c+'"/>'});
 }else if(kind==='horizontal'){
   posts();var rows=5;
   for(var r=0;r<rows;r++){var y=yT+(yB-yT)*r/(rows-1);line([x0,y],[x1,y],c,sw*1.5)}
 }else if(kind==='cable'){
   posts();topBar();var cr=6;
   for(var r2=1;r2<cr;r2++){var y2=yT+(yB-yT)*r2/cr;line([x0,y2],[x1,y2],'#c8ccd2',Math.max(5,sw*0.72))}
   [0.25,0.5,0.75].forEach(function(f){var px=x0+(x1-x0)*f;line([px,yT],[px,yB],c,sw*1.2)});
 }else if(kind==='scroll'){
   posts();topBar();
   xs.forEach(function(px){line([px,yT],[px,yB])});
   var bays=Math.max(2,Math.round(n/4));
   for(var b=0;b<bays;b++){var cx=x0+(x1-x0)*(b+0.5)/bays,cy=(yT+yB)/2,rr=Math.min((x1-x0)/bays,(yB-yT))*0.30;
     s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+rr+'" fill="none" stroke="'+c+'" stroke-width="'+sw+'"/>';
     s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(rr*0.55)+'" fill="none" stroke="'+c+'" stroke-width="'+(sw*0.8)+'"/>'}
 }else if(kind==='gate'||kind==='drivegate'){
   var leaves=kind==='drivegate'?2:1;
   for(var L=0;L<leaves;L++){
     var gx0=x0+(x1-x0)*L/leaves,gx1=x0+(x1-x0)*(L+1)/leaves;
     s+='<rect x="'+gx0+'" y="'+yT+'" width="'+(gx1-gx0)+'" height="'+(yB-yT)+'" fill="none" stroke="'+c+'" stroke-width="'+(sw*1.8)+'"/>';
     var gn=Math.max(3,Math.round(n/leaves));
     for(var gi=1;gi<gn;gi++){var gpx=gx0+(gx1-gx0)*gi/gn;line([gpx,yT],[gpx,yB]);
       s+='<path d="M'+(gpx-sw)+' '+yT+' L'+gpx+' '+(yT-H*0.09)+' L'+(gpx+sw)+' '+yT+' Z" fill="'+c+'"/>'}
     line([gx0,yB],[gx1,yT],c,sw*0.9);
   }
   rect(x0-sw,yT-sw,sw*2.4,yB-yT+sw*2);rect(x1-sw*1.4,yT-sw,sw*2.4,yB-yT+sw*2);
   circ(x1-sw*3,(yT+yB)/2,sw*1.6,'#ffb347');
 }else if(kind==='window'){
   s+='<rect x="'+x0+'" y="'+yT+'" width="'+(x1-x0)+'" height="'+(yB-yT)+'" fill="#466b8a" stroke="'+c+'" stroke-width="'+(sw*2)+'"/>';
   xs.forEach(function(px){line([px,yT],[px,yB])});
   [0.33,0.66].forEach(function(f){var y=yT+(yB-yT)*f;line([x0,y],[x1,y])});
 }else if(kind==='door'){
   var dx0=W*0.28,dx1=W*0.72;
   s+='<rect x="'+dx0+'" y="'+(H*0.04)+'" width="'+(dx1-dx0)+'" height="'+(H*0.92)+'" fill="#3d5a73" stroke="'+c+'" stroke-width="'+(sw*2.2)+'"/>';
   var dn=Math.max(4,Math.round(n/2));
   for(var di=1;di<dn;di++){var dpx=dx0+(dx1-dx0)*di/dn;line([dpx,H*0.04],[dpx,H*0.96])}
   [0.3,0.55,0.8].forEach(function(f){line([dx0,H*f],[dx1,H*f])});
   s+='<circle cx="'+(dx1-W*0.045)+'" cy="'+(H*0.52)+'" r="'+(sw*1.7)+'" fill="#ffb347"/>';
 }else if(kind==='stair'){
   /* riseFrac/treadSlope compensate for the auto-fit quad angle so the
      rail lands on the photo's stair slope and treads stay level */
   var riseFrac=(opts&&typeof opts.riseFrac==='number')?opts.riseFrac:0.55;
   var treadSlope=(opts&&typeof opts.treadSlope==='number')?opts.treadSlope:0;
   var risePx=(yB-yT)*riseFrac,steps=7;
   for(var si=0;si<steps;si++){
     var sx=x0+(x1-x0)*si/steps,sx2=x0+(x1-x0)*(si+1)/steps,sy=yB-risePx*si/steps;
     line([sx,sy],[sx2,sy+treadSlope*(sx2-sx)],'#8a8f98',sw*1.6);
     line([sx2,sy+treadSlope*(sx2-sx)],[sx2,sy-risePx/steps+treadSlope*(sx2-sx)],'#8a8f98',sw*1.2);
   }
   var railBotY=yT+risePx;
   line([x0,railBotY],[x1,yT],c,sw*2.2);
   xs.forEach(function(px){var f=(px-x0)/(x1-x0);
     line([px,yB-risePx*f],[px,railBotY-(railBotY-yT)*f])});
   rect(x0-sw,railBotY-sw,sw*2.2,yB-railBotY+sw);
   rect(x1-sw*1.2,yT-sw,sw*2.2,(yB-risePx)-yT+sw);
 }else if(kind==='spiral'){
   /* center pole, treads spiraling up, helical handrail, balusters */
   var cxp=W/2,topY=H*0.08,botY=H*0.96,rad=W*0.40,stepsS=13;
   var railPts=[];
   for(var si2=0;si2<stepsS;si2++){
     var f2=si2/(stepsS-1),ang=-Math.PI*0.85+f2*Math.PI*1.9;
     var ty=botY-(botY-topY-H*0.16)*f2;
     var ex=cxp+Math.cos(ang)*rad,ey=ty+Math.sin(ang)*H*0.045;
     /* tread: wedge from pole to outer edge */
     s+='<path d="M'+cxp+' '+ty+' L'+ex+' '+(ey-H*0.028)+' L'+ex+' '+(ey+H*0.028)+' Z" fill="'+(si2%2?'#3a3f47':'#4a4038')+'" stroke="'+c+'" stroke-width="'+(sw*0.55)+'"/>';
     /* baluster at outer edge up to handrail */
     line([ex,ey],[ex,ey-H*0.17],c,sw*0.75);
     railPts.push([ex,ey-H*0.17]);
   }
   /* helical handrail through baluster tops */
   var dpath='M'+railPts.map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1)}).join(' L');
   s+='<path d="'+dpath+'" fill="none" stroke="'+c+'" stroke-width="'+(sw*1.7)+'" stroke-linecap="round" stroke-linejoin="round"/>';
   /* center pole + finial + base plate */
   rect(cxp-sw*1.1,topY-H*0.02,sw*2.2,botY-topY+H*0.02);
   circ(cxp,topY-H*0.045,sw*1.8);
   s+='<ellipse cx="'+cxp+'" cy="'+botY+'" rx="'+(rad*0.55)+'" ry="'+(H*0.035)+'" fill="none" stroke="'+c+'" stroke-width="'+sw+'"/>';
 }else if(kind==='straight-stairs'||kind==='porch'){
   var stepsP=kind==='porch'?4:8;
   var riseP=(yB-yT)*(kind==='porch'?0.42:0.72),runP=(x1-x0);
   /* stringer */
   line([x0,yB],[x1,yB-riseP],c,sw*2.6);
   for(var pi=0;pi<stepsP;pi++){
     var px0=x0+runP*pi/stepsP,px1=x0+runP*(pi+1)/stepsP;
     var py=yB-riseP*(pi+1)/stepsP;
     rect(px0,py,px1-px0,sw*1.5,'#8a6a4a'); /* wood tread */
     line([px1,py],[px1,yB-riseP*pi/stepsP],'#8a8f98',sw*0.9);
   }
   /* handrail + balusters following the slope */
   var railOff=H*0.30;
   line([x0,yB-railOff],[x1,yB-riseP-railOff],c,sw*2.1);
   xs.forEach(function(px){var f=(px-x0)/(x1-x0);
     line([px,yB-riseP*f],[px,yB-riseP*f-railOff],c,sw*0.8)});
   rect(x0-sw,yB-railOff-sw,sw*2.2,railOff+sw);
   circ(x0,yB-railOff-sw*1.6,sw*1.6);
   rect(x1-sw*1.2,yB-riseP-railOff-sw,sw*2.2,railOff+sw);
   circ(x1,yB-riseP-railOff-sw*1.6,sw*1.6);
   if(kind==='porch'){ /* landing rail across the top */
     line([x1,yB-riseP-railOff],[x1,yB-riseP],c,sw);
   }
 }else if(kind==='frame'){
   /* structural columns, beams, roof truss, cross bracing */
   var fx=[x0+W*0.06,W*0.38,W*0.62,x1-W*0.06],beamY=H*0.34;
   fx.forEach(function(px){rect(px-sw,beamY,sw*2,yB-beamY);rect(px-sw*2.4,yB-sw,sw*4.8,sw*1.4)});
   line([x0,beamY],[x1,beamY],c,sw*2.8);
   line([x0,yB-H*0.02],[x1,yB-H*0.02],'#8a8f98',sw);
   /* pitched truss */
   line([x0,beamY],[W/2,H*0.08],c,sw*2.2);
   line([W/2,H*0.08],[x1,beamY],c,sw*2.2);
   line([W/2,H*0.08],[W/2,beamY],c,sw*1.4);
   [0.25,0.75].forEach(function(f){var px=x0+(x1-x0)*f;
     line([px,beamY-(beamY-H*0.08)*(1-Math.abs(f-0.5)*2)],[px,beamY],c,sw)});
   /* cross bracing between columns */
   line([fx[0],yB],[fx[1],beamY],c,sw*0.9);line([fx[0],beamY],[fx[1],yB],c,sw*0.9);
   line([fx[2],yB],[fx[3],beamY],c,sw*0.9);line([fx[2],beamY],[fx[3],yB],c,sw*0.9);
 }else if(kind==='custom'){
   /* I-beam on a fabrication table, post, weld point */
   var tableY=H*0.72;
   rect(x0,tableY,x1-x0,sw*1.8,'#3a3f47');
   [x0+W*0.05,x1-W*0.05].forEach(function(px){rect(px-sw,tableY,sw*2,yB-tableY)});
   line([x0+W*0.05,yB-H*0.06],[x1-W*0.05,yB-H*0.06],'#8a8f98',sw);
   /* long I-beam */
   var by=H*0.52;
   rect(x0+W*0.04,by,x1-x0-W*0.08,sw*1.3);
   rect(x0+W*0.04,by+H*0.13,x1-x0-W*0.08,sw*1.3);
   rect(W/2-sw,by,sw*2,H*0.13);
   /* vertical post being welded on */
   rect(W*0.30-sw,H*0.16,sw*2,by-H*0.16);
   rect(W*0.30-sw*2.6,H*0.16,sw*5.2,sw*1.3);
   /* weld sparks */
   var wx=W*0.30,wy=by;
   circ(wx,wy,sw*1.5,'#ffb347');
   [[-1,-1],[1,-1],[-1.4,0.2],[1.4,0.2],[0,-1.5]].forEach(function(v){
     line([wx,wy],[wx+v[0]*W*0.045,wy+v[1]*H*0.07],'#ffb347',Math.max(2,sw*0.5))});
 }else if(kind==='garage'){
   /* sectional garage door: 4 panel rows, window row on top, handle, tracks */
   var gx0=W*0.05,gx1=W*0.95,gy0=H*0.07,gy1=H*0.96,rowsG=4;
   s+='<rect x="'+gx0+'" y="'+gy0+'" width="'+(gx1-gx0)+'" height="'+(gy1-gy0)+'" fill="'+c+'" fill-opacity="1" stroke="'+c+'" stroke-width="'+(sw*2.2)+'"/>';
   for(var gr=1;gr<rowsG;gr++){var gy=gy0+(gy1-gy0)*gr/rowsG;line([gx0,gy],[gx1,gy],c,sw*1.5)}
   var colsG=4;
   for(var gc=1;gc<colsG;gc++){var gxx=gx0+(gx1-gx0)*gc/colsG;line([gxx,gy0],[gxx,gy1],c,sw*0.8)}
   /* raised-panel rectangles + top windows */
   for(var pr=0;pr<rowsG;pr++)for(var pc=0;pc<colsG;pc++){
     var px0=gx0+(gx1-gx0)*pc/colsG,py0=gy0+(gy1-gy0)*pr/rowsG;
     var pw=(gx1-gx0)/colsG,ph=(gy1-gy0)/rowsG;
     if(pr===0)s+='<rect x="'+(px0+pw*0.14)+'" y="'+(py0+ph*0.18)+'" width="'+(pw*0.72)+'" height="'+(ph*0.6)+'" fill="#5f87a8" stroke="'+c+'" stroke-width="'+(sw*0.9)+'"/>';
     else s+='<rect x="'+(px0+pw*0.12)+'" y="'+(py0+ph*0.16)+'" width="'+(pw*0.76)+'" height="'+(ph*0.68)+'" fill="none" stroke="'+c+'" stroke-width="'+(sw*0.7)+'" stroke-opacity="1"/>';
   }
   /* center handle + lock */
   rect(W/2-W*0.055,H*0.52,W*0.11,sw*1.5,'#ffb347');
   circ(W/2,H*0.52+sw*2.6,sw*1.1,'#ffb347');
   /* side tracks + rollers */
   [gx0-sw*1.6,gx1+sw*0.4].forEach(function(tx){rect(tx,gy0,sw*1.2,gy1-gy0,'#8a8f98')});
   [0.18,0.45,0.72,0.95].forEach(function(f){circ(gx0-sw,gy0+(gy1-gy0)*f,sw*0.95,'#c8ccd2');circ(gx1+sw,gy0+(gy1-gy0)*f,sw*0.95,'#c8ccd2')});
 }

 /* intricate ornamental barwork: S/C curls, twists, collars,
    rosettes, baskets, finials — thick solid steel, photo-matched */
 (function ornamentalDetails(){
  var hi=fp[0],dark=fp[2];
  function curl(cx,cy,r,flip,ww){
   var dir=flip?-1:1;
   s+='<path d="M'+(cx-dir*r)+' '+cy+' a'+r+' '+r+' 0 1 '+(flip?0:1)+' '+(dir*r*1.55)+' '+(-r*0.72)+
      ' a'+(r*0.58)+' '+(r*0.58)+' 0 1 '+(flip?1:0)+' '+(-dir*r*0.72)+' '+(r*0.42)+
      '" fill="none" stroke="'+c+'" stroke-width="'+(ww||sw*0.95)+'" stroke-linecap="round"/>';
   circ(cx+dir*r*0.28,cy-r*0.18,Math.max(2.5,sw*0.34),hi);
  }
  function sScroll(cx,cy,r,ww){curl(cx-r*0.55,cy+r*0.45,r,false,ww);curl(cx+r*0.55,cy-r*0.45,r,true,ww)}
  function rosette(cx,cy,r){
   for(var pi=0;pi<8;pi++){var a=pi*Math.PI/4;
    s+='<ellipse cx="'+(cx+Math.cos(a)*r*0.62)+'" cy="'+(cy+Math.sin(a)*r*0.62)+'" rx="'+(r*0.42)+'" ry="'+(r*0.22)+
       '" transform="rotate('+(a*180/Math.PI)+' '+(cx+Math.cos(a)*r*0.62)+' '+(cy+Math.sin(a)*r*0.62)+')" fill="'+c+'" stroke="'+dark+'" stroke-width="'+Math.max(1.5,sw*0.16)+'"/>';
   }
   circ(cx,cy,r*0.42,c);circ(cx,cy,r*0.2,hi);
  }
  function collar(cx,cy,w2){
   rect(cx-(w2||sw*1.25),cy-sw*0.55,(w2||sw*1.25)*2,sw*1.1,hi);
   rect(cx-(w2||sw*1.25),cy-sw*0.16,(w2||sw*1.25)*2,sw*0.32,dark);
  }
  function basket(cx,cy,r){
   [1,0.72,0.44].forEach(function(f){
    s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+(r*f)+'" ry="'+(r*0.78*f)+'" fill="none" stroke="'+c+'" stroke-width="'+(sw*0.62)+'"/>';
   });
   [-0.7,-0.35,0,0.35,0.7].forEach(function(f){
    s+='<path d="M'+(cx+f*r)+' '+(cy-r*0.78)+' Q'+(cx+f*r*1.25)+' '+cy+' '+(cx+f*r)+' '+(cy+r*0.78)+
       '" fill="none" stroke="'+c+'" stroke-width="'+(sw*0.5)+'"/>';
   });
   collar(cx,cy-r*0.95,sw*1.05);collar(cx,cy+r*0.95,sw*1.05);
  }
  function twist(cx,y0,y1){
   var seg=Math.max(4,Math.round((y1-y0)/(sw*3.2))),d='';
   for(var ti=0;ti<=seg;ti++){
    var ty=y0+(y1-y0)*ti/seg,tx=cx+((ti%2)?sw*0.62:-sw*0.62);
    d+=(ti?' L':'M')+tx.toFixed(1)+' '+ty.toFixed(1);
   }
   s+='<path d="'+d+'" fill="none" stroke="'+hi+'" stroke-width="'+(sw*0.5)+'" stroke-linecap="round"/>';
   var d2='';
   for(var tj=0;tj<=seg;tj++){
    var ty2=y0+(y1-y0)*tj/seg,tx2=cx+((tj%2)?-sw*0.62:sw*0.62);
    d2+=(tj?' L':'M')+tx2.toFixed(1)+' '+ty2.toFixed(1);
   }
   s+='<path d="'+d2+'" fill="none" stroke="'+dark+'" stroke-width="'+(sw*0.42)+'" stroke-linecap="round"/>';
  }
  function finial(cx,cy,r){
   s+='<path d="M'+(cx-r)+' '+cy+' L'+cx+' '+(cy-r*2.1)+' L'+(cx+r)+' '+cy+' L'+cx+' '+(cy+r*0.55)+' Z" fill="'+c+'" stroke="'+dark+'" stroke-width="'+Math.max(1.5,sw*0.18)+'"/>';
   circ(cx,cy-r*0.55,r*0.34,hi);
  }
  var midY=(yT+yB)/2;
  if(['picket','fence','scroll','horizontal','cable'].indexOf(kind)>-1){
   collar(x0,yT+(yB-yT)*0.28,sw*1.5);collar(x0,yT+(yB-yT)*0.72,sw*1.5);
   collar(x1,yT+(yB-yT)*0.28,sw*1.5);collar(x1,yT+(yB-yT)*0.72,sw*1.5);
   finial(x0,yT-sw*2.1,sw*1.15);finial(x1,yT-sw*2.1,sw*1.15);
  }
  if(kind==='scroll'){
   var baysO=Math.max(2,Math.round(n/4));
   for(var bo=0;bo<baysO;bo++){
    var cxo=x0+(x1-x0)*(bo+0.5)/baysO,bwO=(x1-x0)/baysO;
    sScroll(cxo,midY,Math.min(bwO*0.2,(yB-yT)*0.17),sw*1.0);
    rosette(cxo,midY,Math.min(bwO*0.13,(yB-yT)*0.11));
    curl(cxo-bwO*0.34,yT+(yB-yT)*0.2,Math.min(bwO*0.13,(yB-yT)*0.1),false,sw*0.8);
    curl(cxo+bwO*0.34,yB-(yB-yT)*0.2,Math.min(bwO*0.13,(yB-yT)*0.1),true,sw*0.8);
   }
   xs.forEach(function(px,ix){if(ix%3===1)basket(px,midY,sw*1.65);else if(ix%3===2)twist(px,yT+sw,yB-sw)});
  }else if(kind==='picket'||kind==='fence'){
   xs.forEach(function(px,ix){
    if(ix%4===2)basket(px,midY,sw*1.5);
    else if(ix%2===1)twist(px,yT+sw*0.6,yB-sw*0.6);
    if(ix%4===0&&ix>0&&ix<xs.length-1)rosette(px,yT+(yB-yT)*0.24,sw*1.25);
   });
  }else if(kind==='gate'||kind==='drivegate'){
   var leavesO=kind==='drivegate'?2:1;
   for(var lo=0;lo<leavesO;lo++){
    var gxO=x0+(x1-x0)*(lo+0.5)/leavesO,gwO=(x1-x0)/leavesO;
    sScroll(gxO,midY,Math.min(gwO*0.18,(yB-yT)*0.16),sw*0.95);
    rosette(gxO,midY,Math.min(gwO*0.11,(yB-yT)*0.1));
    curl(gxO-gwO*0.32,yT+(yB-yT)*0.18,Math.min(gwO*0.12,(yB-yT)*0.09),false,sw*0.75);
    curl(gxO+gwO*0.32,yB-(yB-yT)*0.18,Math.min(gwO*0.12,(yB-yT)*0.09),true,sw*0.75);
   }
   finial(x0,yT-sw*1.9,sw*1.2);finial(x1,yT-sw*1.9,sw*1.2);
  }else if(kind==='window'||kind==='door'){
   var wx0=kind==='door'?W*0.28:x0,wx1=kind==='door'?W*0.72:x1;
   var wy0=kind==='door'?H*0.04:yT,wy1=kind==='door'?H*0.96:yB,wcx=(wx0+wx1)/2,wcy=(wy0+wy1)/2;
   sScroll(wcx,wcy,Math.min((wx1-wx0)*0.17,(wy1-wy0)*0.13),sw*0.9);
   rosette(wcx,wcy,Math.min((wx1-wx0)*0.1,(wy1-wy0)*0.08));
   curl(wx0+(wx1-wx0)*0.16,wy0+(wy1-wy0)*0.15,sw*1.7,false,sw*0.75);
   curl(wx1-(wx1-wx0)*0.16,wy0+(wy1-wy0)*0.15,sw*1.7,true,sw*0.75);
   curl(wx0+(wx1-wx0)*0.16,wy1-(wy1-wy0)*0.15,sw*1.7,true,sw*0.75);
   curl(wx1-(wx1-wx0)*0.16,wy1-(wy1-wy0)*0.15,sw*1.7,false,sw*0.75);
  }else if(kind==='horizontal'){
   [0.25,0.5,0.75].forEach(function(f){
    var px=x0+(x1-x0)*f;collar(px,midY,sw*1.15);rosette(px,midY,sw*1.35);
   });
  }else if(kind==='cable'){
   [0.25,0.5,0.75].forEach(function(f){collar(x0+(x1-x0)*f,midY,sw*1.1)});
  }else if(kind==='stair'||kind==='straight-stairs'||kind==='porch'||kind==='spiral'){
   rosette(x0,midY,sw*1.3);rosette(x1,midY,sw*1.3);
   collar(x0,midY+(yB-yT)*0.22,sw*1.35);collar(x1,midY+(yB-yT)*0.22,sw*1.35);
  }
 })();
 /* final-product hardware details in the photo overlay */
 (function svgDetails(){
  function hingeS(hx,hy){rect(hx-sw*1.4,hy-sw*0.8,sw*2.8,sw*1.6,'#c8ccd2');circ(hx,hy,sw*0.55,'#1b1f4b')}
  function lockS(lx,ly){
   rect(lx-sw*0.7,ly-H*0.09,sw*1.4,H*0.18,'#c9962e');
   line([lx,ly],[lx-W*0.07,ly],'#c9962e',sw*1.1);
   circ(lx,ly+H*0.055,sw*0.85,'#c9962e');
  }
  function baseS(bx,by){rect(bx-sw*2.2,by-sw*0.7,sw*4.4,sw*1.1,'#c8ccd2');
   circ(bx-sw*1.4,by,sw*0.42,'#1b1f4b');circ(bx+sw*1.4,by,sw*0.42,'#1b1f4b')}
  if(['picket','horizontal','scroll','cable','fence'].indexOf(kind)>-1){
   baseS(x0,yB);baseS(x1,yB);
   if(kind==='cable')for(var ci2=1;ci2<6;ci2++){
    var cy2=yT+(yB-yT)*ci2/6;
    rect(x0+sw*1.2,cy2-sw*0.55,sw*2.6,sw*1.1,'#c8ccd2');
    rect(x1-sw*3.8,cy2-sw*0.55,sw*2.6,sw*1.1,'#c8ccd2');
   }
   if(kind==='scroll'){
    var bays3=Math.max(2,Math.round(n/4));
    for(var bi3=0;bi3<bays3;bi3++){
     var cx3=x0+(x1-x0)*(bi3+0.5)/bays3,rr3=Math.min((x1-x0)/bays3,(yB-yT))*0.17;
     s+='<path d="M'+(cx3-rr3)+' '+((yT+yB)/2)+' a'+rr3+' '+rr3+' 0 1 1 '+rr3+' '+(-rr3)+'" fill="none" stroke="'+c+'" stroke-width="'+(sw*0.8)+'"/>';
     s+='<path d="M'+(cx3+rr3)+' '+((yT+yB)/2)+' a'+rr3+' '+rr3+' 0 1 0 '+(-rr3)+' '+rr3+'" fill="none" stroke="'+c+'" stroke-width="'+(sw*0.8)+'"/>';
    }
   }
  }
  if(kind==='gate'||kind==='drivegate'){
   baseS(x0,yB);baseS(x1,yB);
   hingeS(x0+sw*2,yT+H*0.16);hingeS(x0+sw*2,yB-H*0.16);
   if(kind==='drivegate'){
    hingeS(x1-sw*2,yT+H*0.16);hingeS(x1-sw*2,yB-H*0.16);
    line([W/2+sw*1.6,(yT+yB)/2],[W/2+sw*1.6,yB],'#c8ccd2',sw*0.9); /* drop rod */
    lockS(W/2-sw*2.4,(yT+yB)/2);
   }else lockS(x1-sw*3.2,(yT+yB)/2);
  }
  if(kind==='window'){
   hingeS(x0+sw*2,yT+H*0.16);hingeS(x0+sw*2,yB-H*0.16);
   lockS(x1-sw*3,(yT+yB)/2);
   for(var mx2=x0+sw*2;mx2<x1;mx2+=sw*2.4)line([mx2,yT],[mx2,yB],'#5a6473',Math.max(3,sw*0.45));
   for(var my2=yT+sw*2;my2<yB;my2+=sw*2.4)line([x0,my2],[x1,my2],'#5a6473',Math.max(3,sw*0.45));
  }
  if(kind==='door'){
   var dx02=W*0.28,dx12=W*0.72;
   hingeS(dx02+sw*2,H*0.16);hingeS(dx02+sw*2,H*0.5);hingeS(dx02+sw*2,H*0.84);
   lockS(dx12-W*0.055,H*0.52);
   rect(dx02+sw,H*0.80,dx12-dx02-sw*2,H*0.14,'#5a6473'); /* kick plate */
   for(var kx2=0;kx2<5;kx2++)circ(dx02+(dx12-dx02)*(0.12+kx2*0.19),H*0.91,sw*0.42,'#1b1f4b');
   for(var mx3=dx02+sw*2;mx3<dx12;mx3+=sw*2.6)line([mx3,H*0.06],[mx3,H*0.78],'#5a6473',Math.max(3,sw*0.45));
   for(var my3=H*0.1;my3<H*0.78;my3+=sw*2.6)line([dx02,my3],[dx12,my3],'#5a6473',Math.max(3,sw*0.45));
  }
  if(kind==='garage'){
   var gx02=W*0.05,gx12=W*0.95,gy02=H*0.07,gy12=H*0.96;
   for(var gr2=1;gr2<4;gr2++){
    var gy2=gy02+(gy12-gy02)*gr2/4;
    [0.25,0.5,0.75].forEach(function(f){hingeS(gx02+(gx12-gx02)*f,gy2)});
   }
   rect(gx02,gy12-sw*1.1,gx12-gx02,sw*1.5,'#22242a'); /* bottom seal */
   line([gx02+W*0.1,gy02-H*0.035],[gx12-W*0.1,gy02-H*0.035],'#c8ccd2',sw*1.6); /* spring bar */
  }
  if(kind==='frame'){
   [x0+W*0.06,x1-W*0.06].forEach(function(px2){baseS(px2,yB)});
  }
 })();
 s+='</svg>';return s;
}

/* ---------- step 3: catalog ---------- */
function cardThumb(d,finishCss,spacing,topRail){
 if(d.photo)return (d.photo2
   ?'<span class="designphotos"><img class="designphoto" src="'+d.photo+'" alt="Our actual work: '+d.name+' in our shop" loading="lazy"><img class="designphoto" src="'+d.photo2+'" alt="Our actual work: '+d.name+' installed with balcony railings" loading="lazy"></span>'
   :'<img class="designphoto" src="'+d.photo+'" alt="Our actual work: '+d.name+'" loading="lazy">')+
   (d.star?'<span class="starbadge">🌀 ★</span>':'<span class="starbadge">📷</span>');
 return designSVG(d.kind,finishCss,spacing,topRail,300,150);
}
function renderCatalog(){
 var g=$('designGrid');g.innerHTML='';
 DESIGNS.forEach(function(d){
   var b=document.createElement('button');b.type='button';
   b.className='designcard'+(S.design&&S.design.id===d.id?' sel':'')+(d.star?' starcard':'');
   b.setAttribute('aria-pressed',S.design&&S.design.id===d.id?'true':'false');
   b.setAttribute('aria-label',d.name);b.title=d.name;b.innerHTML=cardThumb(d,S.finish.css,S.spacing,S.topRail)+'<h3>'+d.name+'</h3><p>'+d.blurb+'</p>';
   b.addEventListener('click',function(){paramPulse(b);selectDesign(d);renderParamControls(false)});
   g.appendChild(b);
 });
 var sw=$('swatches');sw.innerHTML='';
 FINISHES.forEach(function(f){
   var b=document.createElement('button');b.type='button';b.className='swatch'+(S.finish.name===f.name?' sel':'');
   b.innerHTML='<span class="swatchdot" style="background:'+f.css+'"></span><span class="symlab">'+f.name+'</span>';
   b.title=f.name;b.setAttribute('aria-label','Finish: '+f.name);
   b.setAttribute('aria-pressed',S.finish.name===f.name?'true':'false');
   b.addEventListener('click',function(){paramPulse(b);S.finish=f;S.activeParam='finish';
     $('finishName').textContent=f.name;renderCatalog();renderDesignResult();buildModel();renderOverlay();renderQuote();renderParamControls(false)});
   sw.appendChild(b);
 });
}
function renderDesignResult(){
 var el=$('designResult');if(!el)return;
 var so=$('spiralOptions');if(so)so.hidden=!(S.design&&S.design.kind==='spiral');
 if(!S.design){
  el.innerHTML='<strong>Pick one design</strong><br>Width '+fmtIn(S.widthIn)+' × Height '+fmtIn(S.heightIn)+
   '<br>Price based on your scanned measurements — estimate after scan.';
  if(typeof renderDesignFeatures==='function')renderDesignFeatures();
  return;
 }
 el.innerHTML=iconImg(DESIGN_ICON[S.design.id],S.design.name,'iconimg-sm')+' <strong>'+S.design.name+'</strong><br>Width '+fmtIn(S.widthIn)+' × Height '+fmtIn(S.heightIn)+
  '<br>Price based on your scanned measurements — estimate after scan.';
 if(typeof renderDesignFeatures==='function')renderDesignFeatures();
}
['spiralDia','spiralHeight','spiralRot'].forEach(function(id){
 var el=$(id);if(!el)return;
 el.addEventListener('change',function(){
   S[id]=+el.value;
   if(S.design&&S.design.kind==='spiral'){S.widthIn=S.spiralDia;S.heightIn=S.spiralHeight;S.fitManual=false;S.fitDirty=true}
   renderDesignResult();buildModel();renderOverlay();renderQuote();
 });
});
$('spacing').addEventListener('change',function(e){S.spacing=+e.target.value;renderCatalog();renderDesignResult();buildModel();renderOverlay();renderQuote()});
$('topRail').addEventListener('change',function(e){S.topRail=e.target.value;renderCatalog();renderDesignResult();buildModel();renderOverlay();renderQuote()});

/* ---------- step 4b: auto-fit overlay on photo ----------
   The design is warped onto a 4-corner quad derived from the auto-detected
   opening and/or the measured width/height line endpoints, using a true
   perspective homography (CSS matrix3d). Corner pins readjust live. */
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function photoAspect(){
 if(S.img&&S.img.naturalHeight)return S.img.naturalWidth/S.img.naturalHeight;
 var w=$('overlayWrap');if(w&&w.clientHeight)return w.clientWidth/w.clientHeight;
 return 4/3;
}
function quadCentroid(q){
 var x=0,y=0;q.forEach(function(p){x+=p.x;y+=p.y});
 return{x:x/q.length,y:y/q.length};
}
function edgeLenPx(a,b){ /* length in wrap-height units */
 var asp=photoAspect(),dx=(b.x-a.x)*asp,dy=b.y-a.y;
 return Math.sqrt(dx*dx+dy*dy);
}
function quadAspect(q){
 var w=(edgeLenPx(q[0],q[1])+edgeLenPx(q[3],q[2]))/2;
 var h=(edgeLenPx(q[0],q[3])+edgeLenPx(q[1],q[2]))/2;
 return h>0?w/h:1;
}
function adjustQuadAspect(q){
 /* scale vertical extent so average width:height matches measured inches */
 var target=Math.max(S.widthIn,1)/Math.max(S.heightIn,1);
 var cur=quadAspect(q);if(!cur||!isFinite(cur))return q;
 var f=clamp(cur/target,0.35,2.8);
 if(Math.abs(f-1)<0.02)return q;
 var c=quadCentroid(q);
 return q.map(function(p){return{x:p.x,y:clamp(c.y+(p.y-c.y)*f,-0.15,1.15)}});
}
function stairAngleDeg(){
 if(S.pts.diag.length===2&&S.img){
   var a=S.pts.diag[0],b=S.pts.diag[1],asp=photoAspect();
   var dx=Math.abs((b.x-a.x)*asp),dy=Math.abs(b.y-a.y);
   if(dx>0.001)return clamp(Math.atan2(dy,dx)*180/Math.PI,5,60);
 }
 return clamp(Math.atan2(Math.max(S.heightIn,1),Math.max(S.widthIn,1))*180/Math.PI,5,60);
}
function topEdgeAngleDeg(q){
 var asp=photoAspect(),dx=(q[1].x-q[0].x)*asp,dy=q[1].y-q[0].y;
 return Math.atan2(-dy,Math.max(dx,0.0001))*180/Math.PI;
}
function placementAngleDeg(){
 if(S.design&&(S.design.kind==='stair'||S.design.kind==='straight-stairs'||S.design.kind==='porch'))return stairAngleDeg();
 return S.fitQuad?Math.abs(topEdgeAngleDeg(S.fitQuad)):0;
}
function defaultQuad(){
 var asp=photoAspect(),qw=0.72;
 var qh=qw*asp*Math.max(S.heightIn,1)/Math.max(S.widthIn,1);
 if(qh>0.78){qh=0.78;qw=qh/asp*Math.max(S.widthIn,1)/Math.max(S.heightIn,1)}
 qw=clamp(qw,0.18,0.92);qh=clamp(qh,0.12,0.86);
 var cx=0.5,cy=0.54;
 return[{x:cx-qw/2,y:cy-qh/2},{x:cx+qw/2,y:cy-qh/2},
        {x:cx+qw/2,y:cy+qh/2},{x:cx-qw/2,y:cy+qh/2}];
}
function quadFromSegments(){
 var asp=photoAspect(),w=S.pts.width,h=S.pts.height;
 function ordered(pts,vertical){
   var a=pts[0],b=pts[1];
   if(vertical)return a.y<b.y?{top:a,bottom:b}:{top:b,bottom:a};
   return a.x<b.x?{left:a,right:b}:{left:b,right:a};
 }
 if(w.length===2&&h.length===2){
   var W=ordered(w,false),H=ordered(h,true);
   var cx=(W.left.x+W.right.x+H.top.x+H.bottom.x)/4;
   var cy=(W.left.y+W.right.y+H.top.y+H.bottom.y)/4;
   var ux=(W.right.x-W.left.x)/2,uy=(W.right.y-W.left.y)/2;
   var vx=(H.bottom.x-H.top.x)/2,vy=(H.bottom.y-H.top.y)/2; /* top -> bottom */
   if(S.design&&S.design.kind==='stair'&&S.pts.diag.length===2){
     /* shear: top/bottom edges parallel to the stair slope (diagonal line),
        sides stay vertical; total height still spans the measured height */
     var ang=stairAngleDeg()*Math.PI/180;
     var runDisp=Math.abs((W.right.x-W.left.x)*asp);
     var slopeRise=runDisp*Math.tan(ang);
     var totalH=Math.abs(H.bottom.y-H.top.y);
     var sideH=Math.max(totalH*0.25,totalH-slopeRise);
     var sx=(W.right.x-W.left.x)/2,sy=-slopeRise/2;
     return adjustQuadAspect([
       {x:cx-sx,y:cy-sy-sideH/2},{x:cx+sx,y:cy+sy-sideH/2},
       {x:cx+sx,y:cy+sy+sideH/2},{x:cx-sx,y:cy-sy+sideH/2}]);
   }
   return adjustQuadAspect([
     {x:cx-ux-vx,y:cy-uy-vy},{x:cx+ux-vx,y:cy+uy-vy},
     {x:cx+ux+vx,y:cy+uy+vy},{x:cx-ux+vx,y:cy-uy+vy}]);
 }
 if(w.length===2){
   var W2=ordered(w,false);
   var cx2=(W2.left.x+W2.right.x)/2,cy2=(W2.left.y+W2.right.y)/2;
   var ux2=(W2.right.x-W2.left.x)/2,uy2=(W2.right.y-W2.left.y)/2;
   var wDisp=edgeLenPx(W2.left,W2.right);
   var hDisp=wDisp*Math.max(S.heightIn,1)/Math.max(S.widthIn,1);
   /* perpendicular in display space, pointing down */
   var dxd=(W2.right.x-W2.left.x)*asp,dyd=W2.right.y-W2.left.y;
   var dl=Math.sqrt(dxd*dxd+dyd*dyd)||1;
   var px=-dyd/dl,py=dxd/dl;if(py<0){px=-px;py=-py}
   var vx2=(px*hDisp/2)/asp,vy2=py*hDisp/2;
   return[{x:cx2-ux2-vx2,y:cy2-uy2-vy2},{x:cx2+ux2-vx2,y:cy2+uy2-vy2},
          {x:cx2+ux2+vx2,y:cy2+uy2+vy2},{x:cx2-ux2+vx2,y:cy2-uy2+vy2}];
 }
 if(h.length===2){
   var H2=ordered(h,true);
   var cx3=(H2.top.x+H2.bottom.x)/2,cy3=(H2.top.y+H2.bottom.y)/2;
   var vx3=(H2.bottom.x-H2.top.x)/2,vy3=(H2.bottom.y-H2.top.y)/2;
   var hDisp2=edgeLenPx(H2.top,H2.bottom);
   var wDisp2=hDisp2*Math.max(S.widthIn,1)/Math.max(S.heightIn,1);
   var dxd2=(H2.bottom.x-H2.top.x)*asp,dyd2=H2.bottom.y-H2.top.y;
   var dl2=Math.sqrt(dxd2*dxd2+dyd2*dyd2)||1;
   var px2=dyd2/dl2,py2=-dxd2/dl2;if(px2<0){px2=-px2;py2=-py2}
   var ux3=(px2*wDisp2/2)/asp,uy3=py2*wDisp2/2;
   return[{x:cx3-ux3-vx3,y:cy3-uy3-vy3},{x:cx3+ux3-vx3,y:cy3+uy3-vy3},
          {x:cx3+ux3+vx3,y:cy3+uy3+vy3},{x:cx3-ux3+vx3,y:cy3-uy3+vy3}];
 }
 return null;
}
function deriveFitQuad(){
 if(S.sceneQuad){
   return{quad:S.sceneQuad.map(function(p){return{x:p.x,y:p.y}}),
     source:S.fitSource||'scene analysis'};
 }
 if(S.autoBox){
   var b=S.autoBox;
   return{quad:adjustQuadAspect([
     {x:b.x0,y:b.y0},{x:b.x1,y:b.y0},{x:b.x1,y:b.y1},{x:b.x0,y:b.y1}]),
     source:'auto-detected opening'};
 }
 var q=quadFromSegments();
 if(q)return{quad:q,source:'your width and height lines'};
 return{quad:defaultQuad(),source:'your measurements (scan + measure for an exact fit)'};
}
function fitMessage(t){setSymbolMsg($('fitMsg'),t)}
function autoFitDesign(force){
 if(S.fitManual&&!force)return false;
 var d=deriveFitQuad();
 S.fitQuad=d.quad;S.fitSource=d.source;S.fitManual=false;S.fitDirty=false;
 S.ovScalePrev=100;var sz=$('ovSize');if(sz)sz.value=100;
 fitMessage('Auto-fitted to '+d.source+': '+fmtIn(S.widthIn)+' wide × '+fmtIn(S.heightIn)+
   ' high'+(S.design&&S.design.kind==='stair'?(', stair angle about '+Math.round(stairAngleDeg())+'°'):'')+
   '. Drag the corner dots if it needs adjusting.');
 return true;
}
function ensureFitQuad(){
 if(!S.fitQuad||S.fitDirty)autoFitDesign(false);
 if(!S.fitQuad){S.fitQuad=defaultQuad();S.fitSource='your measurements'}
}
/* homography:start — pure math, unit-tested by extracting this block */
function solveHomography(srcW,srcH,dst){
 /* H maps (0,0),(srcW,0),(srcW,srcH),(0,srcH) to dst[0..3] {x,y} */
 var src=[[0,0],[srcW,0],[srcW,srcH],[0,srcH]];
 var A=[],b=[];
 for(var i=0;i<4;i++){
   var x=src[i][0],y=src[i][1],u=dst[i].x,v=dst[i].y;
   A.push([x,y,1,0,0,0,-u*x,-u*y]);b.push(u);
   A.push([0,0,0,x,y,1,-v*x,-v*y]);b.push(v);
 }
 var n=8;
 for(var col=0;col<n;col++){
   var piv=col;
   for(var r=col+1;r<n;r++)if(Math.abs(A[r][col])>Math.abs(A[piv][col]))piv=r;
   if(Math.abs(A[piv][col])<1e-12)return null;
   var tA=A[col];A[col]=A[piv];A[piv]=tA;
   var tb=b[col];b[col]=b[piv];b[piv]=tb;
   for(var r2=0;r2<n;r2++){
     if(r2===col)continue;
     var f=A[r2][col]/A[col][col];
     for(var c2=col;c2<n;c2++)A[r2][c2]-=f*A[col][c2];
     b[r2]-=f*b[col];
   }
 }
 var h=[];for(var k=0;k<n;k++)h[k]=b[k]/A[k][k];
 return[h[0],h[1],h[2],h[3],h[4],h[5],h[6],h[7],1];
}
function applyHomography(h,x,y){
 var w=h[6]*x+h[7]*y+h[8];
 return{x:(h[0]*x+h[1]*y+h[2])/w,y:(h[3]*x+h[4]*y+h[5])/w};
}
/* homography:end */
function samplePhotoLighting(){
 /* on-device: sample brightness / color temperature / light direction
    around the placement so the design matches the photo's light */
 if(!S.img||!S.fitQuad)return{bright:1,warm:0,dx:6,dy:10};
 var key=S.imgURL+'|'+S.fitQuad.map(function(p){return p.x.toFixed(2)+','+p.y.toFixed(2)}).join(';');
 if(S.lightCache&&S.lightCache.key===key)return S.lightCache.val;
 var W=96,H=Math.max(32,Math.round(96*S.img.naturalHeight/S.img.naturalWidth));
 var c=document.createElement('canvas');c.width=W;c.height=H;
 var x=c.getContext('2d');x.drawImage(S.img,0,0,W,H);
 var val={bright:1,warm:0,dx:6,dy:10};
 try{
   var px=x.getImageData(0,0,W,H).data;
   var xs=S.fitQuad.map(function(p){return p.x}),ys=S.fitQuad.map(function(p){return p.y});
   var x0=Math.max(0,Math.floor((Math.min.apply(null,xs)-0.08)*W)),x1=Math.min(W,Math.ceil((Math.max.apply(null,xs)+0.08)*W));
   var y0=Math.max(0,Math.floor((Math.min.apply(null,ys)-0.08)*H)),y1=Math.min(H,Math.ceil((Math.max.apply(null,ys)+0.08)*H));
   var r=0,g=0,b=0,n=0,left=0,ln=0,right=0,rn=0,top=0,tn=0,bot=0,bn=0,midX=(x0+x1)/2,midY=(y0+y1)/2;
   for(var yy=y0;yy<y1;yy++)for(var xx=x0;xx<x1;xx++){
     var p=(yy*W+xx)*4,rr=px[p],gg=px[p+1],bb=px[p+2],lum=0.299*rr+0.587*gg+0.114*bb;
     r+=rr;g+=gg;b+=bb;n++;
     if(xx<midX){left+=lum;ln++}else{right+=lum;rn++}
     if(yy<midY){top+=lum;tn++}else{bot+=lum;bn++}
   }
   if(n){
     var lumAvg=(0.299*r+0.587*g+0.114*b)/n;
     val.bright=clamp(0.72+lumAvg/255*0.62,0.72,1.28);
     val.warm=clamp(((r-b)/n)/90,-0.5,0.5);
     val.dx=clamp(((left/Math.max(1,ln))-(right/Math.max(1,rn)))/6,-14,14);
     val.dy=clamp(8+((top/Math.max(1,tn))-(bot/Math.max(1,bn)))/10,2,20);
   }
 }catch(e){/* keep defaults */}
 S.lightCache={key:key,val:val};
 return val;
}
function overlaySVGString(W){
 W=W||900;
 var H=Math.max(60,Math.round(W*Math.max(S.heightIn,1)/Math.max(S.widthIn,1)));
 var opts={realistic:true,finishName:S.finish.name};
 if(S.design&&S.design.kind==='stair'&&S.fitQuad){
   var desired=stairAngleDeg()*Math.PI/180;
   var quadAng=topEdgeAngleDeg(S.fitQuad)*Math.PI/180;
   opts=opts||{};
   opts.riseFrac=clamp((Math.tan(desired)-Math.tan(quadAng))*S.widthIn/Math.max(S.heightIn,1),0,0.78);
   opts.treadSlope=Math.tan(quadAng);
 }
 if(!S.design)return{svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'"><rect x="6" y="6" width="'+(W-12)+'" height="'+(H-12)+'" fill="rgba(255,255,255,.72)" stroke="#1b1f4b" stroke-width="5" stroke-dasharray="18 12"/><text x="'+(W/2)+'" y="'+(H/2)+'" text-anchor="middle" font-family="Montserrat,Arial" font-size="'+Math.max(28,W/18)+'" font-weight="800" fill="#1b1f4b">Pick one design</text></svg>',w:W,h:H};
 return{svg:designSVG(S.design.kind,S.finish.css,S.spacing,S.topRail,W,H,opts),w:W,h:H};
}
function renderOverlay(){
 var base=$('overlayBase'),ov=$('overlay');
 if(S.imgURL)base.src=S.imgURL;
 else base.src='images/angi-work-21.jpg';
 ensureFitQuad();
 var made=overlaySVGString(900);
 ov.innerHTML='<div class="overlayInner">'+made.svg+'</div>';
 applyOverlay();
}
function applyOverlay(){
 var ov=$('overlay'),wrap=$('overlayWrap');
 if(!ov||!wrap)return;
 ensureFitQuad();
 var wrapW=wrap.clientWidth||900,wrapH=wrap.clientHeight||Math.round(wrapW/photoAspect());
 var srcW=900,srcH=Math.max(60,Math.round(srcW*Math.max(S.heightIn,1)/Math.max(S.widthIn,1)));
 ov.style.width=srcW+'px';ov.style.height=srcH+'px';
 ov.style.left='0px';ov.style.top='0px';
 ov.style.opacity='1';
 var quadPx=S.fitQuad.map(function(p){return{x:p.x*wrapW,y:p.y*wrapH}});
 var h=solveHomography(srcW,srcH,quadPx);
 if(h){
   ov.style.transform='matrix3d('+
     h[0]+','+h[3]+',0,'+h[6]+','+
     h[1]+','+h[4]+',0,'+h[7]+','+
     '0,0,1,0,'+
     h[2]+','+h[5]+',0,'+h[8]+')';
 }
 var inner=ov.querySelector('.overlayInner');
 if(inner){
   inner.style.transform='perspective(900px) rotateX('+$('ovTilt').value+'deg) rotateY('+$('ovTurn').value+'deg)';
   { var li=samplePhotoLighting();
     inner.style.filter='brightness('+li.bright.toFixed(2)+') contrast(1.04) saturate('+(1+li.warm*0.25).toFixed(2)+') sepia('+Math.max(0,li.warm*0.35).toFixed(2)+')';
     ov.style.filter='drop-shadow('+li.dx.toFixed(0)+'px '+li.dy.toFixed(0)+'px 14px rgba(0,0,0,0.45)) drop-shadow(0 3px 4px rgba(0,0,0,0.55))';
   }
 }
 positionFitChrome(wrapW,wrapH);
}
function positionFitChrome(wrapW,wrapH){
 var q=S.fitQuad;if(!q)return;
 var poly=$('fitGuidePoly');
 if(poly)poly.setAttribute('points',q.map(function(p){
   return (p.x*100).toFixed(2)+','+(p.y*100).toFixed(2)}).join(' '));
 document.querySelectorAll('.fitpin').forEach(function(pin){
   var p=q[+pin.dataset.corner];if(!p)return;
   pin.style.left=(p.x*100)+'%';pin.style.top=(p.y*100)+'%';
   pin.classList.toggle('sel',+pin.dataset.corner===(S.nudgeCorner||0));
   pin.textContent=String(+pin.dataset.corner+1);
 });
 function mid(a,b){return{x:(a.x+b.x)/2,y:(a.y+b.y)/2}}
 var top=mid(q[0],q[1]),side=mid(q[1],q[2]);
 var lw=$('fitLabelW'),lh=$('fitLabelH'),la=$('fitLabelA');
 if(lw){lw.textContent='↔️ '+fmtIn(S.widthIn);lw.style.left=(top.x*100)+'%';lw.style.top=(top.y*100)+'%'}
 if(lh){lh.textContent='↕️ '+fmtIn(S.heightIn);lh.style.left=(side.x*100)+'%';lh.style.top=(side.y*100)+'%';
   var asp=photoAspect();
   var ang=Math.atan2((q[2].y-q[1].y),(q[2].x-q[1].x)*asp)*180/Math.PI;
   lh.style.transform='translate(10px,-50%) rotate('+clamp(ang-90,-60,60)+'deg)'}
 if(la){
   var angDeg=placementAngleDeg();
   la.textContent='📐 '+Math.round(angDeg)+'°';
   la.style.left=(q[3].x*100)+'%';la.style.top=(q[3].y*100)+'%';
 }
}
function scaleQuad(factor){
 if(!S.fitQuad||!isFinite(factor)||factor<=0)return;
 var c=quadCentroid(S.fitQuad);
 S.fitQuad=S.fitQuad.map(function(p){
   return{x:clamp(c.x+(p.x-c.x)*factor,-0.15,1.15),
          y:clamp(c.y+(p.y-c.y)*factor,-0.15,1.15)}});
}
$('ovSize').addEventListener('input',function(e){
 var v=+e.target.value,prev=S.ovScalePrev||100;
 if(prev>0&&v!==prev){scaleQuad(v/prev);S.fitManual=true;
   fitMessage('✏️ 🎯');}
 S.ovScalePrev=v;applyOverlay();
});
['ovTilt','ovTurn'].forEach(function(id){$(id).addEventListener('input',applyOverlay)});
$('autoFitBtn').addEventListener('click',function(){
 S.fitManual=false;
 $('ovTilt').value=0;$('ovTurn').value=0;
 autoFitDesign(true);renderOverlay();
});
$('resetFitBtn').addEventListener('click',function(){
 S.fitManual=false;S.fitQuad=null;
 $('ovSize').value=100;S.ovScalePrev=100;
 $('ovTilt').value=0;$('ovTurn').value=0;
 autoFitDesign(true);renderOverlay();
});
/* drag whole design = move all four corners */
(function(){
 var ov=$('overlay'),drag=null;
 ov.addEventListener('pointerdown',function(e){
   var wrap=$('overlayWrap').getBoundingClientRect();
   drag={x:e.clientX,y:e.clientY,wrap:wrap,
         quad:S.fitQuad?S.fitQuad.map(function(p){return{x:p.x,y:p.y}}):null};
   ov.setPointerCapture(e.pointerId);e.preventDefault();
 });
 ov.addEventListener('pointermove',function(e){
   if(!drag||!drag.quad)return;
   var dx=(e.clientX-drag.x)/drag.wrap.width,dy=(e.clientY-drag.y)/drag.wrap.height;
   S.fitQuad=drag.quad.map(function(p){
     return{x:clamp(p.x+dx,-0.15,1.15),y:clamp(p.y+dy,-0.15,1.15)}});
   S.fitManual=true;applyOverlay();
 });
 ['pointerup','pointercancel'].forEach(function(ev){ov.addEventListener(ev,function(){drag=null})});
})();
/* draggable corner pins = readjust afterwards, re-warp live */
document.querySelectorAll('.fitpin').forEach(function(pin){
 var drag=null;
 pin.addEventListener('pointerdown',function(e){
   S.nudgeCorner=+pin.dataset.corner;S.activeParam='corner';
   document.querySelectorAll('.fitpin').forEach(function(pp){
     pp.classList.toggle('sel',+pp.dataset.corner===S.nudgeCorner)});
   paramPulse(pin);renderParamControls(false);
   drag={wrap:$('overlayWrap').getBoundingClientRect()};
   pin.setPointerCapture(e.pointerId);e.preventDefault();e.stopPropagation();
 });
 pin.addEventListener('pointermove',function(e){
   if(!drag||!S.fitQuad)return;
   var i=+pin.dataset.corner;
   S.fitQuad[i]={x:clamp((e.clientX-drag.wrap.left)/drag.wrap.width,-0.05,1.05),
                 y:clamp((e.clientY-drag.wrap.top)/drag.wrap.height,-0.05,1.05)};
   S.fitManual=true;applyOverlay();
 });
 ['pointerup','pointercancel'].forEach(function(ev){pin.addEventListener(ev,function(){
   if(drag)fitMessage('📍 🎯');
   drag=null;
 })});
 pin.addEventListener('keydown',function(e){
   if(!S.fitQuad)return;
   var step=e.shiftKey?0.02:0.005,i=+pin.dataset.corner,p=S.fitQuad[i],used=true;
   if(e.key==='ArrowLeft')p.x-=step;else if(e.key==='ArrowRight')p.x+=step;
   else if(e.key==='ArrowUp')p.y-=step;else if(e.key==='ArrowDown')p.y+=step;
   else used=false;
   if(used){e.preventDefault();p.x=clamp(p.x,-0.05,1.05);p.y=clamp(p.y,-0.05,1.05);
     S.fitManual=true;applyOverlay()}
 });
});
window.addEventListener('resize',function(){applyOverlay()});
$('overlayBase').addEventListener('load',function(){applyOverlay()});


/* ---------- quote / sheet / print ---------- */
function renderQuote(){
 var el=$('quoteSummary');if(!el)return;
 el.innerHTML='<strong>Estimate / Invoice</strong><br>'+summaryText().replace(/\n/g,'<br>')+
  '<br><br>What happens next: send this estimate with the form below (your email app opens with everything filled in), '+
  'or call (240) 690-5523. We confirm final measurements at a site visit before fabrication, then fabricate in our shop and install. '+
  'Prices shown are demo, non-binding estimates for guidance — your final quote is provided after the site visit.';
 var dw=$('dimW'),dh=$('dimH'),dd=$('dimDesign');
 if(dw){dw.textContent='↔️ '+fmtIn(S.widthIn);dh.textContent='↕️ '+fmtIn(S.heightIn);dd.textContent='🎨';dd.setAttribute('aria-label',(S.design?S.design.name:'Pick one design')+', '+S.finish.name);
   var dArea=$('dimArea');if(dArea)dArea.textContent='▢ '+(S.widthIn*S.heightIn/144).toFixed(1)+' ft²';
   var da=$('dimA');if(da)da.textContent='📐 '+Math.round(placementAngleDeg())+'°'}
 if(typeof renderParamControls==='function'&&!document.activeElement.classList.contains('paraminput'))
   renderParamControls(true);
}
$('quoteForm').addEventListener('submit',function(e){
 e.preventDefault();
 if(!S.design){fitMessage('Pick one design first.');goStep(3);return}
 var fd=new FormData(e.target),lines=[];
 fd.forEach(function(v,k){if(v)lines.push(k+': '+v)});
 var body='Charlie Ornamental LLC — Design Studio quote request\n\n'+summaryText()+'\n\n'+lines.join('\n')+
  '\n\nI have a design sheet / photo from the Design Studio to attach.';
 location.href='mailto:charles.ornamental@yahoo.com?subject='+encodeURIComponent('Design Studio Quote — '+(S.design?S.design.name:'Pick one design'))+'&body='+encodeURIComponent(body);
});
$('printBtn').addEventListener('click',function(){window.print()});
/* Draw an image into a destination quad with true perspective:
   subdivide the source into a grid; each cell is two triangles, each
   triangle affine-mapped from the homography. What you see on the photo
   (auto-fitted quad) is exactly what the design sheet shows. */
function drawWarpedImage(x,im,srcW,srcH,quad,alpha){
 var h=solveHomography(srcW,srcH,quad);if(!h)return false;
 var cols=28,rows=Math.max(10,Math.round(28*srcH/srcW));
 function pt(u,v){return applyHomography(h,u*srcW,v*srcH)}
 function tri(s0,s1,s2,d0,d1,d2){
   var denom=(s1.x-s0.x)*(s2.y-s0.y)-(s2.x-s0.x)*(s1.y-s0.y);
   if(Math.abs(denom)<1e-9)return;
   var a=((d1.x-d0.x)*(s2.y-s0.y)-(d2.x-d0.x)*(s1.y-s0.y))/denom;
   var b=((d1.y-d0.y)*(s2.y-s0.y)-(d2.y-d0.y)*(s1.y-s0.y))/denom;
   var c=((s1.x-s0.x)*(d2.x-d0.x)-(s2.x-s0.x)*(d1.x-d0.x))/denom;
   var d=((s1.x-s0.x)*(d2.y-d0.y)-(s2.x-s0.x)*(d1.y-d0.y))/denom;
   var e=d0.x-a*s0.x-c*s0.y,f=d0.y-b*s0.x-d*s0.y;
   x.save();
   x.beginPath();x.moveTo(d0.x,d0.y);x.lineTo(d1.x,d1.y);x.lineTo(d2.x,d2.y);x.closePath();x.clip();
   x.transform(a,b,c,d,e,f);
   x.drawImage(im,0,0,srcW,srcH);
   x.restore();
 }
 x.save();x.globalAlpha=alpha;
 for(var r=0;r<rows;r++)for(var col=0;col<cols;col++){
   var u0=col/cols,u1=(col+1)/cols,v0=r/rows,v1=(r+1)/rows;
   var s00={x:u0*srcW,y:v0*srcH},s10={x:u1*srcW,y:v0*srcH},
       s01={x:u0*srcW,y:v1*srcH},s11={x:u1*srcW,y:v1*srcH};
   var d00=pt(u0,v0),d10=pt(u1,v0),d01=pt(u0,v1),d11=pt(u1,v1);
   tri(s00,s10,s01,d00,d10,d01);
   tri(s10,s11,s01,d10,d11,d01);
 }
 x.restore();
 return true;
}
function sheetLabel(x,text,cx,cy,color){
 x.save();x.font='bold 30px Arial';x.textAlign='center';
 var tw=x.measureText(text).width+28;
 x.fillStyle='rgba(0,0,0,.82)';
 x.beginPath();
 if(x.roundRect)x.roundRect(cx-tw/2,cy-24,tw,48,24);else x.rect(cx-tw/2,cy-24,tw,48);
 x.fill();
 x.strokeStyle=color;x.lineWidth=2;x.stroke();
 x.fillStyle=color;x.fillText(text,cx,cy+11);
 x.restore();
}
$('downloadSheet').addEventListener('click',function(){
 if(!S.design){fitMessage('Pick one design first.');goStep(3);return}
 ensureFitQuad();
 var W=1200,H=1500,c=document.createElement('canvas');c.width=W;c.height=H;
 var x=c.getContext('2d');
 x.fillStyle='#101216';x.fillRect(0,0,W,H);
 x.fillStyle='#fff';x.font='bold 44px Arial';x.textAlign='left';
 x.fillText('Charlie Ornamental LLC — Design Sheet',50,70);
 x.font='28px Arial';x.fillStyle='#ffb347';
 x.fillText((S.design?S.design.name:'Pick one design')+' · '+S.finish.name+' · auto-fitted to your photo',50,115);
 /* photo area: contain-fit (whole photo, no crop) so quad coordinates match */
 var box={x:50,y:150,w:1100,h:820},rect=box;
 if(S.img){
   var sc=Math.min(box.w/S.img.naturalWidth,box.h/S.img.naturalHeight);
   var dw=S.img.naturalWidth*sc,dh=S.img.naturalHeight*sc;
   rect={x:box.x+(box.w-dw)/2,y:box.y+(box.h-dh)/2,w:dw,h:dh};
   x.fillStyle='#000';x.fillRect(box.x,box.y,box.w,box.h);
   x.drawImage(S.img,rect.x,rect.y,rect.w,rect.h);
 }else{
   x.fillStyle='#23262e';x.fillRect(box.x,box.y,box.w,box.h);
 }
 var quad=S.fitQuad.map(function(p){
   return{x:rect.x+p.x*rect.w,y:rect.y+p.y*rect.h}});
 function finish(){
   /* quad outline + dimension/angle labels, same as on-screen */
   x.save();
   x.strokeStyle='rgba(126,226,160,.95)';x.lineWidth=4;x.setLineDash([14,10]);
   x.beginPath();x.moveTo(quad[0].x,quad[0].y);
   for(var i=1;i<4;i++)x.lineTo(quad[i].x,quad[i].y);
   x.closePath();x.stroke();x.setLineDash([]);
   x.fillStyle='#ffb347';
   quad.forEach(function(p){x.beginPath();x.arc(p.x,p.y,11,0,7);x.fill()});
   x.restore();
   selectedIndices().forEach(function(si,k){
     var sel=S.scene.elements[si];if(!sel)return;
     var scol=SCENE_COLORS[sel.type]||'#7ee2a0';
     x.save();x.strokeStyle=scol;x.lineWidth=5;
     x.beginPath();
     sel.quad.forEach(function(p,j){
       var px=rect.x+p.x*rect.w,py=rect.y+p.y*rect.h;
       if(j===0)x.moveTo(px,py);else x.lineTo(px,py);
     });
     x.closePath();x.stroke();
     x.font='bold 26px Arial';x.textAlign='left';
     var slab=sel.label+' '+fmtIn(elW(sel))+'x'+fmtIn(elH(sel));
     var slx=Math.max(box.x+6,rect.x+sel.quad[0].x*rect.w);
     var sly=Math.max(box.y+36,rect.y+sel.quad[0].y*rect.h-12);
     var stw=x.measureText(slab).width+20;
     x.fillStyle='rgba(0,0,0,.85)';x.fillRect(slx,sly-30,stw,38);
     x.fillStyle=scol;x.fillText(slab,slx+10,sly-3);
     x.restore();
   });
   var sceneToggle=$('sceneSheetLabels');
   if(sceneToggle&&sceneToggle.checked&&S.scene&&S.scene.elements){
     S.scene.elements.forEach(function(el){
       var col=SCENE_COLORS[el.type]||'#fff';
       x.save();x.strokeStyle=col;x.lineWidth=3;x.setLineDash([10,8]);
       x.beginPath();
       el.quad.forEach(function(p,j){
         var px=rect.x+p.x*rect.w,py=rect.y+p.y*rect.h;
         if(j===0)x.moveTo(px,py);else x.lineTo(px,py);
       });
       x.closePath();x.stroke();x.setLineDash([]);
       x.font='bold 24px Arial';x.textAlign='left';
       var lab=el.label+' '+fmtIn(elW(el))+'×'+fmtIn(elH(el))+(el.added?' (added by you)':((el.userW>0||el.userH>0||el.userSteps>0)?' (edited by you)':''));
       var lx=Math.max(box.x+6,rect.x+el.quad[0].x*rect.w);
       var ly=Math.max(box.y+34,rect.y+el.quad[0].y*rect.h-10);
       var tw2=x.measureText(lab).width+20;
       x.fillStyle='rgba(0,0,0,.82)';x.fillRect(lx,ly-28,tw2,36);
       x.fillStyle=col;x.fillText(lab,lx+10,ly-2);
       x.restore();
     });
   }
   sheetLabel(x,fmtIn(S.widthIn),(quad[0].x+quad[1].x)/2,
     Math.max(box.y+30,(quad[0].y+quad[1].y)/2-34),'#7ee2a0');
   sheetLabel(x,fmtIn(S.heightIn),
     Math.min(box.x+box.w-90,(quad[1].x+quad[2].x)/2+78),
     (quad[1].y+quad[2].y)/2,'#7ee2a0');
   sheetLabel(x,'📐 '+
     Math.round(placementAngleDeg())+'°',
     quad[3].x,Math.min(box.y+box.h-30,quad[3].y+44),'#ffb347');
   x.fillStyle='#fff';x.font='30px Arial';x.textAlign='left';
   var lines=summaryText().split('\n'),y=1030;
   if(lines.length>7){x.font='24px Arial'}
   lines.forEach(function(l){x.fillText(l,50,y);y+=(lines.length>7?34:44)});
   x.fillStyle='#b9bec9';x.font='26px Arial';
   x.fillText('Design auto-fitted to measured area at photo angle. Estimate — site visit confirms final measurements.',50,y+16);
   x.fillText('Call (240) 690-5523 · charles.ornamental@yahoo.com',50,y+60);
   x.fillText('10712 Hollaway Dr, Upper Marlboro, MD 20772',50,y+100);
   var a=document.createElement('a');a.download='charlie-ornamental-design-sheet.png';
   a.href=c.toDataURL('image/png');a.click();
 }
 var made=overlaySVGString(1200);
 var im=new Image();
 im.onload=function(){
   { var li2=samplePhotoLighting();
     x.save();
     x.shadowColor='rgba(0,0,0,0.5)';x.shadowBlur=26;
     x.shadowOffsetX=li2.dx*1.6;x.shadowOffsetY=li2.dy*1.6;
     x.fillStyle='rgba(0,0,0,0.35)';
     x.beginPath();x.moveTo(quad[0].x,quad[0].y);
     for(var qi=1;qi<4;qi++)x.lineTo(quad[qi].x,quad[qi].y);
     x.closePath();x.fill();x.restore();
     try{x.filter='brightness('+li2.bright.toFixed(2)+') contrast(1.04) saturate('+(1+li2.warm*0.25).toFixed(2)+')'}catch(e){}
   }
   drawWarpedImage(x,im,made.w,made.h,quad,1);
   try{x.filter='none'}catch(e){}
   finish();
 };
 im.onerror=finish;
 im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(made.svg);
});

/* ---------- step 4a: parametric 3D model (Three.js) ---------- */
var GL={ready:false,renderer:null,scene:null,camera:null,group:null,
 theta:0.55,phi:1.12,dist:22,auto:false,raf:0};
function initGL(){
 if(GL.ready||typeof THREE==='undefined')return;
 var canvas=$('gl');
 GL.renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true,alpha:true});
 GL.renderer.shadowMap.enabled=true;
 GL.renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 if(THREE.ACESFilmicToneMapping!==undefined)GL.renderer.toneMapping=THREE.ACESFilmicToneMapping;
 GL.renderer.toneMappingExposure=1.12;
 if(THREE.sRGBEncoding!==undefined)GL.renderer.outputEncoding=THREE.sRGBEncoding;
 GL.scene=new THREE.Scene();
 GL.camera=new THREE.PerspectiveCamera(45,1,0.1,300);
 GL.scene.add(new THREE.HemisphereLight(0xcfe4ff,0x3a332a,0.75));
 GL.scene.add(new THREE.AmbientLight(0xffffff,0.32));
 var sun=new THREE.DirectionalLight(0xfff2dd,1.15);sun.position.set(9,15,10);
 sun.castShadow=true;
 sun.shadow.mapSize.width=1024;sun.shadow.mapSize.height=1024;
 sun.shadow.camera.left=-16;sun.shadow.camera.right=16;
 sun.shadow.camera.top=16;sun.shadow.camera.bottom=-16;
 sun.shadow.bias=-0.0004;
 GL.scene.add(sun);GL.sun=sun;
 var fill=new THREE.DirectionalLight(0xbfd4ff,0.38);fill.position.set(-10,6,-8);GL.scene.add(fill);
 var rim=new THREE.DirectionalLight(0xffffff,0.3);rim.position.set(-4,8,-12);GL.scene.add(rim);
 var ground=new THREE.Mesh(new THREE.PlaneGeometry(80,40),
   new THREE.MeshStandardMaterial({color:0x2c3128,roughness:1}));
 ground.rotation.x=-Math.PI/2;ground.position.y=-0.02;ground.receiveShadow=true;GL.scene.add(ground);
 GL.group=new THREE.Group();GL.scene.add(GL.group);
 GL.ready=true;
 function resize(){
   var w=canvas.clientWidth||800,h=canvas.clientHeight||480;
   GL.renderer.setSize(w,h,false);GL.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
   GL.camera.aspect=w/h;GL.camera.updateProjectionMatrix();
 }
 window.addEventListener('resize',resize);resize();
 /* orbit: drag rotate, wheel/pinch zoom */
 var drag=null,pinch=0;
 canvas.addEventListener('pointerdown',function(e){
   drag={x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);
 });
 canvas.addEventListener('pointermove',function(e){
   if(e.pointerType==='touch'&&e.isPrimary===false)return;
   if(!drag)return;
   GL.theta-=(e.clientX-drag.x)*0.008;
   GL.phi=Math.max(0.25,Math.min(1.5,GL.phi-(e.clientY-drag.y)*0.006));
   drag={x:e.clientX,y:e.clientY};
 });
 ['pointerup','pointercancel'].forEach(function(ev){canvas.addEventListener(ev,function(){drag=null})});
 canvas.addEventListener('wheel',function(e){
   e.preventDefault();GL.dist=Math.max(7,Math.min(60,GL.dist+e.deltaY*0.03));
 },{passive:false});
 canvas.addEventListener('touchmove',function(e){
   if(e.touches.length===2){
     var d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
     if(pinch)GL.dist=Math.max(7,Math.min(60,GL.dist-(d-pinch)*0.05));
     pinch=d;e.preventDefault();
   }
 },{passive:false});
 canvas.addEventListener('touchend',function(){pinch=0});
 (function loop(){
   GL.raf=requestAnimationFrame(loop);
   var p4=$('panel4');if(document.hidden||(p4&&!p4.classList.contains('active')))return;
   if(GL.auto&&!reduced)GL.theta+=0.008;
   var cx=GL.dist*Math.sin(GL.phi)*Math.sin(GL.theta),
       cy=GL.dist*Math.cos(GL.phi)+2.2,
       cz=GL.dist*Math.sin(GL.phi)*Math.cos(GL.theta);
   GL.camera.position.set(cx,cy,cz);
   GL.camera.lookAt(0,Math.max(1.2,S.heightIn/24),0);
   GL.renderer.render(GL.scene,GL.camera);
 })();
}
$('autoRotate').addEventListener('change',function(e){GL.auto=e.target.checked});
S.realistic=true; /* solid realistic demo, no see-through */
$('resetView').addEventListener('click',function(){
 GL.theta=0.55;GL.phi=1.12;GL.dist=Math.max(14,S.widthIn/12*1.7);
});
/* Full final-product features shown in 3D + photo overlay. */
var DESIGN_FEATURES={
 picket:'Pickets · top + bottom rails · posts · caps · base plates · bolts',
 horizontal:'Horizontal bars · posts · caps · base plates · bolts',
 scroll:'Scroll circles · pickets · rails · posts · caps · base plates',
 cable:'Cables · tensioners · top rail · posts · caps · base plates',
 fence:'Pickets · spear tops · rails · posts · caps · base plates',
 gate:'Frame · pickets · spear tops · diagonal brace · hinges · latch · handle · posts · caps',
 drivegate:'Double leaves · frames · pickets · braces · hinges · drop rod · latch · posts · caps',
 window:'Frame · bars · cross rails · hinges · latch · mounting plates · bolts',
 door:'Frame · bars · cross rails · mesh · kick plate · hinges · handle · lock · latch',
 stair:'Handrail · balusters · newel posts · caps · treads · risers · stringer',
 spiral:'Center pole · treads · helical handrail · balusters · finial · base plate',
 'straight-stairs':'Stringers · treads · risers · nosing · handrails · balusters · newel posts · caps',
 porch:'Stringers · treads · risers · handrail · balusters · newel posts · caps',
 frame:'Columns · beams · trusses · purlins · cross bracing · gussets · base plates · bolts',
 custom:'I-beam · post · base plate · welds · clamps · fabrication table',
 garage:'Panels · windows · hinges · rollers · tracks · handle · lock · seal · spring bar'
};
function renderDesignFeatures(){
 var el=$('designFeatures');if(!el)return;
 if(!S.design){el.innerHTML='<strong>Pick one design</strong> — full 3D features show here.';return}
 el.innerHTML='<strong>'+S.design.name+'</strong> · '+fmtIn(S.widthIn)+' × '+fmtIn(S.heightIn)+
  ' · '+S.finish.name+' · '+S.spacing+' in spacing · '+S.topRail+' top rail<br>'+
  (DESIGN_FEATURES[S.design.kind]||'');
}

function buildModel(){
 renderQuote();renderDesignFeatures();
 if(!S.design){
  if(GL.ready&&GL.group){while(GL.group.children.length){var ch0=GL.group.children.pop();if(ch0.geometry)ch0.geometry.dispose();GL.group.remove(ch0)}}
  return;
 }
 if(!GL.ready||typeof THREE==='undefined')return;
 while(GL.group.children.length){
   var ch=GL.group.children.pop();
   if(ch.geometry)ch.geometry.dispose();
   GL.group.remove(ch);
 }
 var W=Math.max(2,S.widthIn/12),H=Math.max(1,S.heightIn/12);
 var kind=S.design.kind;
 if(kind==='door'){W=Math.min(W,4);H=Math.max(H,6.5)}
 if(kind==='window'){H=Math.max(H,2)}
 if(kind==='garage'){W=Math.max(W,8);H=Math.max(H,7)}
 var finishProps={'Matte Black':{metalness:0.55,roughness:0.58},Bronze:{metalness:0.85,roughness:0.34},
   White:{metalness:0.25,roughness:0.42},Galvanized:{metalness:0.9,roughness:0.38}}[S.finish.name]||{metalness:0.65,roughness:0.42};
 var mat=new THREE.MeshStandardMaterial({color:new THREE.Color(S.finish.hex),
   metalness:finishProps.metalness,roughness:finishProps.roughness,envMapIntensity:0.9});
 var steel=new THREE.MeshStandardMaterial({color:0xc8ccd2,metalness:0.85,roughness:0.3});
 var brass=new THREE.MeshStandardMaterial({color:0xc9962e,metalness:0.8,roughness:0.35});
 var g=GL.group,x0=-W/2,x1=W/2;
 function box(w,h,d,x,y,z,m,rz){
   var mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m||mat);
   mesh.position.set(x,y,z||0);if(rz)mesh.rotation.z=rz;g.add(mesh);return mesh;
 }
 function cyl(r,h,x,y,z,m,rz,rx){
   var mesh=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,14),m||mat);
   mesh.position.set(x,y,z||0);if(rz)mesh.rotation.z=rz;if(rx)mesh.rotation.x=rx;g.add(mesh);return mesh;
 }
 function post(x,h){box(0.36,h,0.36,x,h/2,0);var s=new THREE.Mesh(new THREE.SphereGeometry(0.26,18,14),mat);s.position.set(x,h+0.2,0);g.add(s)}
 var n=Math.max(3,Math.min(46,Math.round(S.widthIn/Math.max(S.spacing,2)))); /* thick bars, readable spacing */
 var i,px;
 if(kind==='picket'||kind==='fence'||kind==='scroll'){
   post(x0,H);post(x1,H);
   if(S.topRail!=='none')box(W,0.24,0.24,0,H-0.1,0);
   box(W,0.22,0.22,0,0.24,0);
   for(i=0;i<=n;i++){px=x0+W*i/n;
     var ph=S.topRail==='none'?H+0.25:H-0.1;
     box(0.17,ph,0.17,px,ph/2+0.05,0);
     if(S.topRail==='spear'||kind==='fence'){
       var cone=new THREE.Mesh(new THREE.ConeGeometry(0.18,0.5,4),mat);
       cone.position.set(px,ph+0.28,0);g.add(cone);
     }
   }
   if(kind==='scroll'){
     var bays=Math.max(2,Math.round(n/4));
     for(i=0;i<bays;i++){
       var cx=x0+W*(i+0.5)/bays,rr=Math.min(W/bays,H)*0.3;
       [rr,rr*0.55].forEach(function(r){
         var t=new THREE.Mesh(new THREE.TorusGeometry(r,0.085,12,44),mat);
         t.position.set(cx,H/2,0);g.add(t);
       });
     }
   }
 }else if(kind==='horizontal'){
   post(x0,H);post(x1,H);
   for(i=0;i<5;i++){var y=0.25+(H-0.4)*i/4;box(W,0.24,0.24,0,y,0)}
 }else if(kind==='cable'){
   post(x0,H);post(x1,H);box(W,0.26,0.26,0,H-0.06,0);
   for(i=1;i<6;i++){cyl(0.05,W,0,H*i/6,0,steel,Math.PI/2)}
   [0.25,0.5,0.75].forEach(function(f){box(0.19,H,0.19,x0+W*f,H/2,0)});
 }else if(kind==='gate'||kind==='drivegate'){
   var leaves=kind==='drivegate'?2:1;
   post(x0,H+0.2);post(x1,H+0.2);
   for(var L=0;L<leaves;L++){
     var gx0=x0+W*L/leaves,gx1=x0+W*(L+1)/leaves,gw=gx1-gx0,gcx=(gx0+gx1)/2;
     box(gw,0.26,0.24,gcx,H-0.12,0);box(gw,0.26,0.24,gcx,0.27,0);
     box(0.25,H,0.24,gx0+0.12,H/2,0);box(0.25,H,0.24,gx1-0.12,H/2,0);
     var gn=Math.max(3,Math.round(n/leaves));
     for(i=1;i<gn;i++){px=gx0+gw*i/gn;box(0.17,H-0.2,0.17,px,H/2,0);
       var cn=new THREE.Mesh(new THREE.ConeGeometry(0.18,0.48,4),mat);cn.position.set(px,H+0.2,0);g.add(cn)}
     var diagLen=Math.sqrt(gw*gw+(H-0.4)*(H-0.4));
     box(diagLen,0.17,0.17,gcx,H/2,-0.12,mat,Math.atan2(H-0.4,gw)*(L%2?-1:1));
     box(0.3,0.18,0.2,L===0?gx0+0.12:gx1-0.12,H-0.55,0.1,steel);
     box(0.3,0.18,0.2,L===0?gx0+0.12:gx1-0.12,0.6,0.1,steel);
   }
   var knob=new THREE.Mesh(new THREE.SphereGeometry(0.14,16,12),brass);
   knob.position.set(x1-0.45,H/2,0.22);g.add(knob);
 }else if(kind==='window'){
   var glass=new THREE.Mesh(new THREE.PlaneGeometry(W,H),
     new THREE.MeshStandardMaterial({color:0x466b8a,metalness:0.35,roughness:0.16,side:THREE.DoubleSide}));
   glass.position.set(0,H/2,-0.08);g.add(glass);
   box(W,0.3,0.28,0,H,0);box(W,0.3,0.28,0,0.12,0);
   box(0.3,H,0.28,x0,H/2,0);box(0.3,H,0.28,x1,H/2,0);
   for(i=1;i<n;i++){px=x0+W*i/n;box(0.17,H,0.17,px,H/2,0)}
   [0.33,0.66].forEach(function(f){box(W,0.19,0.19,0,H*f,0)});
 }else if(kind==='door'){
   var dglass=new THREE.Mesh(new THREE.PlaneGeometry(W,H),
     new THREE.MeshStandardMaterial({color:0x3d5a73,metalness:0.35,roughness:0.16,side:THREE.DoubleSide}));
   dglass.position.set(0,H/2,-0.1);g.add(dglass);
   box(W,0.34,0.3,0,H,0);box(W,0.34,0.3,0,0.14,0);
   box(0.34,H,0.3,x0,H/2,0);box(0.34,H,0.3,x1,H/2,0);
   var dn=Math.max(4,Math.round(n/2));
   for(i=1;i<dn;i++){px=x0+W*i/dn;box(0.17,H,0.17,px,H/2,0)}
   [0.3,0.55,0.8].forEach(function(f){box(W,0.2,0.2,0,H*f,0)});
   var handle=new THREE.Mesh(new THREE.SphereGeometry(0.15,16,12),brass);
   handle.position.set(x1-0.4,H*0.5,0.24);g.add(handle);
   cyl(0.045,0.5,x1-0.4,H*0.5,0.14,brass,0,Math.PI/2);
 }else if(kind==='stair'){
   /* slope matches the photo: diagonal line if tapped, else height/width */
   var riseTotal=clamp(Math.tan(stairAngleDeg()*Math.PI/180)*W,H*0.25,H*0.8);
   var railBase=Math.max(0.6,H-riseTotal);
   var steps=8,rise=riseTotal/steps,run=W/steps,conc=new THREE.MeshStandardMaterial({color:0x8a8f98,roughness:0.9});
   for(i=0;i<steps;i++){
     box(run,rise*(i+1),2.6,x0+run*(i+0.5),rise*(i+1)/2,-1.1,conc);
   }
   var railLen=Math.sqrt(W*W+riseTotal*riseTotal);
   var rail=cyl(0.16,railLen,0,railBase+riseTotal/2,0.35,mat,Math.PI/2-Math.atan2(riseTotal,W));
   for(i=0;i<=n;i++){px=x0+W*i/n;var f=i/n;
     var baseY=riseTotal*f,topY=railBase+riseTotal*f;
     box(0.17,Math.max(0.3,topY-baseY),0.17,px,(baseY+topY)/2,0.35);
   }
   post(x0,railBase+0.06);var p2=box(0.22,riseTotal+railBase,0.22,x1,(riseTotal+railBase)/2,0.35);
 }else if(kind==='spiral'){
   /* recreated from our shop photo: center pole, spiraling treads,
      helical handrail tube, balusters. Diameter/height/turn are options. */
   var diaFt=S.spiralDia/12,rad=diaFt/2,heightFt=S.spiralHeight/12;
   var rotRad=S.spiralRot*Math.PI/180;
   var woodS=new THREE.MeshStandardMaterial({color:0x8a6a4a,roughness:0.8});
   var treadMat=new THREE.MeshStandardMaterial({color:0x2b2e35,metalness:0.6,roughness:0.55});
   /* center pole + finial + base plate */
   cyl(0.27,heightFt+3.2,0,(heightFt+3.2)/2,0);
   var fin=new THREE.Mesh(new THREE.SphereGeometry(0.26,18,14),mat);
   fin.position.set(0,heightFt+3.35,0);g.add(fin);
   cyl(rad*0.55,0.12,0,0.06,0);
   var stepsS=Math.max(8,Math.round(S.spiralHeight/7.5));
   var railPts=[];
   for(i=0;i<stepsS;i++){
     var f=i/(stepsS-1),ang=-Math.PI/2+f*rotRad;
     var ty=0.55+(heightFt-0.55)*f;
     var treadLen=rad-0.1;
     var tread=new THREE.Mesh(new THREE.BoxGeometry(treadLen,0.14,Math.max(0.8,2*Math.PI*rad/Math.max(stepsS,1)*0.92)),i%2?treadMat:woodS);
     tread.position.set(Math.cos(ang)*(0.1+treadLen/2),ty,Math.sin(ang)*(0.1+treadLen/2));
     tread.rotation.y=-ang;g.add(tread);
     /* diamond-plate lip at outer edge */
     var lip=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.2,tread.geometry.parameters.depth),mat);
     lip.position.set(Math.cos(ang)*(rad-0.05),ty+0.03,Math.sin(ang)*(rad-0.05));
     lip.rotation.y=-ang;g.add(lip);
     /* baluster at outer edge */
     var bx=Math.cos(ang)*(rad-0.12),bz=Math.sin(ang)*(rad-0.12);
     cyl(0.085,3,bx,ty+1.5,bz);
     railPts.push(new THREE.Vector3(bx,ty+3,bz));
   }
   /* helical handrail: smooth tube through baluster tops */
   var curve=new THREE.CatmullRomCurve3(railPts);
   var railTube=new THREE.Mesh(new THREE.TubeGeometry(curve,Math.max(40,stepsS*6),0.15,14,false),mat);
   g.add(railTube);
   /* newel at bottom of the run */
   var a0=-Math.PI/2;
   post(Math.cos(a0)*(rad-0.12),3.4);
   g.children[g.children.length-2].position.z=Math.sin(a0)*(rad-0.12);
   g.children[g.children.length-1].position.z=Math.sin(a0)*(rad-0.12);
   W=diaFt;H=heightFt+3.2;
 }else if(kind==='straight-stairs'||kind==='porch'){
   var stepsP=kind==='porch'?4:10;
   var riseP=kind==='porch'?Math.min(H,2.6):Math.max(3,H*0.72);
   var runP=W,woodP=new THREE.MeshStandardMaterial({color:0x9a764f,roughness:0.8});
   var concP=new THREE.MeshStandardMaterial({color:0x8a8f98,roughness:0.95});
   for(i=0;i<stepsP;i++){
     var sx=x0+runP*(i+0.5)/stepsP,sy=riseP*(i+1)/stepsP;
     box(runP/stepsP+0.12,0.16,3.2,sx,sy,0,woodP);            /* wood tread */
     box(runP/stepsP,Math.max(0.2,sy-0.1),2.9,sx,(sy-0.1)/2,-0.1,concP); /* body */
   }
   /* steel stringers both sides */
   var strLen=Math.sqrt(runP*runP+riseP*riseP),strAng=Math.atan2(riseP,runP);
   [-1.55,1.55].forEach(function(z){
     box(strLen,0.5,0.14,0,riseP/2-0.25,z,mat,strAng);
     /* sloped handrail + balusters */
     cyl(0.15,strLen,0,riseP/2+2.9,z,mat,Math.PI/2-strAng);
     for(var bi=0;bi<=n;bi++){var bf=bi/n,bx2=x0+runP*bf;
       box(0.17,2.9,0.17,bx2,riseP*bf+1.45,z);}
   });
   post(x0,3.1);g.children[g.children.length-2].position.z=1.55;g.children[g.children.length-1].position.z=1.55;
   box(0.24,riseP+3,0.24,x1,(riseP+3)/2,1.55);
   var ball=new THREE.Mesh(new THREE.SphereGeometry(0.18,16,12),mat);
   ball.position.set(x1,riseP+3.15,1.55);g.add(ball);
   H=riseP+3;
 }else if(kind==='frame'){
   var depthF=Math.max(6,W*0.55),beamY=H*0.72;
   var rust=new THREE.MeshStandardMaterial({color:0x6e4a33,metalness:0.55,roughness:0.6});
   [[x0,-depthF/2],[x1,-depthF/2],[x0,depthF/2],[x1,depthF/2]].forEach(function(p){
     box(0.5,beamY,0.5,p[0],beamY/2,p[1],rust);
     box(0.9,0.16,0.9,p[0],0.08,p[1],rust);
   });
   /* perimeter beams */
   [-depthF/2,depthF/2].forEach(function(z){box(W,0.58,0.44,0,beamY,z,rust)});
   [x0,x1].forEach(function(px){box(0.3,0.42,depthF,px,beamY,0,rust)});
   /* pitched roof trusses */
   [-depthF/2,0,depthF/2].forEach(function(z){
     var rLen=Math.sqrt((W/2)*(W/2)+(H-beamY)*(H-beamY));
     box(rLen,0.26,0.22,-W/4,(beamY+H)/2,z,mat,Math.atan2(H-beamY,W/2));
     box(rLen,0.26,0.22,W/4,(beamY+H)/2,z,mat,-Math.atan2(H-beamY,W/2));
     box(0.2,H-beamY,0.2,0,(beamY+H)/2,z,mat);
   });
   box(0.26,0.3,depthF,0,H,0,mat); /* ridge beam */
   /* cross bracing on both long sides */
   [-depthF/2,depthF/2].forEach(function(z){
     var bLen=Math.sqrt(W*W+beamY*beamY),bAng=Math.atan2(beamY,W);
     box(bLen,0.11,0.11,0,beamY/2,z,steel,bAng);
     box(bLen,0.11,0.11,0,beamY/2,z,steel,-bAng);
   });
 }else if(kind==='custom'){
   var woodC=new THREE.MeshStandardMaterial({color:0x8a6a4a,roughness:0.85});
   /* fabrication table */
   box(W,0.22,3.4,0,2.6,0,new THREE.MeshStandardMaterial({color:0x3a3f47,metalness:0.6,roughness:0.5}));
   [[x0+0.3,-1.4],[x1-0.3,-1.4],[x0+0.3,1.4],[x1-0.3,1.4]].forEach(function(p){
     box(0.24,2.6,0.24,p[0],1.3,p[1])});
   /* long I-beam on the table */
   box(W*0.92,0.18,0.85,0,3.55,0);box(W*0.92,0.18,0.85,0,2.85,0);
   box(W*0.92,0.55,0.16,0,3.2,0);
   /* post being welded on + weld glow */
   box(0.34,2.6,0.34,-W*0.22,4.9,0);
   box(1.1,0.16,1.1,-W*0.22,6.25,0);
   var glow=new THREE.Mesh(new THREE.SphereGeometry(0.17,14,10),
     new THREE.MeshStandardMaterial({color:0xffb347,emissive:0xff8c1a,emissiveIntensity:1.6}));
   glow.position.set(-W*0.22+0.25,3.68,0.3);g.add(glow);
   /* second beam / parts waiting */
   box(W*0.55,0.16,0.7,W*0.18,2.82,1.15,woodC);
   cyl(0.16,3.4,x1-0.7,1.7,-1.6,steel);
   H=Math.max(H,6.4);
 }else if(kind==='garage'){
   /* sectional garage door: 4 panel rows, top windows, handle, tracks */
   var panelMat=new THREE.MeshStandardMaterial({color:new THREE.Color(S.finish.hex),metalness:0.45,roughness:0.5});
   var gGlass=new THREE.MeshStandardMaterial({color:0x5f87a8,metalness:0.35,roughness:0.14});
   var rows3=4,cols3=4,rowH=H/rows3;
   for(var r3=0;r3<rows3;r3++){
     var cy3=rowH*(r3+0.5);
     box(W,rowH-0.07,0.18,0,cy3,0,panelMat);
     for(var c3=0;c3<cols3;c3++){
       var cx3=x0+W*(c3+0.5)/cols3,pw3=W/cols3;
       if(r3===rows3-1)box(pw3*0.68,rowH*0.52,0.06,cx3,cy3,0.13,gGlass);
       else box(pw3*0.74,rowH*0.62,0.05,cx3,cy3,0.11,panelMat);
     }
     box(W,0.07,0.22,0,rowH*r3,0.02,steel);
   }
   /* frame, tracks, rollers, handle */
   box(0.24,H+0.2,0.3,x0-0.14,H/2,0,steel);box(0.24,H+0.2,0.3,x1+0.14,H/2,0,steel);
   box(W+0.5,0.24,0.3,0,H+0.12,0,steel);
   [0.15,0.42,0.69,0.95].forEach(function(f){
     [x0-0.14,x1+0.14].forEach(function(tx){
       var rol=new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.13,0.1,16),steel);
       rol.position.set(tx,H*f,0.2);rol.rotation.x=Math.PI/2;g.add(rol);
     });
   });
   box(1.1,0.16,0.16,0,H*0.46,0.24,brass);
   var lock=new THREE.Mesh(new THREE.SphereGeometry(0.13,14,10),brass);
   lock.position.set(0,H*0.40,0.24);g.add(lock);
   box(W*0.5,0.1,0.1,0,H+0.45,-0.4,steel);
 }
 /* ---- final-product construction details (all designs) ---- */
 (function addFinalDetails(){
  function bolt(x,y,z){cyl(0.045,0.07,x,y,z||0.16,steel,0,Math.PI/2)}
  function basePlate(x,z){
   box(0.52,0.07,0.52,x,0.035,z||0,steel);
   [[-0.17,-0.17],[0.17,-0.17],[-0.17,0.17],[0.17,0.17]].forEach(function(o){
    cyl(0.04,0.1,x+o[0],0.1,(z||0)+o[1],steel);
   });
  }
  function cap(x,y,z){
   box(0.34,0.1,0.34,x,y,z||0);
   var s=new THREE.Mesh(new THREE.SphereGeometry(0.15,16,12),mat);
   s.position.set(x,y+0.16,z||0);g.add(s);
  }
  function hinge(x,y,z){
   box(0.34,0.22,0.1,x,y,z||0.16,steel);
   cyl(0.07,0.34,x+(x<0?-0.2:0.2),y,z||0.16,steel);
   bolt(x-0.09,y,(z||0.16)+0.06);bolt(x+0.09,y,(z||0.16)+0.06);
  }
  function handleLock(x,y){
   box(0.16,0.72,0.08,x,y,0.18,brass);          /* back plate */
   cyl(0.045,0.42,x,y+0.08,0.34,brass,0,Math.PI/2); /* lever stem */
   box(0.52,0.09,0.09,x-0.22,y+0.08,0.52,brass);    /* lever */
   var knob=new THREE.Mesh(new THREE.SphereGeometry(0.11,16,12),brass);
   knob.position.set(x,y-0.24,0.3);g.add(knob);     /* lock cylinder */
   box(0.3,0.12,0.1,x+0.18,y+0.08,0.16,steel);      /* latch bolt */
  }
  if(['picket','horizontal','scroll','cable','fence'].indexOf(kind)>-1){
   basePlate(x0,0);basePlate(x1,0);cap(x0,H+0.18,0);cap(x1,H+0.18,0);
   if(kind==='horizontal'){
    [0.25,0.5,0.75].forEach(function(f){box(0.13,H,0.13,x0+W*f,H/2,0)});
   }
   if(kind==='cable'){
    for(var ci=1;ci<6;ci++){
     cyl(0.055,0.34,x0+0.22,H*ci/6,0,steel,Math.PI/2); /* tensioner */
     cyl(0.055,0.34,x1-0.22,H*ci/6,0,steel,Math.PI/2);
    }
   }
   if(kind==='scroll'){
    var bays2=Math.max(2,Math.round(n/4));
    for(var bi=0;bi<bays2;bi++){
     var cx2=x0+W*(bi+0.5)/bays2,rr2=Math.min(W/bays2,H)*0.17;
     [-1,1].forEach(function(sgn){
      var tor=new THREE.Mesh(new THREE.TorusGeometry(rr2,0.04,10,36,Math.PI*1.55),mat);
      tor.position.set(cx2+sgn*rr2*0.9,H/2+sgn*rr2*0.55,0.03);
      tor.rotation.z=sgn>0?2.4:0.7;g.add(tor);
     });
    }
   }
  }
  if(kind==='gate'||kind==='drivegate'){
   basePlate(x0,0);basePlate(x1,0);cap(x0,H+0.42,0);cap(x1,H+0.42,0);
   hinge(x0+0.28,H-0.55,0.14);hinge(x0+0.28,0.6,0.14);
   if(kind==='drivegate'){
    hinge(x1-0.28,H-0.55,0.14);hinge(x1-0.28,0.6,0.14);
    cyl(0.05,H*0.55,0.16,H*0.28,0.2,steel);       /* drop rod */
    box(0.34,0.14,0.12,0,H*0.58,0.22,steel);      /* center latch */
   }
   handleLock(kind==='drivegate'?-0.42:x1-0.48,H/2);
  }
  if(kind==='window'){
   hinge(x0+0.3,H-0.45,0.16);hinge(x0+0.3,0.5,0.16);
   handleLock(x1-0.42,H/2);
   [[x0+0.25,H-0.25],[x1-0.25,H-0.25],[x0+0.25,0.3],[x1-0.25,0.3]].forEach(function(p){
    box(0.42,0.42,0.07,p[0],p[1],-0.14,steel);bolt(p[0],p[1],-0.08);
   });
  }
  if(kind==='door'){
   hinge(x0+0.3,H-0.7,0.18);hinge(x0+0.3,H/2,0.18);hinge(x0+0.3,0.7,0.18);
   handleLock(x1-0.45,H*0.5);
   box(W-0.24,1.05,0.07,0,0.68,0.13);            /* kick plate */
   for(var kx=-2;kx<=2;kx++)bolt(kx*(W-0.6)/4,0.28,0.2);
   box(W,0.14,0.24,0,0.07,0.05,steel);            /* threshold */
  }
  if(kind==='stair'){
   cap(x0,Math.max(0.6,H-clamp(Math.tan(stairAngleDeg()*Math.PI/180)*W,H*0.25,H*0.8))+0.2,0.35);
   basePlate(x0,0.35);basePlate(x1,0.35);
  }
  if(kind==='straight-stairs'||kind==='porch'){
   var stepsD=kind==='porch'?4:10;
   var riseD=kind==='porch'?Math.min(H,2.6):Math.max(3,(S.heightIn/12)*0.72);
   for(var di=0;di<stepsD;di++){
    var sxd=x0+W*(di+0.5)/stepsD,syd=riseD*(di+1)/stepsD;
    box(W/stepsD+0.2,0.09,3.3,sxd,syd+0.1,0,steel); /* tread nosing */
   }
   basePlate(x0,1.55);basePlate(x0,-1.55);
  }
  if(kind==='spiral'){
   for(var si3=0;si3<6;si3++){
    var ba=si3/6*Math.PI*2;
    cyl(0.045,0.14,Math.cos(ba)*(W*0.24),0.16,Math.sin(ba)*(W*0.24),steel);
   }
   cap(0,H+0.25,0);
  }
  if(kind==='frame'){
   var depthD=Math.max(6,W*0.55),beamYD=H*0.72;
   [[x0,-depthD/2],[x1,-depthD/2],[x0,depthD/2],[x1,depthD/2]].forEach(function(p){
    basePlate(p[0],p[1]);
    box(0.7,0.7,0.09,p[0]+(p[0]<0?0.35:-0.35),beamYD-0.4,p[1],steel); /* gusset */
   });
   for(var pi2=1;pi2<5;pi2++)
    box(0.16,0.16,depthD,x0+W*pi2/5,beamYD+(H-beamYD)*(1-Math.abs(pi2/5-0.5)*2),0,steel); /* purlins */
  }
  if(kind==='custom'){
   box(0.5,0.34,0.5,-W*0.22+0.42,3.72,0.42,steel); /* clamp */
   for(var wi=0;wi<7;wi++)
    cyl(0.035,0.16,-W*0.22-0.18+wi*0.07,3.66,0.3,brass,Math.PI/2); /* weld bead */
   basePlate(-W*0.22,0);
  }
  if(kind==='garage'){
   var rowsD=4,rowHD=H/rowsD;
   for(var rd=1;rd<rowsD;rd++)
    [-W/4,0,W/4].forEach(function(hx){hinge(hx,rowHD*rd,0.2)});
   box(W,0.22,0.24,0,0.11,0.08,new THREE.MeshStandardMaterial({color:0x22242a,roughness:0.9})); /* bottom seal */
   cyl(0.22,W*0.72,0,H+0.62,-0.55,steel,Math.PI/2); /* torsion spring bar */
   [-W*0.34,W*0.34].forEach(function(cx3){
    cyl(0.3,0.12,cx3,H+0.62,-0.55,steel,0,Math.PI/2); /* cable drum */
    cyl(0.025,H*0.8,cx3,H*0.55,-0.3,steel);           /* lift cable */
   });
  }

  /* intricate ornamental barwork in 3D: S/C curls, twists, collars,
     rosettes, baskets, finials — thick solid steel */
  function torusAt(r,tube,x,y,z,rx,ry,rz,m){
   var mesh=new THREE.Mesh(new THREE.TorusGeometry(r,tube,12,40),m||mat);
   mesh.position.set(x,y,z||0);
   if(rx)mesh.rotation.x=rx;if(ry)mesh.rotation.y=ry;if(rz)mesh.rotation.z=rz;
   g.add(mesh);return mesh;
  }
  function collar3(x,y,z,r){
   torusAt(r||0.17,0.075,x,y,z||0,Math.PI/2,0,0,steel);
   torusAt(r||0.17,0.05,x,y+0.14,z||0,Math.PI/2,0,0,mat);
   torusAt(r||0.17,0.05,x,y-0.14,z||0,Math.PI/2,0,0,mat);
  }
  function rosette3(x,y,z,r){
   r=r||0.34;
   for(var pi=0;pi<8;pi++){
    var a=pi*Math.PI/4;
    var petal=new THREE.Mesh(new THREE.SphereGeometry(r*0.34,14,10),mat);
    petal.scale.set(1.5,0.72,0.55);
    petal.position.set(x+Math.cos(a)*r*0.62,y+Math.sin(a)*r*0.62,(z||0)+0.1);
    petal.rotation.z=a;g.add(petal);
   }
   torusAt(r*0.72,0.055,x,y,(z||0)+0.08,0,0,0,steel);
   var center=new THREE.Mesh(new THREE.SphereGeometry(r*0.34,16,12),brass);
   center.position.set(x,y,(z||0)+0.16);g.add(center);
  }
  function curl3(x,y,z,r,flip){
   var pts=[],dir=flip?-1:1;
   for(var ci=0;ci<=26;ci++){
    var t=ci/26,a=t*Math.PI*2.25,rr=r*(1-t*0.62);
    pts.push(new THREE.Vector3(x+dir*Math.cos(a)*rr,y+Math.sin(a)*rr,(z||0)+0.06));
   }
   var tube=new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),52,0.075,10,false),mat);
   g.add(tube);
   var tip=new THREE.Mesh(new THREE.SphereGeometry(0.11,14,10),steel);
   tip.position.copy(pts[pts.length-1]);g.add(tip);
  }
  function sScroll3(x,y,z,r){curl3(x-r*0.7,y-r*0.55,z,r,false);curl3(x+r*0.7,y+r*0.55,z,r,true)}
  function basket3(x,y,z){
   [0.34,0.27,0.19].forEach(function(r,ri){
    var ring=torusAt(r,0.055,x,y+(ri-1)*0.3,z||0,Math.PI/2,0,0,mat);
    ring.scale.z=0.82;
   });
   for(var bi=0;bi<6;bi++){
    var a=bi*Math.PI/3;
    cyl(0.04,0.78,x+Math.cos(a)*0.3,y,(z||0)+Math.sin(a)*0.25,steel,
        Math.cos(a)*0.22,Math.sin(a)*0.22);
   }
   collar3(x,y+0.52,z,0.15);collar3(x,y-0.52,z,0.15);
  }
  function twist3(x,y0,y1,z){
   [0,Math.PI].forEach(function(phase){
    var pts=[],turns=Math.max(3,Math.round((y1-y0)*1.15));
    for(var ti=0;ti<=turns*10;ti++){
     var t=ti/(turns*10),a=phase+t*turns*Math.PI*2;
     pts.push(new THREE.Vector3(x+Math.cos(a)*0.13,y0+(y1-y0)*t,(z||0)+Math.sin(a)*0.13));
    }
    var tube=new THREE.Mesh(
     new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),turns*12,0.052,8,false),steel);
    g.add(tube);
   });
  }
  function finial3(x,y,z){
   var cone=new THREE.Mesh(new THREE.ConeGeometry(0.24,0.62,4),mat);
   cone.position.set(x,y+0.31,z||0);cone.rotation.y=Math.PI/4;g.add(cone);
   var ball=new THREE.Mesh(new THREE.SphereGeometry(0.15,16,12),brass);
   ball.position.set(x,y+0.08,z||0);g.add(ball);
   collar3(x,y-0.12,z,0.2);
  }
  if(['picket','fence','scroll','horizontal','cable','gate','drivegate'].indexOf(kind)>-1){
   finial3(x0,H+0.42,0);finial3(x1,H+0.42,0);
   collar3(x0,H*0.3,0,0.27);collar3(x0,H*0.72,0,0.27);
   collar3(x1,H*0.3,0,0.27);collar3(x1,H*0.72,0,0.27);
  }
  if(kind==='scroll'){
   var bays3=Math.max(2,Math.round(n/4));
   for(var bo=0;bo<bays3;bo++){
    var cxo=x0+W*(bo+0.5)/bays3;
    sScroll3(cxo,H/2,0.08,Math.min(W/bays3*0.22,H*0.2));
    rosette3(cxo,H/2,0.1,Math.min(0.42,W/bays3*0.16));
    curl3(cxo-W/bays3*0.36,H*0.8,0.06,0.3,false);
    curl3(cxo+W/bays3*0.36,H*0.2,0.06,0.3,true);
   }
   for(var ix=1;ix<n;ix++){
    var pxo=x0+W*ix/n;
    if(ix%3===1)basket3(pxo,H/2,0);
    else if(ix%3===2)twist3(pxo,0.3,H-0.25,0);
   }
  }else if(kind==='picket'||kind==='fence'){
   for(var ip=1;ip<n;ip++){
    var pxp=x0+W*ip/n;
    if(ip%4===2)basket3(pxp,H/2,0);
    else if(ip%2===1)twist3(pxp,0.3,H-0.2,0);
    if(ip%4===0)rosette3(pxp,H*0.76,0.08,0.3);
   }
  }else if(kind==='gate'||kind==='drivegate'){
   var leaves3=kind==='drivegate'?2:1;
   for(var lo=0;lo<leaves3;lo++){
    var cxg=x0+W*(lo+0.5)/leaves3;
    sScroll3(cxg,H/2,0.1,Math.min(W/leaves3*0.2,H*0.19));
    rosette3(cxg,H/2,0.12,0.4);
    curl3(cxg-W/leaves3*0.34,H*0.82,0.08,0.3,false);
    curl3(cxg+W/leaves3*0.34,H*0.18,0.08,0.3,true);
   }
  }else if(kind==='window'||kind==='door'){
   sScroll3(0,H/2,0.14,Math.min(W*0.2,H*0.15));
   rosette3(0,H/2,0.16,0.38);
   curl3(x0+W*0.16,H*0.84,0.12,0.32,false);
   curl3(x1-W*0.16,H*0.84,0.12,0.32,true);
   curl3(x0+W*0.16,H*0.16,0.12,0.32,true);
   curl3(x1-W*0.16,H*0.16,0.12,0.32,false);
   for(var iw=1;iw<Math.min(n,14);iw++){
    var pxw=x0+W*iw/Math.min(n,14);
    if(iw%3===0)twist3(pxw,0.35,H-0.3,0.05);
   }
  }else if(kind==='horizontal'){
   [0.25,0.5,0.75].forEach(function(f){
    collar3(x0+W*f,H/2,0,0.17);rosette3(x0+W*f,H/2,0.08,0.32);
   });
  }else if(kind==='cable'){
   [0.25,0.5,0.75].forEach(function(f){collar3(x0+W*f,H/2,0,0.16)});
  }else if(kind==='stair'||kind==='straight-stairs'||kind==='porch'||kind==='spiral'){
   rosette3(x0,H*0.55,0.2,0.32);rosette3(x1,H*0.55,0.2,0.32);
   collar3(x0,H*0.32,0.2,0.24);collar3(x1,H*0.32,0.2,0.24);
  }
 })();
 g.traverse(function(o){if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
 if(GL.sun)GL.sun.castShadow=true;
 if(GL.renderer)GL.renderer.shadowMap.enabled=true;
 GL.dist=Math.max(13,Math.max(W,H)*1.65);
}


/* ---------- tape-measure code: find the tape strip + tick scale ----------
   On-device: bright yellow/white elongated strip -> axis (PCA) ->
   dark-tick profile along the strip -> long inch marks = px/inch.
   Manual two-point tape calibration stays the highest authority;
   OCR numbers validate the tick scale when readable. */
function tapeLikePixel(r,g,b){
 var mx=Math.max(r,g,b),mn=Math.min(r,g,b);
 var yellow=r>145&&g>105&&b<165&&(r-b)>55&&(g-b)>25;
 var white=mx>185&&(mx-mn)<42;
 var cream=r>190&&g>175&&b>120&&(r-b)>25&&(r-b)<95;
 return yellow?2:((white||cream)?1:0);
}
function renderTapeResult(){
 var el=$('tapeResult');if(!el)return;
 var t=S.tapeAuto,manual=ppiNow();
 if(manual){
  el.innerHTML='📏 <strong>Tape set by you</strong> · '+Math.round(manual)+' px/in · 98%';
  el.className='tape-result ok';return;
 }
 if(!t){
  el.innerHTML='📏 No tape scale yet — tap <strong>Read Tape</strong> or tap two tape points.';
  el.className='tape-result';return;
 }
 el.innerHTML='📏 <strong>Tape found</strong> · '+Math.round(t.ppi)+' px/in · '+
  Math.round(t.lengthIn)+' in shown · '+t.conf+'%'+
  (t.source==='ocr+ticks'?' · numbers ✓':'')+
  (Math.abs(t.perspectivePct)>=8?(' · angle '+Math.round(t.angleDeg)+'°'):'');
 el.className='tape-result ok';
}
function remeasureWithTape(){
 if(S.scene)S.scene.elements.forEach(function(el){
  if(!(el.userW>0)||!(el.userH>0)){el.autoW=null;el.autoH=null;estimateFromSurroundings(el)}
 });
 var el=selectedEl();
 if(el)applyEditedToPlacement(el,false);
 renderTapeResult();
 if(typeof renderEditPanel==='function')renderEditPanel();
 drawMeasure();buildModel();renderOverlay();renderQuote();
}
function detectTapeMeasure(silent){
 if(!S.img)return null;
 try{
  var W=640,H=Math.max(120,Math.round(640*S.img.naturalHeight/S.img.naturalWidth));
  var c=document.createElement('canvas');c.width=W;c.height=H;
  var x=c.getContext('2d');x.drawImage(S.img,0,0,W,H);
  var px=x.getImageData(0,0,W,H).data;
  var mask=new Uint8Array(W*H),lum=new Float32Array(W*H),i;
  for(i=0;i<W*H;i++){
   var r=px[i*4],g=px[i*4+1],b=px[i*4+2];
   lum[i]=0.299*r+0.587*g+0.114*b;
   mask[i]=tapeLikePixel(r,g,b);
  }
  /* connected tape-like components */
  var seen=new Uint8Array(W*H),best=null;
  for(var start=0;start<W*H;start++){
   if(!mask[start]||seen[start])continue;
   var stack=[start];seen[start]=1;
   var cnt=0,yel=0,sx=0,sy=0,sxx=0,syy=0,sxy=0;
   var bx0=W,by0=H,bx1=0,by1=0;
   while(stack.length){
    var p=stack.pop(),py=Math.floor(p/W),pxx=p-py*W;
    cnt++;if(mask[p]===2)yel++;
    sx+=pxx;sy+=py;sxx+=pxx*pxx;syy+=py*py;sxy+=pxx*py;
    if(pxx<bx0)bx0=pxx;if(pxx>bx1)bx1=pxx;
    if(py<by0)by0=py;if(py>by1)by1=py;
    var nb=[p-1,p+1,p-W,p+W];
    for(var k=0;k<4;k++){
     var q=nb[k];
     if(q<0||q>=W*H||seen[q]||!mask[q])continue;
     if((k===0&&pxx===0)||(k===1&&pxx===W-1))continue;
     seen[q]=1;stack.push(q);
    }
   }
   var bw=bx1-bx0+1,bh=by1-by0+1,longSide=Math.max(bw,bh),shortSide=Math.min(bw,bh);
   if(cnt<W*H*0.0015||cnt>W*H*0.20)continue;
   if(longSide<Math.max(W,H)*0.26||shortSide>Math.max(W,H)*0.20)continue;
   if(longSide/Math.max(1,shortSide)<3.2)continue;
   if(cnt/(bw*bh)<0.30)continue;
   var score=cnt*(longSide/Math.max(1,shortSide))*(0.35+yel/Math.max(1,cnt));
   if(!best||score>best.score)
    best={score:score,cnt:cnt,yel:yel,sx:sx,sy:sy,sxx:sxx,syy:syy,sxy:sxy,
          bx0:bx0,by0:by0,bx1:bx1,by1:by1};
  }
  if(!best){if(!silent)renderTapeResult();return null}
  var mx=best.sx/best.cnt,my=best.sy/best.cnt;
  var cxx=best.sxx/best.cnt-mx*mx,cyy=best.syy/best.cnt-my*my;
  var cxy=best.sxy/best.cnt-mx*my;
  var ang=0.5*Math.atan2(2*cxy,cxx-cyy);
  var ux=Math.cos(ang),uy=Math.sin(ang),vx=-uy,vy=ux;
  var varU=Math.max(1,cxx*ux*ux+2*cxy*ux*uy+cyy*uy*uy);
  var varV=Math.max(1,cxx*vx*vx+2*cxy*vx*vy+cyy*vy*vy);
  var halfLen=Math.min(Math.max(W,H)*0.62,2.05*Math.sqrt(varU));
  var halfWid=Math.max(3,Math.min(46,1.65*Math.sqrt(varV)));
  /* dark-tick profile along the strip axis */
  var profile=[],cover=[];
  for(var t=-halfLen;t<=halfLen;t+=1){
   var dark=0,nn=0,cov=0;
   for(var o=-halfWid*0.85;o<=halfWid*0.85;o+=2){
    var xx=Math.round(mx+ux*t+vx*o),yy=Math.round(my+uy*t+vy*o);
    if(xx<0||yy<0||xx>=W||yy>=H)continue;
    var pp=yy*W+xx;nn++;
    if(mask[pp])cov++;
    if(lum[pp]<105)dark++;
   }
   profile.push(nn?dark/nn:0);cover.push(nn?cov/nn:0);
  }
  /* trim to where the strip actually is */
  var a=0,b=profile.length-1;
  while(a<b&&cover[a]<0.32)a++;
  while(b>a&&cover[b]<0.32)b--;
  if(b-a<70){if(!silent)renderTapeResult();return null}
  var prof=profile.slice(a,b+1);
  var tick=tapeTickScale(prof);
  if(!tick||tick.conf<38){if(!silent)renderTapeResult();return null}
  var scaleNat=S.img.naturalWidth/W;
  var ppi=tick.pxPerInch*scaleNat;
  /* plausible field of view: 30–300 inches across the photo */
  if(ppi<S.img.naturalWidth/300||ppi>S.img.naturalWidth/30){
   if(!silent)renderTapeResult();return null;
  }
  /* perspective: tick period in each third of the strip */
  var persp=0,third=Math.floor(prof.length/3);
  var t1=tapeTickScale(prof.slice(0,third)),t3=tapeTickScale(prof.slice(third*2));
  if(t1&&t3&&t1.pxPerInch>0)
   persp=Math.round((t3.pxPerInch/t1.pxPerInch-1)*100);
  var t0=-halfLen+a,t1e=-halfLen+b;
  var conf=Math.round(Math.max(40,Math.min(92,
    tick.conf*0.82+(best.yel/Math.max(1,best.cnt))*14)));
  S.tapeAuto={ppi:ppi,conf:conf,source:'ticks',
   angleDeg:Math.atan2(uy,ux)*180/Math.PI,
   lengthIn:prof.length/tick.pxPerInch,
   tickPx:tick.pxPerInch*scaleNat,ticksPerInch:tick.ticksPerInch,
   perspectivePct:persp,
   x0:(mx+ux*t0)/W,y0:(my+uy*t0)/H,x1:(mx+ux*t1e)/W,y1:(my+uy*t1e)/H,
   cy:my/H};
  remeasureWithTape();
  return S.tapeAuto;
 }catch(e){return null}
}
function tapeScaleFromOcr(){
 /* OCR numbers validate / set the tape scale (below manual taps). */
 if(!S.img||!S.ocr||S.ocr.length<2)return null;
 var best=null;
 for(var i=0;i<S.ocr.length;i++)for(var j=i+1;j<S.ocr.length;j++){
  var A=S.ocr[i],B=S.ocr[j],diff=Math.abs(B.value-A.value);
  if(diff<2)continue;
  var dist=pxDist({x:A.cx,y:A.cy},{x:B.cx,y:B.cy});
  var ppi=dist/diff;
  if(ppi<S.img.naturalWidth/300||ppi>S.img.naturalWidth/30)continue;
  if(!best||diff>best.diff)best={ppi:ppi,diff:diff,A:A,B:B};
 }
 if(!best)return null;
 var prev=S.tapeAuto;
 S.tapeAuto={ppi:best.ppi,conf:prev?93:88,source:prev?'ocr+ticks':'ocr',
  angleDeg:Math.atan2((best.B.cy-best.A.cy)*S.img.naturalHeight,
                      (best.B.cx-best.A.cx)*S.img.naturalWidth)*180/Math.PI,
  lengthIn:best.diff,tickPx:best.ppi,ticksPerInch:prev?prev.ticksPerInch:1,
  perspectivePct:prev?prev.perspectivePct:0,
  x0:best.A.cx,y0:best.A.cy,x1:best.B.cx,y1:best.B.cy,
  cy:(best.A.cy+best.B.cy)/2};
 remeasureWithTape();
 return S.tapeAuto;
}
function standardCheckText(el){
 var chk=el&&el.standardCheck;
 if(!chk||chk.status==='none')return '';
 if(chk.status==='typed')return '✓ your size';
 if(chk.status==='ok')return '✓ standard check';
 return '⚠️ check size · standard '+chk.label;
}
function applyStandardCheck(el){
 if(!el||el.autoW==null||el.autoH==null)return null;
 var chk=standardDoubleCheck(el.type,elW(el),elH(el),{
  userW:el.userW||0,userH:el.userH||0,
  steps:elSteps(el),tread:el.treadIn||0});
 el.standardCheck=chk;
 if(chk.status==='warn'){
  if(!(el.userW>0))el.autoW=Math.max(4,chk.w);
  if(!(el.userH>0))el.autoH=Math.max(4,chk.h);
 }
 if(el.measureConf!=null){
  el.measureConf=Math.max(30,Math.min(98,el.measureConf+chk.confDelta));
  el.measureRange=Math.max(2,Math.min(32,(el.measureRange||8)+chk.rangeAdd));
 }
 return chk;
}

/* ---------- OCR tape reading + auto-detect + design generator ----------
   All on-device: OCR (Tesseract.js, lazily loaded) and edge detection run
   in the browser. Photo is never uploaded. Manual measuring always works. */
function drawAIOverlay(x,c){
 drawSceneOverlay(x,c);
 if(S.tapeAuto&&S.tapeAuto.x0!=null){
  x.save();
  x.strokeStyle='#ed1c24';x.lineWidth=Math.max(3,c.width/260);
  x.setLineDash([14,8]);
  x.beginPath();x.moveTo(S.tapeAuto.x0*c.width,S.tapeAuto.y0*c.height);
  x.lineTo(S.tapeAuto.x1*c.width,S.tapeAuto.y1*c.height);x.stroke();
  x.setLineDash([]);
  var tlab='📏 '+Math.round(S.tapeAuto.ppi)+' px/in · '+S.tapeAuto.conf+'%';
  x.font='bold '+Math.max(15,c.width/52)+'px Arial';x.textAlign='left';
  var tw2=x.measureText(tlab).width+20;
  var tx=Math.max(4,Math.min(c.width-tw2-4,S.tapeAuto.x0*c.width));
  var ty=Math.max(34,S.tapeAuto.y0*c.height-12);
  x.fillStyle='rgba(27,31,75,.88)';x.fillRect(tx,ty-26,tw2,32);
  x.fillStyle='#fff';x.fillText(tlab,tx+10,ty-4);
  x.restore();
 }
 if(S.autoBox){
   var b=S.autoBox;x.save();
   x.strokeStyle='#7ee2a0';x.lineWidth=Math.max(3,c.width/280);x.setLineDash([16,10]);
   x.strokeRect(b.x0*c.width,b.y0*c.height,(b.x1-b.x0)*c.width,(b.y1-b.y0)*c.height);
   x.setLineDash([]);x.fillStyle='rgba(0,0,0,.75)';
   var lab='⬜ 👆';
   x.font='bold '+Math.max(16,c.width/48)+'px Arial';
   var tw=x.measureText(lab).width+22;
   x.fillRect(Math.max(4,b.x0*c.width),Math.max(4,b.y0*c.height-44),tw,36);
   x.fillStyle='#7ee2a0';x.textAlign='left';x.fillText(lab,Math.max(15,b.x0*c.width+11),Math.max(28,b.y0*c.height-19));
   x.restore();
 }
 S.ocr.forEach(function(o,i){
   var sel=S.ocrSel.indexOf(i)>-1;
   x.save();
   x.strokeStyle=sel?'#ffb347':'rgba(255,179,71,.75)';x.lineWidth=sel?5:3;
   x.strokeRect(o.x0*c.width,o.y0*c.height,(o.x1-o.x0)*c.width,(o.y1-o.y0)*c.height);
   x.fillStyle=sel?'#ffb347':'rgba(0,0,0,.8)';
   x.beginPath();x.arc(o.cx*c.width,o.cy*c.height,Math.max(15,c.width/55),0,7);x.fill();
   x.fillStyle=sel?'#1a1206':'#ffb347';x.font='bold '+Math.max(15,c.width/52)+'px Arial';x.textAlign='center';
   x.fillText(String(o.value),o.cx*c.width,o.cy*c.height+6);
   x.restore();
 });
}
function aiMsg(t){setSymbolMsg($('aiMsg'),t)}

/* --- OCR: lazy-load Tesseract.js only on demand --- */
var tessPromise=null;
function loadTesseract(){
 if(window.Tesseract)return Promise.resolve(window.Tesseract);
 if(tessPromise)return tessPromise;
 tessPromise=new Promise(function(resolve,reject){
   var sc=document.createElement('script');
   sc.src='https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
   sc.onload=function(){window.Tesseract?resolve(window.Tesseract):reject(new Error('OCR library did not load'))};
   sc.onerror=function(){tessPromise=null;reject(new Error('OCR library could not be downloaded'))};
   document.head.appendChild(sc);
 });
 return tessPromise;
}
function enhancedCanvas(){
 /* upscale + grayscale + contrast stretch: printed tape numbers read best big and sharp */
 var img=S.img,targetW=Math.min(2200,Math.max(1400,img.naturalWidth));
 var scale=targetW/img.naturalWidth;
 var c=document.createElement('canvas');
 c.width=Math.round(img.naturalWidth*scale);c.height=Math.round(img.naturalHeight*scale);
 var x=c.getContext('2d');x.drawImage(img,0,0,c.width,c.height);
 try{
   var d=x.getImageData(0,0,c.width,c.height),px=d.data,min=255,max=0,i,g;
   var grays=new Uint8ClampedArray(c.width*c.height);
   for(i=0;i<grays.length;i++){g=0.299*px[i*4]+0.587*px[i*4+1]+0.114*px[i*4+2];grays[i]=g;if(g<min)min=g;if(g>max)max=g}
   var range=Math.max(1,max-min);
   for(i=0;i<grays.length;i++){g=Math.max(0,Math.min(255,(grays[i]-min)*255/range));px[i*4]=px[i*4+1]=px[i*4+2]=g}
   x.putImageData(d,0,0);
 }catch(e){/* tainted/oversize: OCR the plain upscale */}
 return c;
}
function parseOcrWords(data,canvasW,canvasH){
 var words=(data&&data.words)||[];
 if(!words.length&&data&&data.blocks){
   data.blocks.forEach(function(b){(b.paragraphs||[]).forEach(function(pa){(pa.lines||[]).forEach(function(l){(l.words||[]).forEach(function(w){words.push(w)})})})});
 }
 var out=[];
 words.forEach(function(w){
   var m=String(w.text||'').replace(/[^0-9]/g,'');
   if(!m)return;
   var v=parseInt(m,10);
   if(!(v>=1&&v<=999))return;
   if(typeof w.confidence==='number'&&w.confidence<25)return;
   var bb=w.bbox;if(!bb)return;
   var o={value:v,conf:Math.round(w.confidence||0),
     x0:bb.x0/canvasW,y0:bb.y0/canvasH,x1:bb.x1/canvasW,y1:bb.y1/canvasH};
   o.cx=(o.x0+o.x1)/2;o.cy=(o.y0+o.y1)/2;
   /* drop near-duplicates (same number, same spot) */
   for(var i=0;i<out.length;i++){
     if(out[i].value===v&&Math.abs(out[i].cx-o.cx)<0.03&&Math.abs(out[i].cy-o.cy)<0.03)return;
   }
   out.push(o);
 });
 out.sort(function(a,b){return a.cx-b.cx||a.cy-b.cy});
 return out.slice(0,24);
}
function renderOcrChips(){
 var wrap=$('ocrResults');if(!wrap)return;wrap.innerHTML='';
 S.ocr.forEach(function(o,i){
   var b=document.createElement('button');b.type='button';
   b.className='ocrchip'+(S.ocrSel.indexOf(i)>-1?' sel':'');
   b.innerHTML='📏 '+o.value+'<small>👆</small>';b.setAttribute('aria-label','Use tape number '+o.value);
   b.addEventListener('click',function(){pickOcr(i)});
   wrap.appendChild(b);
 });
}
function pickOcr(i){
 var at=S.ocrSel.indexOf(i);
 if(at>-1)S.ocrSel.splice(at,1);
 else{S.ocrSel.push(i);if(S.ocrSel.length>2)S.ocrSel.shift()}
 if(S.ocrSel.length===2){
   var a=S.ocr[S.ocrSel[0]],b=S.ocr[S.ocrSel[1]];
   var diff=Math.abs(b.value-a.value);
   if(diff<1){aiMsg('📏 ✕');}
   else{
     S.pts.cal=[{x:a.cx,y:a.cy},{x:b.cx,y:b.cy}];
     S.tapOrder=S.tapOrder.filter(function(m){return m!=='cal'});S.tapOrder.push('cal','cal');
     $('calInches').value=diff;
     aiMsg('Calibration set from your tape: '+a.value+' to '+b.value+' = '+diff+' inches. Now tap the width and height ends — or tap Auto-Detect Area.');
     document.querySelectorAll('.modebtn').forEach(function(x){if(x.dataset.mode==='width')x.click()});
   }
 }else if(S.ocrSel.length===1){
   aiMsg('Got '+S.ocr[i].value+'. Now tap one more tape number.');
 }
 S.fitManual=false;S.fitDirty=true;
 renderOcrChips();renderTapeResult();drawMeasure();buildModel();renderOverlay();
}
$('ocrBtn').addEventListener('click',function(){
 if(!S.img){aiMsg('📷 📏');return}
 var btn=$('ocrBtn');btn.disabled=true;
 detectTapeMeasure(true);
 aiMsg(S.tapeAuto?('📏 Tape found · '+Math.round(S.tapeAuto.ppi)+' px/in · '+S.tapeAuto.conf+'%. Reading numbers…'):'⏳ 📏');
 loadTesseract().then(function(Tesseract){
   var c=enhancedCanvas();
   aiMsg('Reading the numbers on your tape…');
   return Tesseract.recognize(c,'eng',{
     tessedit_char_whitelist:'0123456789',
     logger:function(m){
       if(m&&m.status==='recognizing text'&&typeof m.progress==='number')
         aiMsg('Reading the numbers on your tape… '+Math.round(m.progress*100)+'%');
     }
   }).then(function(res){return{res:res,c:c}});
 }).then(function(out){
   btn.disabled=false;
   S.ocr=parseOcrWords(out.res.data,out.c.width,out.c.height);
   S.ocrSel=[];renderOcrChips();
   tapeScaleFromOcr();
   drawMeasure();
   if(S.ocr.length>=2){
     aiMsg('OCR found these tape numbers: '+S.ocr.map(function(o){return o.value}).join(', ')+'. Tap any two (for example 12 and 24) and calibration sets itself.');
   }else if(S.ocr.length===1){
     aiMsg('OCR could only read one number ('+S.ocr[0].value+'). It reads printed tape numbers best when they are large, sharp and straight. Tap your two tape points by hand below — that works just as well.');
   }else{
     aiMsg('✕ 📏 👆');
   }
 }).catch(function(){
   btn.disabled=false;
   aiMsg(S.tapeAuto?('📏 Tape scale set · '+Math.round(S.tapeAuto.ppi)+' px/in · '+S.tapeAuto.conf+'%'):'✕ 📏 👆');
   renderTapeResult();
 });
});

/* --- Auto-detect opening: Sobel edges + dominant line scan --- */
function autoDetect(){
 if(!S.img){aiMsg('📷 first');return}
 var W=320,H=Math.max(80,Math.round(320*S.img.naturalHeight/S.img.naturalWidth));
 var c=document.createElement('canvas');c.width=W;c.height=H;
 var x=c.getContext('2d');x.drawImage(S.img,0,0,W,H);
 var px;
 try{px=x.getImageData(0,0,W,H).data}catch(e){aiMsg('✕ ⬜ 👆');return}
 var gray=new Float32Array(W*H),i;
 for(i=0;i<W*H;i++)gray[i]=0.299*px[i*4]+0.587*px[i*4+1]+0.114*px[i*4+2];
 var rowE=new Float32Array(H),colE=new Float32Array(W);
 for(var yy=1;yy<H-1;yy++)for(var xx=1;xx<W-1;xx++){
   var gx=-gray[(yy-1)*W+xx-1]-2*gray[yy*W+xx-1]-gray[(yy+1)*W+xx-1]
          +gray[(yy-1)*W+xx+1]+2*gray[yy*W+xx+1]+gray[(yy+1)*W+xx+1];
   var gy=-gray[(yy-1)*W+xx-1]-2*gray[(yy-1)*W+xx]-gray[(yy-1)*W+xx+1]
          +gray[(yy+1)*W+xx-1]+2*gray[(yy+1)*W+xx]+gray[(yy+1)*W+xx+1];
   /* horizontal edges (gy) vote for rows, vertical edges (gx) vote for columns */
   rowE[yy]+=Math.abs(gy);colE[xx]+=Math.abs(gx);
 }
 function smooth(a){var o=new Float32Array(a.length);for(var j=0;j<a.length;j++){var s=0,n=0;for(var k=-2;k<=2;k++){var t=j+k;if(t>=0&&t<a.length){s+=a[t];n++}}o[j]=s/n}return o}
 rowE=smooth(rowE);colE=smooth(colE);
 function pickPair(a,lo,hi,minGap){
   var idx=[];for(var j=lo;j<hi;j++)idx.push(j);
   idx.sort(function(p,q){return a[q]-a[p]});
   var first=idx[0],second=-1;
   for(var t=0;t<idx.length;t++){if(Math.abs(idx[t]-first)>=minGap){second=idx[t];break}}
   if(second<0)return null;
   var mean=0;for(var j2=lo;j2<hi;j2++)mean+=a[j2];mean/=(hi-lo);
   return{lo:Math.min(first,second),hi:Math.max(first,second),
          strength:mean>0?((a[first]+a[second])/2)/mean:0};
 }
 var rows=pickPair(rowE,Math.round(H*0.04),Math.round(H*0.97),Math.round(H*0.18));
 var cols=pickPair(colE,Math.round(W*0.04),Math.round(W*0.97),Math.round(W*0.18));
 if(!rows||!cols){
   aiMsg('✕ ⬜ 👆');
   return;
 }
 var box={x0:cols.lo/W,x1:cols.hi/W,y0:rows.lo/H,y1:rows.hi/H};
 var bw=box.x1-box.x0,bh=box.y1-box.y0;
 var score=Math.min(rows.strength,cols.strength);
 S.autoBox=box;
 var midY=(box.y0+box.y1)/2,midX=(box.x0+box.x1)/2;
 S.pts.width=[{x:box.x0,y:midY},{x:box.x1,y:midY}];
 S.pts.height=[{x:midX,y:box.y1},{x:midX,y:box.y0}];
 S.tapOrder=S.tapOrder.filter(function(m){return m!=='width'&&m!=='height'});
 S.tapOrder.push('width','width','height','height');
 S.fitManual=false;S.fitDirty=true;
 drawMeasure();buildModel();renderOverlay();
 var weak=(score<1.6||bw>0.93||bh>0.93||bw<0.15||bh<0.12);
 var calNote=S.pts.cal.length===2?'':' Set your tape calibration (OCR or two tape taps) and the size calculates from these lines.';
 aiMsg((weak
   ?'Auto-detect made a rough guess (dashed box) — the edges are not clear, so check it carefully and tap Width / Height to redo any line that is off.'
   :'Auto-detect found the opening (dashed box) and set the width and height lines. Check them — tap Width or Height to adjust any line.')
   +calNote);
}
$('detectBtn').addEventListener('click',autoDetect);

/* --- AI design generator: rule-based, on-device, from the real catalog --- */
var GEN_USE={
 open:['security-door','window-guard'],
 porch:['porch-railing','picket-rail','horiz-rail','scroll-rail','cable-rail','picket-fence'],
 stairs:['spiral','straight-stairs','stair-rail','porch-railing','picket-rail','horiz-rail','scroll-rail'],
 fence:['picket-fence'],
 gate:['walk-gate','drive-gate'],
 driveway:['drive-gate','walk-gate','picket-fence'],
 window:['window-guard'],
 door:['security-door','window-guard'],
 spiral:['spiral','straight-stairs','stair-rail'],
 structural:['steel-frame','custom-fabrication'],
 custom:['custom-fabrication','steel-frame'],
 garage:['garage-door','drive-gate','security-door']
};
var GEN_STYLE={
 classic:{order:['picket-rail','picket-fence','walk-gate','stair-rail'],finish:'Matte Black',spacing:4,topRail:'flat',why:'Timeless look that matches most homes.'},
 modern:{order:['horiz-rail','cable-rail'],finish:'Matte Black',spacing:5,topRail:'flat',why:'Clean lines, open view, modern feel.'},
 ornamental:{order:['scroll-rail'],finish:'Bronze',spacing:4,topRail:'spear',why:'Decorative scrollwork, classic ornamental iron.'},
 security:{order:['security-door','window-guard','picket-rail','walk-gate'],finish:'Matte Black',spacing:3,topRail:'spear',why:'Tight spacing and strong build for security.'}
};
function finishByName(n){for(var i=0;i<FINISHES.length;i++)if(FINISHES[i].name===n)return FINISHES[i];return FINISHES[0]}
function variantEstimate(d){
 return designEstimate(d,S.widthIn,S.heightIn,S.spiralHeight,S.spiralDia);
}
$('genBtn').addEventListener('click',function(){
 var use=$('genUse').value,style=$('genStyle').value;
 var pool=(GEN_USE[use]||GEN_USE.open).slice(),pref=GEN_STYLE[style]||GEN_STYLE.classic;
 pool.sort(function(a,b){
   var ia=pref.order.indexOf(a),ib=pref.order.indexOf(b);
   return (ia<0?99:ia)-(ib<0?99:ib);
 });
 var combos=[
  {finish:pref.finish,spacing:pref.spacing,topRail:pref.topRail},
  {finish:'Matte Black',spacing:4,topRail:'flat'},
  {finish:'Bronze',spacing:4,topRail:'spear'},
  {finish:'Galvanized',spacing:5,topRail:'round'},
  {finish:'White',spacing:4,topRail:'flat'},
  {finish:'Matte Black',spacing:3,topRail:'spear'}
 ];
 var variants=[],seen={};
 for(var round=0;round<combos.length&&variants.length<6;round++){
   for(var i=0;i<pool.length&&variants.length<6;i++){
     var combo=combos[(i+round)%combos.length];
     var key=pool[i]+'|'+combo.finish+'|'+combo.spacing+'|'+combo.topRail;
     if(seen[key])continue;seen[key]=1;
     var d=designById(pool[i]);
     var why=pref.why;
     if(S.widthIn>=180&&(d.kind==='horizontal'||d.kind==='cable'))why='Wide opening — open lines keep the view and the cost down.';
     if(style==='security'&&combo.spacing<=3)why='Tight 3-inch spacing — harder to climb or squeeze through.';
     if(d.kind==='scroll')why='Hand-fabricated scrollwork — our signature ornamental look.';
     if(d.kind==='spiral')why='Our spiral staircase, recreated at your diameter, height and turn — saves floor space.';
     if(d.kind==='straight-stairs')why='Straight metal staircase like our photo, wood treads and steel railing.';
     if(d.kind==='porch')why='Porch steps railing like our photo — sturdy handrail up the steps.';
     if(d.kind==='frame')why='Structural steel frame and beams, engineered and welded on site.';
     if(d.kind==='custom')why='Custom fabrication and welding — built to your drawing or photo.';
     if(d.kind==='garage')why='Sectional steel garage door sized to your opening — custom quote after site visit.';
     if(use==='open')why='Fills the open space you scanned — door or window sized to the opening.';
     if(use==='window')why='Sized to your window, fabricated to fit the opening.';
     if(use==='door')why='Full security door, fabricated and installed.';
     variants.push({design:d,finish:finishByName(combo.finish),spacing:combo.spacing,topRail:combo.topRail,why:why});
   }
 }
 var wrap=$('genResults');wrap.innerHTML='';
 variants.forEach(function(v){
   var b=document.createElement('button');b.type='button';b.className='designcard';
   b.setAttribute('aria-label',v.design.name);b.title=v.design.name;
   b.innerHTML=cardThumb(v.design,v.finish.css,v.spacing,v.topRail)+'<h3>'+v.design.name+'</h3><p>'+v.why+'</p>'+
     '<p class="genprice">Price after scan estimate</p><p>Tap to pick this design →</p>';
   b.addEventListener('click',function(){
     S.finish=v.finish;S.spacing=v.spacing;S.topRail=v.topRail;S.design=v.design;S.designPicked=true;S.fitManual=false;S.fitDirty=true;
     if(v.design.kind==='spiral'){S.widthIn=S.spiralDia;S.heightIn=S.spiralHeight}
     $('spacing').value=String(v.spacing);$('topRail').value=v.topRail;
     $('finishName').textContent=v.finish.name;
     renderCatalog();renderDesignResult();buildModel();renderOverlay();renderQuote();
     goStep(4);
   });
   wrap.appendChild(b);
 });
 setSymbolMsg($('genMsg'),'✨ '+variants.length+' designs for '+fmtIn(S.widthIn)+' × '+fmtIn(S.heightIn)+'. Tap one.');
});


/* ---------- scene analysis: see door / wall / floor / window / stairs ----------
   On-device heuristic computer vision (edges, line voting, region texture).
   It suggests what is in the photo with a confidence %; the user confirms by
   tapping an element, and manual measuring always remains available. */
/* scene:start — pure pixel analysis, unit-tested by extracting this block */
function sceneClamp(v,a,b){return Math.max(a,Math.min(b,v))}
function sceneAnalyzePixels(data,W,H){
 var N=W*H,i,x,y;
 var gray=new Float32Array(N);
 for(i=0;i<N;i++)gray[i]=0.299*data[i*4]+0.587*data[i*4+1]+0.114*data[i*4+2];
 var gx=new Float32Array(N),gy=new Float32Array(N),mag=new Float32Array(N);
 for(y=1;y<H-1;y++)for(x=1;x<W-1;x++){
   var p=y*W+x;
   gx[p]=-gray[p-W-1]-2*gray[p-1]-gray[p+W-1]+gray[p-W+1]+2*gray[p+1]+gray[p+W+1];
   gy[p]=-gray[p-W-1]-2*gray[p-W]-gray[p-W+1]+gray[p+W-1]+2*gray[p+W]+gray[p+W+1];
   mag[p]=Math.abs(gx[p])+Math.abs(gy[p]);
 }
 function integral(src){
   var out=new Float64Array((W+1)*(H+1));
   for(var yy=0;yy<H;yy++){var row=0;
     for(var xx=0;xx<W;xx++){row+=src[yy*W+xx];
       out[(yy+1)*(W+1)+xx+1]=out[yy*(W+1)+xx+1]+row;}}
   return out;
 }
 function rectSum(I,x0,y0,x1,y1){
   x0=sceneClamp(Math.round(x0),0,W);x1=sceneClamp(Math.round(x1),0,W);
   y0=sceneClamp(Math.round(y0),0,H);y1=sceneClamp(Math.round(y1),0,H);
   if(x1<=x0||y1<=y0)return 0;
   return I[y1*(W+1)+x1]-I[y0*(W+1)+x1]-I[y1*(W+1)+x0]+I[y0*(W+1)+x0];
 }
 var absGx=new Float32Array(N),absGy=new Float32Array(N),graySq=new Float32Array(N),rb=new Float32Array(N),rbSq=new Float32Array(N);
 for(i=0;i<N;i++){absGx[i]=Math.abs(gx[i]);absGy[i]=Math.abs(gy[i]);graySq[i]=gray[i]*gray[i];
   rb[i]=data[i*4]-data[i*4+2];rbSq[i]=rb[i]*rb[i]}
 var iGx=integral(absGx),iGy=integral(absGy),iGray=integral(gray),
     iMag=integral(mag),iGraySq=integral(graySq),iRb=integral(rb),iRbSq=integral(rbSq);
 function meanGray(x0,y0,x1,y1){
   var a=Math.max(1,(Math.min(W,x1)-Math.max(0,x0))*(Math.min(H,y1)-Math.max(0,y0)));
   return rectSum(iGray,x0,y0,x1,y1)/a;
 }
 /* --- floor boundary: strong wide horizontal edge + tone/texture change --- */
 var floorY=-1,floorScore=0;
 for(y=Math.round(H*0.34);y<Math.round(H*0.93);y++){
   var cont=0,strong=0;
   for(x=2;x<W-2;x+=2){var e=Math.abs(gy[y*W+x]);if(e>70)cont++;if(e>160)strong++}
   cont/=(W/2);strong/=(W/2);
   var above=meanGray(W*0.08,y-H*0.10,W*0.92,y-2);
   var below=meanGray(W*0.08,y+2,W*0.92,Math.min(H,y+H*0.12));
   var tone=Math.min(1,Math.abs(above-below)/55);
   var texA=rectSum(iMag,W*0.08,y-H*0.10,W*0.92,y-2)/Math.max(1,W*0.84*H*0.10);
   var texB=rectSum(iMag,W*0.08,y+2,W*0.92,Math.min(H,y+H*0.12))/Math.max(1,W*0.84*H*0.12);
   var tex=Math.min(1,Math.abs(texA-texB)/45);
   var pos=1-Math.abs(y/H-0.72)*0.9;
   var score=(cont*2.2+strong*1.4+tone*0.9+tex*0.6)*pos;
   if(score>floorScore){floorScore=score;floorY=y}
 }
 var elements=[];
 function quad(x0,y0,x1,y1){return[{x:x0/W,y:y0/H},{x:x1/W,y:y0/H},{x:x1/W,y:y1/H},{x:x0/W,y:y1/H}]}
 function boxOf(q){
   var xs=q.map(function(p){return p.x}),ys=q.map(function(p){return p.y});
   return{x0:Math.min.apply(null,xs),y0:Math.min.apply(null,ys),
          x1:Math.max.apply(null,xs),y1:Math.max.apply(null,ys)};
 }
 var floorConf=0;
 if(floorY>0&&floorScore>0.55){
   floorConf=Math.round(sceneClamp(38+floorScore*26,40,94));
   var fq=[{x:0.015,y:floorY/H},{x:0.985,y:floorY/H},{x:0.985,y:0.99},{x:0.015,y:0.99}];
   elements.push({type:'floor',label:'Floor',conf:floorConf,quad:fq,box:boxOf(fq),floorY:floorY/H});
 }
 var floorFrac=floorY>0?floorY/H:0.82;
 /* --- rectangle candidates from edge-projection peaks --- */
 var colE=new Float32Array(W),rowE=new Float32Array(H);
 for(y=0;y<H;y++)for(x=0;x<W;x++){colE[x]+=absGx[y*W+x];rowE[y]+=absGy[y*W+x]}
 function smooth(a,r){var o=new Float32Array(a.length);
   for(var j=0;j<a.length;j++){var s=0,n=0;for(var k=-r;k<=r;k++){var t=j+k;
     if(t>=0&&t<a.length){s+=a[t];n++}}o[j]=s/n}return o}
 colE=smooth(colE,2);rowE=smooth(rowE,2);
 function peaks(a,lo,hi,count,minDist){
   var idx=[];for(var j=lo;j<hi;j++)idx.push(j);
   idx.sort(function(p,q){return a[q]-a[p]});
   var out=[];
   for(var t=0;t<idx.length&&out.length<count;t++){
     var ok=true;
     for(var u=0;u<out.length;u++)if(Math.abs(idx[t]-out[u])<minDist)ok=false;
     if(ok)out.push(idx[t]);
   }
   return out.sort(function(p,q){return p-q});
 }
 var vLines=peaks(colE,Math.round(W*0.015),Math.round(W*0.985),28,Math.max(6,W*0.02));
 var hLines=peaks(rowE,Math.round(H*0.015),Math.round(H*0.985),28,Math.max(6,H*0.024));
 function borderScore(x0,y0,x1,y1){
   var bw=Math.max(2,W*0.012),bh=Math.max(2,H*0.012);
   var left=rectSum(iGx,x0-bw,y0,x0+bw,y1)/Math.max(1,(y1-y0)*bw*2);
   var right=rectSum(iGx,x1-bw,y0,x1+bw,y1)/Math.max(1,(y1-y0)*bw*2);
   var top=rectSum(iGy,x0,y0-bh,x1,y0+bh)/Math.max(1,(x1-x0)*bh*2);
   var bot=rectSum(iGy,x0,y1-bh,x1,y1+bh)/Math.max(1,(x1-x0)*bh*2);
   return{left:left,right:right,top:top,bottom:bot,
     mean:(left+right+top+bot)/4,min:Math.min(left,right,top,bot)};
 }
 var cands=[];
 for(var vi=0;vi<vLines.length;vi++)for(var vj=vi+1;vj<vLines.length;vj++)
  for(var hi=0;hi<hLines.length;hi++)for(var hj=hi+1;hj<hLines.length;hj++){
   var x0=vLines[vi],x1=vLines[vj],y0=hLines[hi],y1=hLines[hj];
   var w=x1-x0,h=y1-y0,wf=w/W,hf=h/H;
   if(wf<0.06||wf>0.92||hf<0.09||hf>0.96)continue;
   var aspect=w/Math.max(h,1);
   if(aspect<0.18||aspect>3.4)continue;
   var bs=borderScore(x0,y0,x1,y1);
   if(bs.mean<26||bs.min<7)continue;
   var inside=meanGray(x0+3,y0+3,x1-3,y1-3);
   var padX=w*0.16+4,padY=h*0.16+4;
   var ringArea=Math.max(1,(w+2*padX)*(h+2*padY)-w*h);
   var surround=(rectSum(iGray,x0-padX,y0-padY,x1+padX,y1+padY)-rectSum(iGray,x0,y0,x1,y1))/ringArea;
   var contrast=Math.abs(inside-surround);
   var texIn=rectSum(iMag,x0+3,y0+3,x1-3,y1-3)/Math.max(1,w*h);
   var meanSq=rectSum(iGraySq,x0+3,y0+3,x1-3,y1-3)/Math.max(1,w*h);
   var stdIn=Math.sqrt(Math.max(0,meanSq-inside*inside));
   var innerVert=rectSum(iGx,x0+w*0.18,y0+3,x1-w*0.18,y1-3)/Math.max(1,w*0.64*h);
   var rbMean=rectSum(iRb,x0+3,y0+3,x1-3,y1-3)/Math.max(1,w*h);
   var rbStd=Math.sqrt(Math.max(0,rectSum(iRbSq,x0+3,y0+3,x1-3,y1-3)/Math.max(1,w*h)-rbMean*rbMean));
   var topMean=meanGray(x0+3,y0+3,x1-3,y0+h*0.4),botMean=meanGray(x0+3,y1-h*0.4,x1-3,y1-3);
   cands.push({x0:x0,y0:y0,x1:x1,y1:y1,wf:wf,hf:hf,aspect:aspect,bs:bs,topBotDiff:Math.abs(topMean-botMean),
     inside:inside,surround:surround,contrast:contrast,tex:texIn,std:stdIn,innerVert:innerVert,rbStd:rbStd,rbMean:rbMean});
  }
 function iou(a,b){
   var x0=Math.max(a.x0,b.x0),y0=Math.max(a.y0,b.y0),
       x1=Math.min(a.x1,b.x1),y1=Math.min(a.y1,b.y1);
   if(x1<=x0||y1<=y0)return 0;
   var inter=(x1-x0)*(y1-y0);
   return inter/((a.x1-a.x0)*(a.y1-a.y0)+(b.x1-b.x0)*(b.y1-b.y0)-inter);
 }
 function pickBest(scoreFn,filter,used){
   var best=null,bestScore=-1;
   cands.forEach(function(c){
     if(filter&&!filter(c))return;
     for(var u=0;u<used.length;u++){
       var uu=used[u],ix=Math.max(0,Math.min(c.x1,uu.x1)-Math.max(c.x0,uu.x0)),
           iy=Math.max(0,Math.min(c.y1,uu.y1)-Math.max(c.y0,uu.y0));
       var contain=(ix*iy)/Math.max(1,Math.min((c.x1-c.x0)*(c.y1-c.y0),(uu.x1-uu.x0)*(uu.y1-uu.y0)));
       if(iou(c,uu)>0.30||contain>0.45)return;
     }
     var s=scoreFn(c);
     if(s>bestScore){bestScore=s;best=c}
   });
   return best?{c:best,score:bestScore}:null;
 }
 var usedCat=[];
 /* --- work categories: garage doors, window guards, gates, fences,
        rails, structural beams, spiral stairs (honest heuristics) --- */
 function barMetrics(c){
   if(c._bm)return c._bm;
   /* repeating vertical bars (pickets/balusters) + horizontal seams inside c */
   var vPeaks=0,lastV=-99,vStrength=0,vPos=[];
   for(var bx=Math.round(c.x0+3);bx<c.x1-3;bx+=2){
     var vm=rectSum(iGx,bx-1,c.y0+3,bx+1,c.y1-3)/Math.max(1,(c.y1-c.y0-6)*2);
     if(vm>42&&bx-lastV>Math.max(4,W*0.012)){vPeaks++;lastV=bx;vStrength+=vm;vPos.push(bx)}
   }
   var hPeaks=0,lastH=-99,hStrength=0;
   for(var by=Math.round(c.y0+3);by<c.y1-3;by+=2){
     var hm=rectSum(iGy,c.x0+3,by-1,c.x1-3,by+1)/Math.max(1,(c.x1-c.x0-6)*2);
     if(hm>42&&by-lastH>Math.max(4,H*0.018)){hPeaks++;lastH=by;hStrength+=hm}
   }
   var regular=0;
   if(vPos.length>=4){var gaps=[];for(var gi=1;gi<vPos.length;gi++)gaps.push(vPos[gi]-vPos[gi-1]);
     var gm=gaps.reduce(function(a,b){return a+b},0)/gaps.length;
     var gv=Math.sqrt(gaps.reduce(function(a,b){return a+(b-gm)*(b-gm)},0)/gaps.length);
     regular=gm>0?Math.max(0,1-gv/gm):0;}
   c._bm={vBars:vPeaks,hSeams:hPeaks,regular:regular,
     vAvg:vPeaks?vStrength/vPeaks:0,hAvg:hPeaks?hStrength/hPeaks:0};
   return c._bm;
 }
 /* --- open doors/windows + empty spaces that need filling ---
    A framed void is judged by what is NOT there: a strong frame around a
    dark or see-through-bright interior with little panel texture/seams.
    An open leaf/sash adds a split interior (one side void, one side panel),
    an off-centre seam, or a diagonal leaf edge. Weak evidence stays weak:
    confidence is shown and the user can delete/reclassify/type exact sizes. */
 function regionStats(x0,y0,x1,y1){
   x0=Math.max(0,x0);y0=Math.max(0,y0);x1=Math.min(W,x1);y1=Math.min(H,y1);
   var area=Math.max(1,(x1-x0)*(y1-y0));
   var mean=rectSum(iGray,x0,y0,x1,y1)/area;
   var meanSq=rectSum(iGraySq,x0,y0,x1,y1)/area;
   return{mean:mean,std:Math.sqrt(Math.max(0,meanSq-mean*mean)),
     tex:rectSum(iMag,x0,y0,x1,y1)/area};
 }
 function openMetrics(c){
   if(c._om)return c._om;
   var w=c.x1-c.x0,h=c.y1-c.y0,ix=w*0.07,iy=h*0.07;
   var whole=regionStats(c.x0+ix,c.y0+iy,c.x1-ix,c.y1-iy);
   var left=regionStats(c.x0+ix,c.y0+iy,c.x0+w*0.36,c.y1-iy);
   var right=regionStats(c.x1-w*0.36,c.y0+iy,c.x1-ix,c.y1-iy);
   var top=regionStats(c.x0+ix,c.y0+iy,c.x1-ix,c.y0+h*0.36);
   var bottom=regionStats(c.x0+ix,c.y1-h*0.36,c.x1-ix,c.y1-iy);
   var seamV=0,seamVAt=0.5,seamH=0,seamHAt=0.5,bx,by,v;
   for(bx=Math.round(c.x0+w*0.16);bx<c.x1-w*0.16;bx+=2){
     v=rectSum(iGx,bx-1,c.y0+iy,bx+1,c.y1-iy)/Math.max(1,(h-2*iy)*2);
     if(v>seamV){seamV=v;seamVAt=(bx-c.x0)/Math.max(1,w)}
   }
   for(by=Math.round(c.y0+h*0.16);by<c.y1-h*0.16;by+=2){
     v=rectSum(iGy,c.x0+ix,by-1,c.x1-ix,by+1)/Math.max(1,(w-2*ix)*2);
     if(v>seamH){seamH=v;seamHAt=(by-c.y0)/Math.max(1,h)}
   }
   var diag=0,samples=0;
   for(by=Math.round(c.y0+iy);by<c.y1-iy;by+=2)for(bx=Math.round(c.x0+ix);bx<c.x1-ix;bx+=2){
     samples++;
     var pp=by*W+bx;
     if(mag[pp]>125&&Math.abs(gx[pp])>52&&Math.abs(gy[pp])>52)diag++;
   }
   function contV(xx){var hits=0,n=0;for(var yy=Math.round(c.y0+iy);yy<c.y1-iy;yy+=2){n++;
     if(Math.max(Math.abs(gx[yy*W+sceneClamp(xx-1,1,W-2)]),Math.abs(gx[yy*W+sceneClamp(xx,1,W-2)]),Math.abs(gx[yy*W+sceneClamp(xx+1,1,W-2)]))>72)hits++}
     return n?hits/n:0}
   function contVRange(xx,yA,yB){var hits=0,n=0;for(var yy=Math.round(yA);yy<yB;yy+=2){n++;
     if(Math.max(Math.abs(gx[yy*W+sceneClamp(xx-1,1,W-2)]),Math.abs(gx[yy*W+sceneClamp(xx,1,W-2)]),Math.abs(gx[yy*W+sceneClamp(xx+1,1,W-2)]))>72)hits++}
     return n?hits/n:0}
   function contH(yy){var hits=0,n=0;for(var xx=Math.round(c.x0+ix);xx<c.x1-ix;xx+=2){n++;
     if(Math.max(Math.abs(gy[sceneClamp(yy-1,1,H-2)*W+xx]),Math.abs(gy[sceneClamp(yy,1,H-2)*W+xx]),Math.abs(gy[sceneClamp(yy+1,1,H-2)*W+xx]))>72)hits++}
     return n?hits/n:0}
   c._om={whole:whole,left:left,right:right,top:top,bottom:bottom,
     contL:contV(Math.round(c.x0)),contR:contV(Math.round(c.x1)),
     contT:contH(Math.round(c.y0)),contB:contH(Math.round(c.y1)),
     contLBot:contVRange(Math.round(c.x0),c.y1-(c.y1-c.y0)*0.34,c.y1-iy),
     contRBot:contVRange(Math.round(c.x1),c.y1-(c.y1-c.y0)*0.34,c.y1-iy),
     sideDiff:Math.abs(left.mean-right.mean),vertDiff:Math.abs(top.mean-bottom.mean),
     seamV:seamV,seamVAt:seamVAt,seamH:seamH,seamHAt:seamHAt,
     diagDensity:samples?diag/samples:0,bars:barMetrics(c)};
   return c._om;
 }
 function classifyOpenCandidate(c){
   var om=openMetrics(c),bottom=c.y1/H;
   var frameSideTop=Math.min(c.bs.left,c.bs.right,c.bs.top);
   var frameAll=c.bs.min;
   var darkVoid=c.surround-c.inside,brightVoid=c.inside-c.surround;
   var extremeDark=c.inside<60&&darkVoid>24;
   var seeThrough=brightVoid>34;
   var garageLike=c.wf>=0.48&&c.aspect>=1.45&&om.bars.hSeams>=3;
   if(garageLike&&!extremeDark)return null;
   var split=Math.max(om.sideDiff,om.vertDiff);
   var oneSideVoid=Math.min(om.left.mean,om.right.mean,om.top.mean,om.bottom.mean)<62||
     Math.max(om.left.mean,om.right.mean,om.top.mean,om.bottom.mean)>c.surround+34;
   var frameCont=Math.min(om.contL,om.contR,om.contT);
   var panelBars=om.bars.vBars>=4&&om.bars.hSeams>=1;
   var lowPanel=sceneClamp(1-Math.max(0,om.bars.vBars-2)/7,0,1);
   var lowTex=sceneClamp(1-Math.max(0,om.whole.tex-18)/52,0,1);
   var lowStd=sceneClamp(1-Math.max(0,om.whole.std-20)/58,0,1);
   var voidScore=Math.max(sceneClamp((darkVoid-10)/58,0,1),sceneClamp((brightVoid-12)/62,0,1));
   var frameScore=sceneClamp(frameSideTop/72,0,1);
   var doorGeom=c.hf>=0.27&&c.wf>=0.10&&c.wf<=0.46&&c.aspect>=0.22&&c.aspect<=0.92&&bottom>=floorFrac-0.17;
   var windowGeom=c.hf>=0.12&&c.hf<=0.68&&c.wf>=0.11&&c.wf<=0.58&&c.aspect>=0.35&&c.aspect<=2.4&&bottom<floorFrac+0.04;
   var wideGeom=c.wf>=0.26&&c.hf>=0.17&&c.aspect>1.08&&bottom>=floorFrac-0.15;
   var genericGeom=c.wf>=0.105&&c.hf>=0.14&&c.aspect>=0.25&&c.aspect<=3.1;
   if(!genericGeom||frameSideTop<15||frameCont<0.50||panelBars)return null;
   var leafEvidence=(om.sideDiff>24&&oneSideVoid)||om.diagDensity>0.028||
     (om.seamV>58&&Math.abs(om.seamVAt-0.5)>0.13&&oneSideVoid);
   var sashEvidence=(split>30&&oneSideVoid)||
     (Math.max(om.seamV,om.seamH)>62&&split>20&&oneSideVoid);
   var uniformVoid=(extremeDark||seeThrough)&&om.whole.tex<34&&om.whole.std<36&&split<30;
   var score=frameScore*54+voidScore*58+lowTex*24+lowStd*16+lowPanel*16+c.wf*c.hf*86+
     Math.min(28,split*0.32)+Math.min(22,om.diagDensity*420)+
     Math.min(18,Math.max(om.seamV,om.seamH)*0.14);
   var out=null;
   if(doorGeom&&om.vertDiff<62&&Math.min(om.contLBot,om.contRBot)>0.24&&(extremeDark||seeThrough||(leafEvidence&&darkVoid>8))){
     out={state:leafEvidence?'open-door':'empty-doorway',
       label:leafEvidence?'Open Doorway — needs a door':'Empty Doorway — needs a door',
       fill:'door',score:score+34};
   }else if(windowGeom&&bottom<floorFrac-0.02&&sashEvidence&&(extremeDark||seeThrough||oneSideVoid)){
     out={state:'open-window',label:'Open Window — needs a window',fill:'window',score:score+32};
   }else if(windowGeom&&bottom<floorFrac-0.02&&uniformVoid&&frameAll>15){
     out={state:'empty-window',label:'Empty Window Frame — needs a window',fill:'window',score:score+26};
   }else if((wideGeom||genericGeom)&&uniformVoid&&frameSideTop>18){
     var fillDoor=bottom>=floorFrac-0.08&&c.hf>=0.30;
     out={state:wideGeom&&bottom>=floorFrac-0.10?'missing-gate-space':'empty-opening',
       label:'Empty Opening — fits a door/window',fill:fillDoor?'door':'window',score:score+20};
   }
   if(!out)return null;
   out.conf=Math.round(sceneClamp(38+(out.score-112)*0.34,40,93));
   out.metrics=om;
   return out;
 }
 for(var on2=0;on2<4;on2++){
   var openSpacePick=pickBest(function(c){
     var cl=classifyOpenCandidate(c);
     return cl?cl.score:-1;
   },function(c){
     if(!classifyOpenCandidate(c))return false;
     /* one void, one box: no overlapping duplicates of the same space */
     for(var oi=0;oi<usedCat.length;oi++){
       var ou=usedCat[oi];if(ou._type!=='open-space')continue;
       var oix=Math.max(0,Math.min(c.x1,ou.x1)-Math.max(c.x0,ou.x0));
       var oiy=Math.max(0,Math.min(c.y1,ou.y1)-Math.max(c.y0,ou.y0));
       var smaller=Math.min((c.x1-c.x0)*(c.y1-c.y0),(ou.x1-ou.x0)*(ou.y1-ou.y0));
       if(smaller>0&&(oix*oiy)/smaller>0.25)return false;
     }
     return true;
   },usedCat);
   if(!openSpacePick||openSpacePick.score<112)break;
   var opc=openSpacePick.c,opCl=classifyOpenCandidate(opc);
   opc._type='open-space';usedCat.push(opc);
   var opq=quad(opc.x0,opc.y0,opc.x1,opc.y1);
   elements.push({type:'open-space',label:opCl.label,baseLabel:opCl.label,
     conf:opCl.conf,quad:opq,box:boxOf(opq),openState:opCl.state,needsFill:true,
     fillRecommended:opCl.fill,fillChoice:null,
     where:opc.x0/W<0.34?'on the left':(opc.x1/W>0.66?'on the right':'in the middle')});
 }
 /* garage doors: very wide, bottom at driveway/floor, horizontal panel seams */
 for(var gn2=0;gn2<2;gn2++){
   var garPick=pickBest(function(c){
     var bm=barMetrics(c);
     return Math.min(90,c.bs.mean)*0.5+Math.min(90,c.bs.min)*0.7+c.wf*70+bm.hSeams*22+
       (1-Math.min(1,Math.abs(c.y1/H-floorFrac)/0.25))*40-Math.max(0,c.tex-55)*0.5;
   },function(c){
     if(!(c.wf>=0.48&&c.hf>=0.30&&c.hf<=0.82&&c.aspect>=1.45&&
       c.y1/H>=floorFrac-0.10&&c.std<42))return false;
     var bm=barMetrics(c);return bm.hSeams>=3&&bm.vBars<=9},usedCat);
   if(!garPick||garPick.score<185)break;
   var gc=garPick.c;gc._type='garage-door';usedCat.push(gc);var gq=quad(gc.x0,gc.y0,gc.x1,gc.y1);
   elements.push({type:'garage-door',label:'Garage Door',
     conf:Math.round(sceneClamp(45+(garPick.score-185)*0.22,48,90)),
     quad:gq,box:boxOf(gq),
     where:gc.x0/W<0.34?'on the left':(gc.x1/W>0.66?'on the right':'in the middle')});
 }
 /* fences: wide run of repeating vertical pickets with top/bottom rails */
 for(var fn=0;fn<2;fn++){
   var fencePick=pickBest(function(c){
     var bm=barMetrics(c);
     return Math.min(90,c.bs.mean)*0.45+bm.vBars*11+c.wf*55+bm.hSeams*10-Math.max(0,c.tex-65)*0.4;
   },function(c){
     if(!(c.wf>=0.32&&c.hf>=0.10&&c.hf<=0.52&&c.aspect>=1.35&&c.y1/H>=floorFrac-0.14))return false;
     var bm=barMetrics(c);return bm.vBars>=5&&bm.regular>0.42},usedCat);
   if(!fencePick||fencePick.score<132)break;
   var fc=fencePick.c;fc._type='fence';usedCat.push(fc);var fq2=quad(fc.x0,fc.y0,fc.x1,fc.y1);
   elements.push({type:'fence',label:'Fence',
     conf:Math.round(sceneClamp(44+(fencePick.score-132)*0.25,47,89)),
     quad:fq2,box:boxOf(fq2)});
 }
 /* rails: long top rail with balusters (porch/deck/balcony railing run) */
 for(var rn=0;rn<2;rn++){
   var railPick=pickBest(function(c){
     var bm=barMetrics(c);
     var topStrong=rectSum(iGy,c.x0,c.y0-2,c.x1,c.y0+3)/Math.max(1,(c.x1-c.x0)*5);
     return Math.min(90,topStrong)*0.7+bm.vBars*10+c.wf*48-Math.max(0,c.tex-65)*0.4;
   },function(c){
     if(!(c.wf>=0.28&&c.hf>=0.07&&c.hf<=0.44&&c.aspect>=1.7))return false;
     var bm2=barMetrics(c);return bm2.vBars>=4&&bm2.regular>0.55},usedCat);
   if(!railPick||railPick.score<142)break;
   var rc=railPick.c;rc._type='rail';usedCat.push(rc);var rq=quad(rc.x0,rc.y0,rc.x1,rc.y1);
   elements.push({type:'rail',label:'Rail',
     conf:Math.round(sceneClamp(43+(railPick.score-142)*0.25,46,88)),
     quad:rq,box:boxOf(rq)});
 }
 /* structural support beams: long straight steel member + vertical supports */
 (function(){
   var bestBeam=null;
   for(var by2=Math.round(H*0.06);by2<Math.round(H*0.9);by2+=2){
     var runStart=-1,gap=0;
     for(var bx2=2;bx2<W-2;bx2++){
       var strong=mag[by2*W+bx2]>120;
       if(strong){if(runStart<0)runStart=bx2;gap=0}
       else if(runStart>=0){gap++;if(gap>Math.max(4,W*0.025)){
         var runEnd=bx2-gap;
         if(runEnd-runStart>W*0.42){
           /* vertical supports near the ends, going down */
           function supportAt(sx){
             var best=0;
             for(var off=-14;off<=14;off+=2){
               var hits=0,total=0,cx3=sceneClamp(sx+off,1,W-2);
               for(var sy=by2;sy<Math.min(H-2,by2+H*0.55);sy+=2){total++;
                 if(mag[sy*W+cx3]>100)hits++}
               if(total)best=Math.max(best,hits/total);
             }
             return best;
           }
           var supL=supportAt(runStart+3),supR=supportAt(runEnd-3);
           var score=(runEnd-runStart)/W*90+(supL+supR)*55;
           var texBelow=rectSum(iMag,runStart+6,by2+6,runEnd-6,Math.min(H,by2+H*0.42))/Math.max(1,(runEnd-runStart-12)*H*0.42);
           if(supL>0.28&&supR>0.28&&texBelow<30&&(!bestBeam||score>bestBeam.score))
             bestBeam={x0:runStart,x1:runEnd,y:by2,score:score,sup:supL+supR};
         }
         runStart=-1;gap=0;}}
     }
   }
   if(bestBeam&&bestBeam.score>92){
     var bbY1=Math.min(H*0.99,Math.max(floorFrac*H,bestBeam.y+H*0.30));
     var bq=quad(bestBeam.x0,Math.max(0,bestBeam.y-H*0.035),bestBeam.x1,bbY1);
     elements.push({type:'beam',label:'Structural Support Beam',
       conf:Math.round(sceneClamp(42+(bestBeam.score-92)*0.5,46,88)),
       quad:bq,box:boxOf(bq)});
   }
 })();
 /* spiral stairs: center pole + radiating treads + curved/helical rail */
 (function(){
   var bestSpiral=null;
   for(var px4=Math.round(W*0.14);px4<W*0.86;px4+=3){
     var topHit=-1,botHit=-1,hits=0,total=0;
     for(var py4=Math.round(H*0.08);py4<H*0.97;py4+=2){
       total++;
       var nearPole=Math.max(Math.abs(gx[py4*W+px4]),Math.abs(gx[py4*W+sceneClamp(px4-2,1,W-2)]),Math.abs(gx[py4*W+sceneClamp(px4+2,1,W-2)]));
       if(nearPole>85){hits++;if(topHit<0)topHit=py4;botHit=py4}
     }
     if(topHit<0||botHit-topHit<H*0.42)continue;
     var poleCont=hits/Math.max(1,total);
     if(poleCont<0.42)continue;
     /* diagonal/radiating edge pixels + angular spread around the pole */
     var diag=0,angBins={},arcPts=0;
     for(var yy2=topHit;yy2<botHit;yy2+=2)for(var xx2=2;xx2<W-2;xx2+=2){
       var dx2=xx2-px4;if(Math.abs(dx2)<W*0.035||Math.abs(dx2)>W*0.44)continue;
       var p2=yy2*W+xx2;
       if(mag[p2]>135&&Math.abs(gx[p2])>55&&Math.abs(gy[p2])>55){
         diag++;
         var bin=Math.round(Math.atan2(yy2-(topHit+botHit)/2,dx2)*180/Math.PI/18);
         angBins[bin]=1;
       }
       if(mag[p2]>150)arcPts++;
     }
     var angCount=Object.keys(angBins).length;
     var score=poleCont*90+Math.min(70,diag*0.16)+angCount*7;
     if(diag>=125&&angCount>=10&&(!bestSpiral||score>bestSpiral.score))
       bestSpiral={x:px4,top:topHit,bot:botHit,score:score,diag:diag,ang:angCount};
   }
   if(bestSpiral&&bestSpiral.score>180){
     var radX=W*0.34;
     var sq2=quad(sceneClamp(bestSpiral.x-radX,0,W),Math.max(0,bestSpiral.top-H*0.06),
                  sceneClamp(bestSpiral.x+radX,0,W),Math.min(H,bestSpiral.bot+H*0.03));
     elements.push({type:'spiral',label:'Spiral Stairs',
       conf:Math.round(sceneClamp(42+(bestSpiral.score-180)*0.4,46,88)),
       quad:sq2,box:boxOf(sq2),stepCount:12,subtype:'spiral'});
   }
 })();
 var usedRects=usedCat.slice();
 for(var dn=0;dn<3;dn++){
 var doorPick=pickBest(function(c){
   var aspectFit=1-Math.min(1,Math.abs(c.aspect-0.46)/0.34);
   var floorFit=1-Math.min(1,Math.abs(c.y1/H-floorFrac)/0.30);
   var tallFit=sceneClamp(c.hf/0.50,0,1);
   var doorBorder=(c.bs.left+c.bs.right+c.bs.top)/3;
   var doorMin=Math.min(c.bs.left,c.bs.right,c.bs.top);
   return Math.min(90,doorBorder)*0.55+Math.min(90,doorMin)*0.8+aspectFit*46+floorFit*72+tallFit*26-
     Math.min(30,c.contrast*0.55)+sceneClamp((c.surround-c.inside)/60,-1,1)*34+sceneClamp(c.rbMean/40,-1,1)*20-Math.max(0,c.tex-32)*0.85-
     Math.max(0,c.std-24)*2.4-Math.max(0,c.innerVert-14)*0.9-
     Math.max(0,c.rbStd-16)*1.6-Math.max(0,c.topBotDiff-28)*1.35;
 },function(c){return c.hf>=0.20&&c.wf>=0.07&&c.wf<=0.46&&c.aspect>=0.24&&c.aspect<=0.82&&c.y1/H>0.52&&c.y1/H>=floorFrac-0.14},usedRects);
 if(!doorPick||doorPick.score<=(dn===0?95:118))break;
   var dc=doorPick.c;dc._type='door';usedRects.push(dc);
   var dConf=Math.round(sceneClamp(42+(doorPick.score-95)*0.30,45,95));
   var dq=quad(dc.x0,dc.y0,dc.x1,dc.y1);
   var midY0=dc.y0+(dc.y1-dc.y0)*0.42,midY1=dc.y0+(dc.y1-dc.y0)*0.62;
   var leftBlob=rectSum(iMag,dc.x0+3,midY0,dc.x0+(dc.x1-dc.x0)*0.24,midY1);
   var rightBlob=rectSum(iMag,dc.x1-(dc.x1-dc.x0)*0.24,midY0,dc.x1-3,midY1);
   var dOpen=classifyOpenCandidate(dc);
   var dOpenState=(dOpen&&(dOpen.state==='open-door'||dOpen.state==='empty-doorway'))?dOpen.state:null;
   elements.push({type:'door',label:'Door',conf:dConf,quad:dq,box:boxOf(dq),
     openState:dOpenState,needsFill:!!dOpenState,
     fillRecommended:dOpenState?'door':null,fillChoice:null,
     knobSide:rightBlob>=leftBlob?'right':'left',
     where:dc.x0/W<0.34?'on the left':(dc.x1/W>0.66?'on the right':'in the middle')});
 }
 for(var wn=0;wn<4;wn++){
   var winPick=pickBest(function(c){
     var bright=sceneClamp((c.inside-c.surround)/70,-0.6,1);
     var aspectFit=1-Math.min(1,Math.abs(Math.log(c.aspect/0.95))/1.1);
     return Math.min(90,c.bs.mean)*0.6+Math.min(90,c.bs.min)*0.9+bright*42+aspectFit*30+
       Math.min(26,c.contrast*0.5)-Math.max(0,c.tex-45)*0.6-Math.max(0,c.std-42)*0.8-Math.max(0,c.rbStd-26)*0.9;
   },function(c){return c.hf>=0.13&&c.hf<=0.62&&c.wf>=0.09&&c.wf<=0.55&&
     c.aspect>=0.42&&c.aspect<=2.1&&c.y1/H<floorFrac+0.06},usedRects);
   if(!winPick||winPick.score<92+wn*20)break;
   var wc=winPick.c;wc._type='window';usedRects.push(wc);
   var wq=quad(wc.x0,wc.y0,wc.x1,wc.y1);
   var wOpen=classifyOpenCandidate(wc);
   var wOpenState=(wOpen&&(wOpen.state==='open-window'||wOpen.state==='empty-window'))?wOpen.state:null;
   elements.push({type:'window',label:'Window',
     conf:Math.round(sceneClamp(42+(winPick.score-92)*0.30,45,94)),
     quad:wq,box:boxOf(wq),openState:wOpenState,needsFill:!!wOpenState,
     fillRecommended:wOpenState?'window':null,fillChoice:null,
     where:wc.x0/W<0.34?'on the left':(wc.x1/W>0.66?'on the right':'in the middle')});
 }
 /* gates: framed panel(s) standing in a fence line / driveway, bars inside */
 for(var gt=0;gt<2;gt++){
   var gatePick=pickBest(function(c){
     var bm=barMetrics(c);
     var seam=rectSum(iGx,(c.x0+c.x1)/2-2,c.y0+3,(c.x0+c.x1)/2+2,c.y1-3)/Math.max(1,(c.y1-c.y0)*4);
     return Math.min(90,c.bs.mean)*0.55+Math.min(90,c.bs.min)*0.8+bm.vBars*9+
       Math.min(40,seam*0.5)+(1-Math.min(1,Math.abs(c.y1/H-floorFrac)/0.3))*34-Math.max(0,c.tex-60)*0.5;
   },function(c){
     if(!(c.wf>=0.10&&c.wf<=0.72&&c.hf>=0.18&&c.hf<=0.82&&c.aspect>=0.42&&c.aspect<=2.7&&
       c.y1/H>=floorFrac-0.09))return false;
     return barMetrics(c).vBars>=3},usedRects);
   if(!gatePick||gatePick.score<138)break;
   var gtc=gatePick.c;gtc._type='gate';usedRects.push(gtc);var gtq=quad(gtc.x0,gtc.y0,gtc.x1,gtc.y1);
   elements.push({type:'gate',label:'Gate',
     conf:Math.round(sceneClamp(44+(gatePick.score-138)*0.25,47,89)),
     quad:gtq,box:boxOf(gtq),
     where:gtc.x0/W<0.34?'on the left':(gtc.x1/W>0.66?'on the right':'in the middle')});
 }
 /* window guards: bright window rectangle with a grid of bars over it */
 for(var wg=0;wg<3;wg++){
   var guardPick=pickBest(function(c){
     var bm=barMetrics(c);
     return Math.min(90,c.bs.mean)*0.5+Math.min(90,c.bs.min)*0.7+bm.vBars*10+bm.hSeams*14+
       Math.max(0,c.inside-c.surround)*0.5-Math.max(0,c.tex-75)*0.4;
   },function(c){
     if(!(c.hf>=0.13&&c.hf<=0.65&&c.wf>=0.09&&c.wf<=0.58&&c.aspect>=0.42&&c.aspect<=2.2&&
       c.y1/H<floorFrac-0.03&&(c.inside>c.surround+12||c.y1/H<floorFrac-0.10)))return false;
     var bm=barMetrics(c);return bm.vBars>=3&&bm.hSeams>=1},usedRects.filter(function(r){return r._type!=='window'}));
   if(!guardPick||guardPick.score<128)break;
   var wgc=guardPick.c;wgc._type='window-guard';usedRects.push(wgc);var wgq=quad(wgc.x0,wgc.y0,wgc.x1,wgc.y1);
   elements.push({type:'window-guard',label:'Window Guard',
     conf:Math.round(sceneClamp(44+(guardPick.score-128)*0.25,47,90)),
     quad:wgq,box:boxOf(wgq),
     where:wgc.x0/W<0.34?'on the left':(wgc.x1/W>0.66?'on the right':'in the middle')});
 }
 var openPick=pickBest(function(c){
   return c.bs.mean*0.5+c.bs.min*0.7+c.wf*55+c.hf*35;
 },function(c){return c.wf>=0.30&&c.hf>=0.22},usedRects);
 if(openPick&&openPick.score>105){
   var oc=openPick.c;usedRects.push(oc);var oq=quad(oc.x0,oc.y0,oc.x1,oc.y1);
   elements.push({type:'opening',label:'Opening',
     conf:Math.round(sceneClamp(40+(openPick.score-105)*0.28,42,92)),
     quad:oq,box:boxOf(oq)});
 }
 /* --- stairs: diagonal line voting + repeating tread edges --- */
 var stair=null,angles=[];
 for(var ad=24;ad<=42;ad+=3){angles.push(ad);angles.push(-ad)}
 angles.forEach(function(deg){
   var m=Math.tan(deg*Math.PI/180),bins={};
   for(var yy=2;yy<H-2;yy+=3)for(var xx=2;xx<W-2;xx+=3){
     var e=mag[yy*W+xx];
     if(e<150)continue;
     var cbin=Math.round((yy-m*xx)/5);
     var b=bins[cbin]||(bins[cbin]={v:0,minX:xx,maxX:xx,n:0});
     b.v+=e;b.n++;if(xx<b.minX)b.minX=xx;if(xx>b.maxX)b.maxX=xx;
   }
   Object.keys(bins).forEach(function(k){
     var b=bins[k],span=b.maxX-b.minX;
     if(span<W*0.26)return;
     var density=b.v/Math.max(1,span);
     var yA=m*b.minX+(+k)*5,yB=m*b.maxX+(+k)*5;
     var topY=Math.min(yA,yB),botY=Math.max(yA,yB);
     var treadRows=0,lastRow=-99;
     for(var ry=Math.max(2,Math.round(topY));ry<Math.min(H-2,botY+H*0.12);ry++){
       var rowSum=rectSum(iGy,b.minX,ry-1,b.maxX,ry+1)/Math.max(1,span*2);
       if(rowSum>34&&ry-lastRow>H*0.035){treadRows++;lastRow=ry}
     }
     var contHits=0,contN=40;
     for(var ci=0;ci<=contN;ci++){
       var cxx=Math.round(b.minX+span*ci/contN),cyy=Math.round(m*cxx+(+k)*5),hit=false;
       for(var dy=-3;dy<=3&&!hit;dy++)for(var dx=-3;dx<=3;dx++){
         var px2=cxx+dx,py2=cyy+dy;
         if(px2>=0&&px2<W&&py2>=0&&py2<H&&mag[py2*W+px2]>130){hit=true;break}
       }
       if(hit)contHits++;
     }
     var continuity=contHits/(contN+1);
     var score=(density*0.55+span/W*46+treadRows*9)*(0.45+continuity);
     var lowEndY=Math.max(yA,yB);
     if(treadRows>=4&&continuity>=0.30&&lowEndY>H*(floorFrac-0.28)&&(!stair||score>stair.score)){
       stair={deg:deg,m:m,c:(+k)*5,x0:b.minX,x1:b.maxX,score:score,treads:treadRows};
     }
   });
 });
 var catExplainsStair=elements.some(function(e){
   return ['open-space','door','window','fence','rail','gate','garage-door','beam','window-guard','spiral'].indexOf(e.type)>-1&&e.conf>=55;});
 if(stair&&!catExplainsStair&&stair.score>78&&Math.round(sceneClamp(40+(stair.score-78)*0.42,45,93))>=55){
   var sy0=stair.m*stair.x0+stair.c,sy1=stair.m*stair.x1+stair.c,lift=H*0.24;
   var sq=[{x:stair.x0/W,y:(sy0-lift)/H},{x:stair.x1/W,y:(sy1-lift)/H},
           {x:stair.x1/W,y:sy1/H},{x:stair.x0/W,y:sy0/H}];
   sq=sq.map(function(p){return{x:sceneClamp(p.x,0.01,0.99),y:sceneClamp(p.y,0.01,0.99)}});
   elements.push({type:'stairs',label:((stair.treads<=6||Math.abs(sy1-sy0)<H*0.38)?'Steps':'Stairs'),subtype:((stair.treads<=6||Math.abs(sy1-sy0)<H*0.38)?'porch':'full'),stepCount:stair.treads,
     conf:Math.round(sceneClamp(40+(stair.score-78)*0.42,45,93)),
     quad:sq,box:boxOf(sq),angle:Math.abs(stair.deg),treads:stair.treads,
     slopeLine:[{x:stair.x0/W,y:sceneClamp(sy0/H,0,1)},{x:stair.x1/W,y:sceneClamp(sy1/H,0,1)}]});
 }
 /* porch steps: repeating horizontal tread edges in lower half (short run) */
 var hasStairEl=elements.some(function(e){return e.type==='stairs'});
 if(!hasStairEl&&!catExplainsStair){
   var treadRuns=[];
   for(var py=Math.round(H*0.42);py<Math.round(H*0.97);py+=2){
     var runStart=-1,gap=0;
     for(var px3=2;px3<W-2;px3++){
       var strong=Math.abs(gy[py*W+px3])>95;
       if(strong){if(runStart<0)runStart=px3;gap=0}
       else if(runStart>=0){gap++;if(gap>Math.max(4,W*0.02)){
         if(px3-gap-runStart>W*0.16)treadRuns.push({y:py,x0:runStart,x1:px3-gap});
         runStart=-1;gap=0;}}
     }
     if(runStart>=0&&W-2-runStart>W*0.16)treadRuns.push({y:py,x0:runStart,x1:W-2});
   }
   var bestSteps=null;
   treadRuns.forEach(function(r){
     var group=treadRuns.filter(function(o){
       var overlap=Math.min(r.x1,o.x1)-Math.max(r.x0,o.x0);
       return overlap>Math.min(r.x1-r.x0,o.x1-o.x0)*0.55;});
     var rows=[];group.sort(function(a,b){return a.y-b.y}).forEach(function(o){
       if(!rows.length||o.y-rows[rows.length-1].y>H*0.028)rows.push(o);});
     if(rows.length>=2&&rows.length<=8){
       var top=rows[0],bot=rows[rows.length-1];
       var spanY=bot.y-top.y,spanX=Math.max.apply(null,rows.map(function(o){return o.x1}))-Math.min.apply(null,rows.map(function(o){return o.x0}));
       if(spanY>H*0.05&&spanY<H*0.55&&(!bestSteps||rows.length>bestSteps.rows.length))
         bestSteps={rows:rows,top:top,bot:bot,spanX:spanX};
     }
   });
   if(bestSteps){
     var bx0=Math.min.apply(null,bestSteps.rows.map(function(o){return o.x0}));
     var bx1=Math.max.apply(null,bestSteps.rows.map(function(o){return o.x1}));
     var by0=Math.max(0,bestSteps.top.y-H*0.05),by1=Math.min(H,bestSteps.bot.y+H*0.045);
     var pq=quad(bx0,by0,bx1,by1);
     var pAng=Math.round(Math.atan2(by1-by0,Math.max(1,bx1-bx0))*180/Math.PI);
     elements.push({type:'stairs',label:'Steps',subtype:'porch',stepCount:bestSteps.rows.length,
       conf:Math.round(sceneClamp(52+bestSteps.rows.length*7,55,84)),
       quad:pq,box:boxOf(pq),angle:sceneClamp(pAng,12,45),treads:bestSteps.rows.length,
       slopeLine:[{x:bx0/W,y:by1/H},{x:bx1/W,y:by0/H}]});
   }
 }
 /* strong stairs explain away door/window-shaped stair blocks */
 var stairEl=null;
 elements.forEach(function(e){if(e.type==='stairs')stairEl=e});
 if(stairEl&&stairEl.conf>=62){
   elements=elements.filter(function(e){
     if(e.type!=='door'&&e.type!=='window'&&e.type!=='opening')return true;
     if(e.conf>=86)return true;
     var a={x0:e.box.x0*W,y0:e.box.y0*H,x1:e.box.x1*W,y1:e.box.y1*H};
     var b={x0:stairEl.box.x0*W,y0:stairEl.box.y0*H,x1:stairEl.box.x1*W,y1:stairEl.box.y1*H};
     var ix0=Math.max(a.x0,b.x0),iy0=Math.max(a.y0,b.y0),
         ix1=Math.min(a.x1,b.x1),iy1=Math.min(a.y1,b.y1);
     var inter=Math.max(0,ix1-ix0)*Math.max(0,iy1-iy0);
     var elemArea=Math.max(1,(a.x1-a.x0)*(a.y1-a.y0));
     return inter/elemArea<=0.15;
   });
 }

 /* --- wall: large low-texture plane above the floor --- */
 var cols=18,rowsG=14,cellW=W/cols,cellH=H/rowsG,wallCells=[];
 for(var gy2=0;gy2<rowsG;gy2++)for(var gx2=0;gx2<cols;gx2++){
   var cx0=gx2*cellW,cy0=gy2*cellH;
   if(cy0+cellH>floorFrac*H+2)continue;
   var tex=rectSum(iMag,cx0,cy0,cx0+cellW,cy0+cellH)/(cellW*cellH);
   var insideUsed=false;
   usedRects.forEach(function(r){
     if(cx0+cellW/2>r.x0&&cx0+cellW/2<r.x1&&cy0+cellH/2>r.y0&&cy0+cellH/2<r.y1)insideUsed=true;
   });
   if(tex<26&&!insideUsed)wallCells.push({x:gx2,y:gy2,tex:tex});
 }
 if(wallCells.length>=14){
   var minGX=99,maxGX=-1,minGY=99,maxGY=-1,texSum=0;
   wallCells.forEach(function(c){
     minGX=Math.min(minGX,c.x);maxGX=Math.max(maxGX,c.x);
     minGY=Math.min(minGY,c.y);maxGY=Math.max(maxGY,c.y);texSum+=c.tex;
   });
   var wx0=minGX*cellW,wx1=(maxGX+1)*cellW;
   var wy0=minGY*cellH,wy1=Math.min(floorFrac*H,(maxGY+1)*cellH);
   if(wx1-wx0>W*0.34&&wy1-wy0>H*0.20){
     var wq2=quad(wx0,wy0,wx1,Math.max(wy1,floorFrac*H));
     var cover=wallCells.length/(cols*rowsG);
     elements.push({type:'wall',label:'Wall',
       conf:Math.round(sceneClamp(46+cover*85-(texSum/wallCells.length)*0.5,45,92)),
       quad:wq2,box:boxOf(wq2),floorY:floorFrac});
   }
 }
 elements.sort(function(a,b){return b.conf-a.conf});
 return{elements:elements,floorY:floorFrac,floorConf:floorConf};
}
/* scene:end */

var SCENE_COLORS={area:'#ed1c24','open-space':'#7ee2a0',door:'#ffb347',wall:'#4da3ff',floor:'#c98a4b',window:'#7fd4ff',stairs:'#e33b3b',opening:'#7ee2a0',rail:'#3fae5a',fence:'#9b7bff','window-guard':'#35d0ba',gate:'#ff8a5c',spiral:'#ff5ca8',beam:'#ffd23f','garage-door':'#6ee7ff'};
function sceneMsg(t){setSymbolMsg($('sceneMsg'),t)}
function sceneMsgText(){var el=$('sceneMsg');return el?el.textContent:''}
function ppiNow(){
 var calIn=parseFloat($('calInches').value)||12;
 return S.pts.cal.length===2?pxDist(S.pts.cal[0],S.pts.cal[1])/calIn:0;
}
function quadEdgeInches(q,ppi){
 if(!ppi||!S.img)return{w:0,h:0};
 return{w:pxDist(q[0],q[1])/ppi,h:pxDist(q[0],q[3])/ppi};
}
/* Pure: what the scanner may arrange on its own. Open spaces to fill come
   first, then doors/windows/gates/fences/guards/garage/beams. Rails, stairs
   and spiral stairs are deliberately absent: only assumed when asked. */
function autoArrangeCandidate(elements){
 var order=['open-space','door','window','gate','fence','window-guard','garage-door','beam','opening'];
 for(var oi=0;oi<order.length;oi++){
  var best=null;
  (elements||[]).forEach(function(e){
   if(e.type===order[oi]&&e.conf>=55&&(!best||e.conf>best.conf))best=e;
  });
  if(best)return best;
 }
 return null;
}
function analyzePhoto(auto){
 if(!S.img){sceneMsg('📷 first');return null}
 var W=320,H=Math.max(80,Math.round(320*S.img.naturalHeight/S.img.naturalWidth));
 var c=document.createElement('canvas');c.width=W;c.height=H;
 var x=c.getContext('2d');x.drawImage(S.img,0,0,W,H);
 var px;
 try{px=x.getImageData(0,0,W,H).data}
 catch(e){sceneMsg('✕ 🔍 📏');return null}
 var res=sceneAnalyzePixels(px,W,H);
 var keepFree=(S.scene?S.scene.elements:[]).filter(function(e){return e.freehand});
 var userEditType=S.editType,userSelEl=selectedEl();
 S.scene=res;
 keepFree.forEach(function(e){res.elements.push(e)});
 /* Detection never selects/changes category or design. Preserve the
    user's locked choice; detected shapes are measurement references. */
 S.editType=userEditType;S.addType=null;S.sceneUndo=[];S.measureNote='';
 S.sceneSel=(userSelEl&&res.elements.indexOf(userSelEl)>-1)?res.elements.indexOf(userSelEl):null;
 prepareSceneElements();
 S.sceneOrig=cloneScene();
 renderSceneChips();renderEditPanel();drawMeasure();
 if(!res.elements.length){
   sceneMsg('✕ 🔍');editMsg('👆 ➕');
   return res;
 }
 var names=res.elements.map(function(e){
   return e.label.toLowerCase()+(e.where?' '+e.where:'')+' ('+e.conf+'%)';
 });
 var openCount=res.elements.filter(function(e){return e.type==='open-space'}).length;
 sceneMsg('🔍 '+names.join(', '));
 editMsg('Pick a category first.');
 /* No auto-arrange, no auto-category, no auto-design: detection is
    measurement reference information only. User picks category/design. */
 sceneMsg(sceneMsgText()+' · 📏 references only — pick your category');
 renderSceneChips();renderEditPanel();drawMeasure();
 return res;
}

/* Auto Scan help: one tap detects the area, tape and measurements and
   draws ONE adjustable rectangle. Accuracy only — it never chooses or
   changes the user's category or design. User can drag corners/edges,
   erase, pick category and pick one design themselves. */
function autoScanHelp(){
 var keepDesign=S.design,keepType=S.editType;
 var keepFinish=S.finish,keepSpacing=S.spacing,keepTopRail=S.topRail;
 if(!S.img){
  goStep(1);
  var sm=$('scanMsg');
  if(sm)sm.textContent='🤖 Add a photo first — Scan or Photo. Then tap Auto Scan.';
  return;
 }
 var typedW=(parseFloat(($('manWFt')||{}).value)||0)*12+(parseFloat(($('manWIn')||{}).value)||0);
 var typedH=(parseFloat(($('manHFt')||{}).value)||0)*12+(parseFloat(($('manHIn')||{}).value)||0);
 ['autoScanBtn1','autoScanBtn2'].forEach(function(id){
  var b=$(id);if(b)b.disabled=true;
 });
 try{
  if(typeof detectTapeMeasure==='function')detectTapeMeasure(true);
  analyzePhoto(false);
  /* one object / one drawing: Auto Scan replaces the old drawing */
  if(S.scene)S.scene.elements=S.scene.elements.filter(function(e){return !e.freehand});
  S.freehand=null;S.sceneSel=null;S.autoBox=null;
  var els=S.scene?S.scene.elements:[],candidate=null;
  if(keepType){
   els.forEach(function(e){
    if(e.type===keepType&&(!candidate||e.conf>candidate.conf))candidate=e;
   });
  }
  if(!candidate)candidate=autoArrangeCandidate(els);
  if(!candidate){
   els.forEach(function(e){
    if(e.type!=='wall'&&e.type!=='floor'&&e.conf>=45&&
       (!candidate||e.conf>candidate.conf))candidate=e;
   });
  }
  var quad=null;
  if(candidate){
   initElementMeasures(candidate);
   quad=candidate.quad.map(function(p){return{x:p.x,y:p.y}});
  }else{
   autoDetect();
   if(S.autoBox){
    var b=S.autoBox;
    quad=[{x:b.x0,y:b.y0},{x:b.x1,y:b.y0},{x:b.x1,y:b.y1},{x:b.x0,y:b.y1}];
   }
  }
  /* restore the user's locked choices no matter what detection saw */
  S.design=keepDesign;S.finish=keepFinish;S.spacing=keepSpacing;S.topRail=keepTopRail;
  S.editType=keepType;
  if(!quad){
   renderSceneChips();renderEditPanel();drawMeasure();renderCatalog();
   goStep(2);
   editMsg('🤖 No clear area. Draw around one object, or tap Add.');
   aiMsg('🤖 Draw or tap tape points — your choice.');
   return;
  }
  if(!S.scene)S.scene={elements:[],floorY:0.82,floorConf:0};
  var elType=keepType||'area';
  var el={id:'autoscan-'+Date.now(),
   type:elType,label:elType==='area'?'Your Area':TYPE_SINGULAR[elType],
   conf:candidate?candidate.conf:60,added:true,edited:true,freehand:true,
   shape:'rectangle',quad:quad,
   tracePts:quad.map(function(p){return{x:p.x,y:p.y}}),
   box:{x0:Math.min(quad[0].x,quad[3].x),y0:Math.min(quad[0].y,quad[1].y),
        x1:Math.max(quad[1].x,quad[2].x),y1:Math.max(quad[2].y,quad[3].y)}};
  if(typedW>0)el.userW=typedW;
  if(typedH>0)el.userH=typedH;
  if(elType==='stairs'||elType==='spiral'){
   el.subtype=elType==='spiral'?'spiral':'porch';
   el.stepCount=elType==='spiral'?12:6;el.autoSteps=el.stepCount;
  }
  snapRectangleToFrame(el);
  S.scene.elements.push(el);
  S.sceneSel=S.scene.elements.length-1;
  S.editType=keepType;S.design=keepDesign;
  prepareSceneElements();renumberScene();estimateFromSurroundings(el);
  if(typedW>0)el.userW=typedW;
  if(typedH>0)el.userH=typedH;
  S.autoBox={x0:el.box.x0,y0:el.box.y0,x1:el.box.x1,y1:el.box.y1};
  setMeasureLinesFromQuad(el.quad);
  S.editMode=true;S.drawMode=false;syncDrawUI();syncEditTouchAction();
  applyEditedToPlacement(el,false);
  S.design=keepDesign;S.editType=keepType;
  renderCatalog();renderSceneChips();renderEditPanel();drawMeasure();
  buildModel();renderOverlay();renderQuote();
  goStep(2);
  var tapeNote=S.tapeAuto?(' Tape '+Math.round(S.tapeAuto.ppi)+' px/in · '+S.tapeAuto.conf+'%.'):'';
  editMsg('🤖 Auto Scan: '+fmtIn(elW(el))+' × '+fmtIn(elH(el))+'.'+tapeNote+
   ' Drag corners or edges to adjust, or Erase. Pick your category and one design yourself.');
  aiMsg('🤖 Rectangle ready — check it. Your design choice stays yours.');
  /* tape numbers in the background only if no tape scale yet */
  if(!S.tapeAuto&&S.pts.cal.length!==2){
   var ob=$('ocrBtn');if(ob&&!ob.disabled)setTimeout(function(){ob.click()},350);
  }
 }finally{
  ['autoScanBtn1','autoScanBtn2'].forEach(function(id){
   var b=$(id);if(b)b.disabled=false;
  });
 }
}
['autoScanBtn1','autoScanBtn2'].forEach(function(id){
 var b=$(id);if(b)b.addEventListener('click',autoScanHelp);
});

function renderSceneChips(){
 var wrap=$('sceneChips');if(!wrap)return;wrap.innerHTML='';
 if(!S.scene||!S.scene.elements.length)return;
 var chosenIdx=selectedIndices();
 S.scene.elements.forEach(function(el,i){
   var b=document.createElement('button');b.type='button';
   var chipActive=!!(S.editType&&el.type===S.editType);
   var inSet=chosenIdx.indexOf(i)>-1;
   b.className='scenechip'+(inSet?' sel':'')+(chipActive?'':' dim');
   b.disabled=!chipActive;b.setAttribute('aria-disabled',chipActive?'false':'true');
   b.title=chipActive?'Tap to select this one object':'Pick '+(TYPE_NAMES[el.type]||el.type)+' in Check What We Found to edit this';
   b.style.borderColor=SCENE_COLORS[el.type]||'#888';
   b.setAttribute('aria-label',el.label+' '+el.conf+' percent');
   b.innerHTML=iconImg(TYPE_ICON[el.type]||'open-space',el.label,'iconimg-sm')+
     el.label+' · '+(el.added?'➕':((el.userW>0||el.userH>0||el.userSteps>0)?'✏️':el.conf+'%'))+
     ((el.openState&&el.type!=='open-space')?' ⬜':'')+
     '<small>'+symbolOnly(fmtIn(elW(el)))+' × '+symbolOnly(fmtIn(elH(el)))+(isFillable(el)&&fillChoiceOf(el)?(' · '+(fillChoiceOf(el)==='window'?'🪟':'🚪')):'')+'</small>';
   b.addEventListener('click',function(){selectElement(i,true)});
   wrap.appendChild(b);
 });
}
function sceneActionText(el){
 return{'open-space':'fill open space with door/window',door:'fit security door',window:'fit window guard',stairs:'fit stair handrail',
   wall:'wall context — pick an open space to fill',floor:'floor context — pick an open space to fill',opening:'fill opening with door/window',
   rail:'fit railing',fence:'fit fence','window-guard':'fit window guard',gate:'fit gate',
   spiral:'fit spiral staircase',beam:'structural steel / beams','garage-door':'fit garage door'}[el.type]||'arrange design';
}
function setDesignById(id){
 /* System never chooses a design. Category/detection is only a
    suggestion; the user must tap one design card themselves. */
 renderCatalog();renderDesignResult();
}
function applySceneQuad(q,source){
 S.sceneQuad=q.map(function(p){return{x:p.x,y:p.y}});
 S.fitQuad=S.sceneQuad.map(function(p){return{x:p.x,y:p.y}});
 S.fitSource=source;S.fitManual=false;S.fitDirty=false;
}
function setMeasureLinesFromQuad(q){
 S.pts.width=[{x:q[0].x,y:q[0].y},{x:q[1].x,y:q[1].y}];
 S.pts.height=[{x:q[3].x,y:q[3].y},{x:q[0].x,y:q[0].y}];
 S.tapOrder=S.tapOrder.filter(function(m){return m!=='width'&&m!=='height'});
 S.tapOrder.push('width','width','height','height');
}
function arrangeScene(el,auto,variant){
 if(!el||!S.img)return;
 var idx=S.scene?S.scene.elements.indexOf(el):-1;
 S.editType=el.type;S.sceneSel=idx;S.sceneAssumption='';
 if(!el.added&&!el.edited&&!el.snapped)snapQuadToEdges(el);
 var ppi=ppiNow(),q=el.quad.map(function(p){return{x:p.x,y:p.y}}),msg='';
 initElementMeasures(el);
 if(el.type==='open-space'||el.type==='opening'){
   var fill=fillChoiceOf(el)||'door/window (pick one)';
   setDesignById(fill==='window'?'window-guard':'security-door');
   if(!ppi){
     var assumedW=fill==='window'?36:(parseFloat(($('doorAssumeIn')||{}).value)||36);
     S.pts.cal=[{x:q[0].x,y:q[0].y},{x:q[1].x,y:q[1].y}];
     $('calInches').value=assumedW;
     S.tapOrder=S.tapOrder.filter(function(m){return m!=='cal'});
     S.tapOrder.push('cal','cal');
     ppi=ppiNow();
     S.sceneAssumption='Opening size estimated assuming a '+assumedW+'-inch opening width — type your exact opening measurements below or calibrate with your tape.';
   }
   var om2=quadEdgeInches(q,ppi);
   S.widthIn=elW(el)||om2.w;S.heightIn=elH(el)||om2.h;syncManualFields();
   S.autoBox={x0:el.box.x0,y0:el.box.y0,x1:el.box.x1,y1:el.box.y1};
   setMeasureLinesFromQuad(q);
   applySceneQuad(q,'the open space to fill ('+(el.added?'added by you':el.conf+'% sure')+')');
   msg='I found the open space'+(el.where?' '+el.where:'')+' ('+(el.added?'added by you':el.conf+'% sure')+'). '+
     (fillChoiceOf(el)?('Fill open space with '+fill):'Pick door or window fill')+': opening size '+fmtIn(S.widthIn)+' × '+fmtIn(S.heightIn)+
     ' ('+(S.widthIn*S.heightIn/144).toFixed(1)+' sq ft). Pick one design and it will fit '
     ' exactly into the opening at its angle. Touch the space to see just its measurement lines; tap Door Fill / Window Fill below to switch.';
 }else if(el.type==='door'&&variant!=='railing-beside-door'){
   setDesignById(isFillable(el)&&fillChoiceOf(el)==='window'?'window-guard':'security-door');
   if(!ppi){
     var assumed=parseFloat(($('doorAssumeIn')||{}).value)||36;
     S.pts.cal=[{x:q[0].x,y:q[0].y},{x:q[1].x,y:q[1].y}];
     $('calInches').value=assumed;
     S.tapOrder=S.tapOrder.filter(function(m){return m!=='cal'});
     S.tapOrder.push('cal','cal');
     ppi=ppiNow();
     S.sceneAssumption='Scale estimated assuming a standard '+assumed+'-inch door width — change it below or calibrate with your tape.';
   }
   var dm=quadEdgeInches(q,ppi);
   S.widthIn=elW(el)||dm.w;S.heightIn=elH(el)||dm.h;syncManualFields();
   setMeasureLinesFromQuad(q);
   applySceneQuad(q,'the door I see ('+el.conf+'% sure)');
   msg=(el.openState?('I see an open door '+(el.where||'')+'. Pick door or window fill: opening size ')
                     :('I see a door '+(el.where||'')+' ('+el.conf+'% sure, knob on the '+el.knobSide+'). I fitted a security door exactly to it: '))+
     fmtIn(S.widthIn)+' × '+fmtIn(S.heightIn)+'. '+
     'Rails are only used if you ask — tap “Railing beside door” only if you want a railing next to it.';
 }else if(el.type==='door'&&variant==='railing-beside-door'){
   setDesignById('picket-rail');
   var floorY=S.scene?S.scene.floorY:q[3].y;
   var railIn=parseFloat(($('railHeightIn')||{}).value)||36;
   var side=el.knobSide==='left'?1:-1;
   var span=0.34;
   var x0=side>0?Math.min(0.96-span,q[1].x+0.02):Math.max(0.02,q[0].x-0.02-span);
   var topY=floorY-(ppi?railIn*ppi/S.img.naturalHeight:0.30);
   q=[{x:x0,y:topY},{x:x0+span,y:topY},{x:x0+span,y:floorY},{x:x0,y:floorY}];
   if(ppi){var rm=quadEdgeInches(q,ppi);S.widthIn=rm.w;S.heightIn=railIn}
   else S.heightIn=railIn;
   setMeasureLinesFromQuad(q);
   applySceneQuad(q,'beside the door, bottom on the floor line');
   msg='Placed a railing beside the door, bottom on the floor line, '+railIn+' inches high. Drag the corner dots in Step 4 to adjust.';
 }else if(el.type==='window'){
   setDesignById(isFillable(el)&&fillChoiceOf(el)==='door'?'security-door':'window-guard');
   if(!ppi){
     var wAssume=36;
     S.pts.cal=[{x:q[0].x,y:q[0].y},{x:q[1].x,y:q[1].y}];
     $('calInches').value=wAssume;
     S.tapOrder=S.tapOrder.filter(function(m){return m!=='cal'});
     S.tapOrder.push('cal','cal');
     ppi=ppiNow();
     S.sceneAssumption='Scale estimated assuming a '+wAssume+'-inch window width — calibrate with your tape for a surer size.';
   }
   var wm=quadEdgeInches(q,ppi);
   S.widthIn=elW(el)||wm.w;S.heightIn=elH(el)||wm.h;syncManualFields();
   setMeasureLinesFromQuad(q);
   applySceneQuad(q,'the window I see ('+el.conf+'% sure)');
   msg=(el.openState?('I see an open window '+(el.where||'')+'. Pick door or window fill: opening size ')
                     :('I see a window '+(el.where||'')+' ('+el.conf+'% sure). I fitted a window guard to it: '))+
     fmtIn(S.widthIn)+' × '+fmtIn(S.heightIn)+'.';
 }else if(el.type==='stairs'||el.type==='spiral'){
   setDesignById(elSteps(el)<=6?'porch-railing':'stair-rail');
   if(el.slopeLine)S.pts.diag=el.slopeLine.map(function(p){return{x:p.x,y:p.y}});
   var sm=quadEdgeInches(q,ppi);
   S.widthIn=elW(el)||sm.w;S.heightIn=elH(el)||Math.max(30,sm.h);syncManualFields();
   setMeasureLinesFromQuad(q);
   applySceneQuad(q,'the stairs I see ('+el.conf+'% sure, about '+Math.round(el.angle)+'°)');
   msg='I see stairs ('+el.conf+'% sure) rising at about '+Math.round(el.angle)+'°. '+
     'I fitted a stair handrail along that slope. '+
     (ppi?'':'Calibrate with your tape and the size calculates from the slope line.');
 }else if(['rail','fence','window-guard','gate','spiral','beam','garage-door'].indexOf(el.type)>-1){
   var designMap={rail:'picket-rail',fence:'picket-fence','window-guard':'window-guard',
     gate:(elW(el)>72?'drive-gate':'walk-gate'),spiral:'spiral',beam:'steel-frame','garage-door':'garage-door'};
   setDesignById(designMap[el.type]);
   if(el.type==='spiral'){S.spiralDia=Math.round(clamp(elW(el)||60,48,72));S.spiralHeight=Math.round(clamp(elH(el)||108,84,132));
     var sd=$('spiralDia');if(sd)sd.value=String([48,54,60,66,72].reduce(function(a,b){return Math.abs(b-S.spiralDia)<Math.abs(a-S.spiralDia)?b:a}));
     var sh=$('spiralHeight');if(sh)sh.value=String([96,108,120,132].reduce(function(a,b){return Math.abs(b-S.spiralHeight)<Math.abs(a-S.spiralHeight)?b:a}));}
   var nm=quadEdgeInches(q,ppi);
   S.widthIn=elW(el)||nm.w;S.heightIn=elH(el)||nm.h;syncManualFields();
   setMeasureLinesFromQuad(q);
   applySceneQuad(q,'the '+el.label.toLowerCase()+' I see ('+(el.added?'added by you':el.conf+'% sure')+')');
   msg='I see '+el.label.toLowerCase()+' '+(el.where||'')+' ('+(el.added?'added by you':el.conf+'% sure')+'). '+
     'Pick one design for it: '+fmtIn(S.widthIn)+' × '+fmtIn(S.heightIn)+'.';
 }else if(el.type==='wall'||el.type==='floor'){
   /* Wall/floor are context. Never assume rails or stairs from them:
      redirect to the best open space/door/window to fill, if there is one. */
   var fillTarget=autoArrangeCandidate(S.scene?S.scene.elements:[]);
   if(fillTarget&&fillTarget!==el){arrangeScene(fillTarget,auto);return}

   S.widthIn=elW(el)||S.widthIn;S.heightIn=elH(el)||S.heightIn;syncManualFields();
   setMeasureLinesFromQuad(q);
   applySceneQuad(q,'the '+(el.type==='wall'?'wall':'floor')+' I see ('+el.conf+'% sure)');
   msg='I see the '+(el.type==='wall'?'wall':'floor')+' ('+el.conf+'% sure). I will not assume rails or stairs from that — '+
     'touch an open space, door or window to fill it, or pick Rails/Stairs below only if that is the job you want.';
 }
 if(S.sceneAssumption)msg+=' '+S.sceneAssumption;
 msg+=' Check it in the edit panel — type your exact measurements or drag the box — then tap Looks Right.';
 sceneMsg(msg);
 S.fitDirty=false;
 S.measureNote=editedSummary();
 renderSceneChips();renderEditPanel();drawMeasure();buildModel();renderOverlay();renderQuote();renderDesignResult();
 fitMessage('Arranged from scene analysis: fitted to '+S.fitSource+'. '+fmtIn(S.widthIn)+' × '+fmtIn(S.heightIn)+'.');
}
function drawSceneOverlay(x,c){
 S.dimHits=[];
 if(!S.scene||!S.scene.elements)return;
 var chosen=selectedIndices();
 /* Just the lines: clean highlighted outline + dimension lines around the
    touched space, small measurement labels along the lines. No big-number
    popup, no dark veil, no fill. Tap a line/label to edit that parameter. */
 S.scene.elements.forEach(function(el,i){
   var selPos=chosen.indexOf(i),sel=selPos>-1,active=S.sceneSel===i;
   var col=SCENE_COLORS[el.type]||'#fff';
   var sameType=!!(S.editType&&el.type===S.editType);
   if(!sel&&!sameType&&!S.showOtherTypes)return;
   x.save();
   x.globalAlpha=sel?1:(sameType?0.5:0.15);
   x.strokeStyle=col;
   if(sel){x.shadowColor=col;x.shadowBlur=active?10:6}
   x.lineWidth=active?Math.max(4,c.width/220):(sel?Math.max(3.5,c.width/260):Math.max(2,c.width/420));
   x.setLineDash(sel?[]:[10,8]);
   x.beginPath();
   if(el.shape==='ellipse'){
     var ecx=(el.quad[0].x+el.quad[2].x)/2*c.width,ecy=(el.quad[0].y+el.quad[2].y)/2*c.height;
     var erx=Math.abs(el.quad[1].x-el.quad[0].x)/2*c.width,ery=Math.abs(el.quad[3].y-el.quad[0].y)/2*c.height;
     if(x.ellipse)x.ellipse(ecx,ecy,Math.max(4,erx),Math.max(4,ery),0,0,7);
     else x.arc(ecx,ecy,Math.max(4,(erx+ery)/2),0,7);
   }else if(el.shape==='arch'){
     var aq=el.quad.map(function(p){return{x:p.x*c.width,y:p.y*c.height}});
     var archR=(aq[1].x-aq[0].x)/2,archCy=aq[0].y+archR;
     x.moveTo(aq[3].x,aq[3].y);x.lineTo(aq[0].x,archCy);
     x.arc((aq[0].x+aq[1].x)/2,archCy,Math.max(4,archR),Math.PI,0);
     x.lineTo(aq[2].x,aq[2].y);x.closePath();
   }else{
     el.quad.forEach(function(p,j){
       if(j===0)x.moveTo(p.x*c.width,p.y*c.height);
       else x.lineTo(p.x*c.width,p.y*c.height);
     });
     x.closePath();
   }
   x.stroke();x.setLineDash([]);
   if(!sel){x.restore();return}
   /* small label, normal size like the rest of the compact UI */
   var label=el.label+' '+(el.added?'added by you':((el.userW>0||el.userH>0||el.userSteps>0)?'edited':el.conf+'%'));
   var fs=Math.max(12,Math.min(17,c.width/64));
   x.font='bold '+fs+'px Arial';x.textAlign='left';
   var tw=x.measureText(label).width+16;
   var lx=clamp(el.quad[0].x*c.width,4,Math.max(4,c.width-tw-4));
   var ly=clamp(el.quad[0].y*c.height-10,30,c.height-6);
   x.fillStyle='rgba(0,0,0,.82)';
   x.beginPath();
   if(x.roundRect)x.roundRect(lx,ly-fs-9,tw,fs+13,8);else x.rect(lx,ly-fs-9,tw,fs+13);
   x.fill();x.strokeStyle=col;x.lineWidth=1.5;x.stroke();
   x.fillStyle=col;x.fillText(label,lx+8,ly-3);
   /* dimension lines with end ticks + small tappable labels */
   var q=el.quad.map(function(p){return{x:p.x*c.width,y:p.y*c.height}});
   var off=Math.max(16,c.width/46);
   function dimLine(param,text,a,b,ox,oy){
     var a2={x:a.x+ox,y:a.y+oy},b2={x:b.x+ox,y:b.y+oy};
     var dx=b2.x-a2.x,dy=b2.y-a2.y,len=Math.sqrt(dx*dx+dy*dy)||1;
     var nx=-dy/len,ny=dx/len,tick=Math.max(6,c.width/130);
     x.save();
     x.strokeStyle=S.activeParam===param?'#7ee2a0':col;
     x.lineWidth=S.activeParam===param?Math.max(4,c.width/230):Math.max(2.5,c.width/340);
     x.shadowColor=x.strokeStyle;x.shadowBlur=S.activeParam===param?10:4;
     x.beginPath();
     x.moveTo(a.x,a.y);x.lineTo(a2.x,a2.y);
     x.moveTo(b.x,b.y);x.lineTo(b2.x,b2.y);
     x.moveTo(a2.x,a2.y);x.lineTo(b2.x,b2.y);
     x.moveTo(a2.x-nx*tick,a2.y-ny*tick);x.lineTo(a2.x+nx*tick,a2.y+ny*tick);
     x.moveTo(b2.x-nx*tick,b2.y-ny*tick);x.lineTo(b2.x+nx*tick,b2.y+ny*tick);
     x.stroke();
     var mx=(a2.x+b2.x)/2,my=(a2.y+b2.y)/2;
     x.font='bold '+fs+'px Arial';x.textAlign='center';
     var w2=x.measureText(text).width+14;
     mx=clamp(mx,w2/2+3,c.width-w2/2-3);my=clamp(my,fs+8,c.height-6);
     x.fillStyle=S.activeParam===param?'rgba(20,52,30,.94)':'rgba(0,0,0,.84)';
     x.beginPath();
     if(x.roundRect)x.roundRect(mx-w2/2,my-fs-6,w2,fs+12,8);else x.rect(mx-w2/2,my-fs-6,w2,fs+12);
     x.fill();x.strokeStyle=S.activeParam===param?'#7ee2a0':col;x.lineWidth=1.5;x.stroke();
     x.fillStyle='#fff';x.fillText(text,mx,my+fs*0.36);
     x.restore();
     if(active){
       /* generous touch target around the small label + line */
       var padX=Math.max(26,w2/2+8),padY=Math.max(24,fs+12);
       S.dimHits.push({param:param,index:i,
         x0:(mx-padX)/c.width,y0:(my-padY)/c.height,
         x1:(mx+padX)/c.width,y1:(my+padY)/c.height});
     }
   }
   dimLine('width',fmtIn(elW(el)),q[0],q[1],0,-off);
   dimLine('height',fmtIn(elH(el)),q[1],q[2],off,0);
   dimLine('area',(elW(el)*elH(el)/144).toFixed(1)+' sq ft',q[3],q[2],0,off);
   if(el.type==='stairs'||el.type==='spiral'){
     var midL={x:(q[0].x+q[3].x)/2,y:(q[0].y+q[3].y)/2};
     var midR={x:(q[1].x+q[2].x)/2,y:(q[1].y+q[2].y)/2};
     dimLine('angle',Math.round(el.angle||35)+'° · '+elSteps(el)+' steps',midL,midR,0,0);
   }
   /* Big draggable handles: corners + edge midpoints. Drag to adjust
      the rectangle; measurements update live. */
   if(active){
    el.quad.forEach(function(p,ci){
     var A=p,B=el.quad[(ci+1)%4];
     var mxp=(A.x+B.x)/2*c.width,myp=(A.y+B.y)/2*c.height;
     x.save();
     x.translate(mxp,myp);x.rotate(Math.atan2((B.y-A.y)*c.height,(B.x-A.x)*c.width));
     x.fillStyle='#fff';x.strokeStyle='#1b1f4b';x.lineWidth=3;
     var hw=Math.max(20,c.width/34),hh=Math.max(10,c.width/72);
     x.beginPath();
     if(x.roundRect)x.roundRect(-hw,-hh,hw*2,hh*2,hh);else x.rect(-hw,-hh,hw*2,hh*2);
     x.fill();x.stroke();
     x.fillStyle='#ed1c24';x.fillRect(-2,-hh+3,4,hh*2-6);
     x.restore();
    });
    el.quad.forEach(function(p,ci){
     x.beginPath();x.arc(p.x*c.width,p.y*c.height,Math.max(17,c.width/46),0,7);
     x.fillStyle=S.nudgeCorner===ci?'#7ee2a0':'#ffb347';x.fill();
     x.lineWidth=3.5;x.strokeStyle='#101216';x.stroke();
     x.fillStyle='#101216';x.font='bold '+Math.max(12,c.width/66)+'px Arial';x.textAlign='center';
     x.fillText(String(ci+1),p.x*c.width,p.y*c.height+4);x.textAlign='left';
    });
   }
   x.restore();
 });
 if(S.editDrag&&S.editDrag.kind==='add'){
   var a=S.editDrag.start,b=S.editDrag.cur;
   x.save();x.strokeStyle='#7ee2a0';x.lineWidth=Math.max(4,c.width/220);x.setLineDash([14,9]);
   x.strokeRect(Math.min(a.x,b.x)*c.width,Math.min(a.y,b.y)*c.height,
     Math.abs(b.x-a.x)*c.width,Math.abs(b.y-a.y)*c.height);
   x.restore();
 }
 /* magnifier inset while dragging a corner: zoomed view + crosshair */
 if(S.editDrag&&S.editDrag.kind==='corner'&&S.img&&S.editDrag.el){
   var cp=S.editDrag.el.quad[S.editDrag.corner];
   var R=Math.max(70,c.width*0.14),zoom=3.2;
   var mx2=cp.x<0.5?c.width-R-16:R+16,my2=R+16;
   x.save();
   x.beginPath();x.arc(mx2,my2,R,0,7);x.clip();
   x.fillStyle='#000';x.fillRect(mx2-R,my2-R,R*2,R*2);
   x.drawImage(S.img,
     cp.x*S.img.naturalWidth-R/zoom*(S.img.naturalWidth/c.width),
     cp.y*S.img.naturalHeight-R/zoom*(S.img.naturalHeight/c.height),
     (R*2/zoom)*(S.img.naturalWidth/c.width),
     (R*2/zoom)*(S.img.naturalHeight/c.height),
     mx2-R,my2-R,R*2,R*2);
   x.restore();
   x.save();
   x.strokeStyle='#ffb347';x.lineWidth=4;
   x.beginPath();x.arc(mx2,my2,R,0,7);x.stroke();
   x.strokeStyle='#7ee2a0';x.lineWidth=3;
   x.beginPath();x.moveTo(mx2-R*0.35,my2);x.lineTo(mx2+R*0.35,my2);
   x.moveTo(mx2,my2-R*0.35);x.lineTo(mx2,my2+R*0.35);x.stroke();
   x.fillStyle='rgba(0,0,0,.85)';x.font='bold '+Math.max(13,c.width/56)+'px Arial';x.textAlign='center';
   x.fillText('corner '+(S.editDrag.corner+1),mx2,my2+R+24);
   x.restore();
 }
}
/* Snap a quad's corners to the strongest nearby photo edges: each corner
   searches a small window for the strongest edge intersection (vertical +
   horizontal edge energy), so the highlight hugs the object's real edges.
   Typed measurements are never changed by snapping. */
function snapQuadToEdges(el){
 if(!el||!S.img)return false;
 var W=320,H=Math.max(80,Math.round(320*S.img.naturalHeight/S.img.naturalWidth));
 var c=document.createElement('canvas');c.width=W;c.height=H;
 var x=c.getContext('2d');x.drawImage(S.img,0,0,W,H);
 var px;try{px=x.getImageData(0,0,W,H).data}catch(e){return false}
 var gray=new Float32Array(W*H),i;
 for(i=0;i<W*H;i++)gray[i]=0.299*px[i*4]+0.587*px[i*4+1]+0.114*px[i*4+2];
 var gx=new Float32Array(W*H),gy=new Float32Array(W*H);
 for(var yy=1;yy<H-1;yy++)for(var xx=1;xx<W-1;xx++){
   var p=yy*W+xx;
   gx[p]=Math.abs(-gray[p-W-1]-2*gray[p-1]-gray[p+W-1]+gray[p-W+1]+2*gray[p+1]+gray[p+W+1]);
   gy[p]=Math.abs(-gray[p-W-1]-2*gray[p-W]-gray[p-W+1]+gray[p+W-1]+2*gray[p+W]+gray[p+W+1]);
 }
 var moved=0;
 el.quad=el.quad.map(function(pt,ci){
   var cx=pt.x*W,cy=pt.y*H,radX=Math.max(6,W*0.035),radY=Math.max(6,H*0.035);
   /* best vertical edge line near cx, best horizontal near cy */
   var bestX=cx,bestXV=-1,bestY=cy,bestYV=-1,xx2,yy2,v;
   for(xx2=Math.max(1,Math.round(cx-radX));xx2<=Math.min(W-2,Math.round(cx+radX));xx2++){
     v=0;var span=Math.round(H*0.10);
     for(yy2=Math.max(1,Math.round(cy-span));yy2<=Math.min(H-2,Math.round(cy+span));yy2++)v+=gx[yy2*W+xx2];
     v/= (1-Math.abs(xx2-cx)/(radX*2.2)); /* prefer staying close */
     if(v>bestXV){bestXV=v;bestX=xx2}
   }
   for(yy2=Math.max(1,Math.round(cy-radY));yy2<=Math.min(H-2,Math.round(cy+radY));yy2++){
     v=0;var spanX=Math.round(W*0.10);
     for(xx2=Math.max(1,Math.round(cx-spanX));xx2<=Math.min(W-2,Math.round(cx+spanX));xx2++)v+=gy[yy2*W+xx2];
     v/= (1-Math.abs(yy2-cy)/(radY*2.2));
     if(v>bestYV){bestYV=v;bestY=yy2}
   }
   var nx=bestX/W,ny=bestY/H;
   if(Math.abs(nx-pt.x)>0.001||Math.abs(ny-pt.y)>0.001)moved++;
   return{x:clamp(nx,0.005,0.995),y:clamp(ny,0.005,0.995)};
 });
 el.box={x0:Math.min(el.quad[0].x,el.quad[3].x),y0:Math.min(el.quad[0].y,el.quad[1].y),
         x1:Math.max(el.quad[1].x,el.quad[2].x),y1:Math.max(el.quad[2].y,el.quad[3].y)};
 el.snapped=true;
 return moved>0;
}

/* ---------- editable detection review: edit measurements before design ---------- */
var TYPE_NAMES={'open-space':'Open Spaces',stairs:'Stairs',door:'Doors',rail:'Rails',fence:'Fences','window-guard':'Window Guards',
 gate:'Gates',spiral:'Spiral Stairs',beam:'Structural Support Beams','garage-door':'Garage Doors',
 window:'Windows',wall:'Wall',floor:'Floor',opening:'Opening',area:'Your Area'};
var TYPE_SINGULAR={'open-space':'Open Space',stairs:'Stairs',door:'Door',rail:'Rail',fence:'Fence','window-guard':'Window Guard',
 gate:'Gate',spiral:'Spiral Stairs',beam:'Structural Support Beam','garage-door':'Garage Door',
 window:'Window',wall:'Wall',floor:'Floor',opening:'Opening',area:'Your Area'};
/* Open Spaces first (look for the open space and fill it), then Jawanza's
   nine categories, then context types */
var TYPE_ICON={'open-space':'open-space',stairs:'stairs',door:'door',rail:'rails',fence:'fence','window-guard':'window-guard',gate:'gate',spiral:'spiral',beam:'beams','garage-door':'garage-door',window:'window',wall:'beams',floor:'open-space',opening:'open-space',area:'open-space'};
var TYPE_ORDER=['open-space','stairs','door','rail','fence','window-guard','gate','spiral','beam','garage-door','window','wall','floor','opening'];
var PRIMARY_TYPES=TYPE_ORDER.slice(0,10);
function isFillable(el){return !!el&&(el.type==='open-space'||el.type==='opening'||!!el.openState)}
function recommendedFill(el){
 if(!el)return 'door';
 if(el.fillRecommended)return el.fillRecommended;
 var aspect=(el.box.x1-el.box.x0)/Math.max(0.01,(el.box.y1-el.box.y0));
 var floorY=(S.scene&&S.scene.floorY)||0.82;
 /* tall opening reaching the floor = door; raised / wider opening = window */
 return (el.box.y1>=floorY-0.08&&(el.box.y1-el.box.y0)>=0.30)||aspect<0.62?'door':'window';
}
function fillChoiceOf(el){return el?el.fillChoice||null:null} /* user picks door/window fill; detection never does */
function designForElement(el){
 if(!el)return S.design||designById('security-door');
 if(isFillable(el))return designById(fillChoiceOf(el)==='window'?'window-guard':'security-door');
 var id={stairs:(elSteps(el)<=6?'porch-railing':'stair-rail'),door:'security-door',rail:'picket-rail',
  fence:'picket-fence','window-guard':'window-guard',gate:(elW(el)>72?'drive-gate':'walk-gate'),
  spiral:'spiral',beam:'steel-frame','garage-door':'garage-door',window:'window-guard',
  wall:'custom-fabrication',floor:'custom-fabrication'}[el.type]||'security-door';
 return designById(id);
}
function estimateForElement(el){
 return designEstimate(designForElement(el),elW(el),elH(el),elH(el),elW(el));
}
function selectedIndices(){
 return (S.scene&&S.sceneSel!=null&&S.scene.elements[S.sceneSel])?[S.sceneSel]:[];
}
/* Pure invariant: exactly one object selected per photo, of the chosen type. */
function normalizeSingleSelection(elements,editType,sel){
 if(TYPE_ORDER.indexOf(editType)<0)editType=null;
 if(sel==null||!elements||!elements[sel])sel=null;
 else if(!editType&&elements[sel].type!=='area')editType=elements[sel].type;
 else if(!editType&&elements[sel].type==='area'){/* pending user area: keep sel, no category chosen */}
 else if(elements[sel].type!==editType)sel=null;
 return{editType:editType,sel:sel};
}
function enforceSingleSelection(){
 var norm=normalizeSingleSelection(S.scene?S.scene.elements:[],S.editType,S.sceneSel);
 S.editType=norm.editType;S.sceneSel=norm.sel;
 return norm;
}
function typeCount(t){return S.scene?S.scene.elements.filter(function(e){return e.type===t}).length:0}
function firstIndexOfType(t){
 if(!S.scene)return null;
 for(var i=0;i<S.scene.elements.length;i++)if(S.scene.elements[i].type===t)return i;
 return null;
}
function selectionStatusText(){
 if(!S.editType)return selectedEl()&&selectedEl().type==='area'?'Your Area — pick a category.':'Pick a category.';
 var total=typeCount(S.editType),el=selectedEl();
 if(!el)return 'No '+TYPE_NAMES[S.editType].toLowerCase()+' selected.';
 var pos=0,seen=0;
 S.scene.elements.forEach(function(e,i){if(e.type===S.editType){seen++;if(i===S.sceneSel)pos=seen}});
 return 'Selected: '+el.label+' ('+pos+' of '+total+') — one object only.';
}
function setEditType(t,announce){
 if(TYPE_ORDER.indexOf(t)<0)return;
 /* Category underneath changes the item for the same traced area:
    re-shape (door = rectangle) and re-measure that one object. */
 var traced=selectedEl();
 if(traced&&traced.freehand&&traced.type!==t){
  pushSceneUndo();
  S.addType=null;S.editDrag=null;S.editType=t;
  traced.type=t;traced.label=TYPE_SINGULAR[t];
  if(t==='open-space'||t==='opening'){
   traced.baseLabel='Empty Opening — fits a door/window';
   traced.openState='empty-opening';traced.needsFill=true;
  }else{traced.baseLabel=null;traced.openState=null;traced.needsFill=false}
  if(t==='stairs'||t==='spiral'){
   traced.subtype=t==='spiral'?'spiral':'porch';
   traced.stepCount=traced.stepCount||(t==='spiral'?12:6);
   traced.autoSteps=traced.stepCount;
  }
  reshapeTracedElement(traced,t);
  prepareSceneElements();renumberScene();estimateFromSurroundings(traced);
  S.sceneSel=S.scene.elements.indexOf(traced);
  applyEditedToPlacement(traced,false);
  renderSceneChips();renderEditPanel();drawMeasure();renderParamControls(false);
  if(announce!==false)
   editMsg(traced.label+' ✏️ '+fmtIn(elW(traced))+' × '+fmtIn(elH(traced)));
  return;
 }
 S.addType=null;S.editDrag=null;S.editType=t;
 S.sceneSel=firstIndexOfType(t); /* switching replaces the previous selection */
 renderSceneChips();renderEditPanel();drawMeasure();renderParamControls(false);
 if(announce!==false){
  var el=selectedEl();
  editMsg(el?(TYPE_NAMES[t]+' picked. '+el.label+' is the one selected object. Tap another to replace it.')
            :(TYPE_NAMES[t]+' picked. We found none — tap Add '+TYPE_SINGULAR[t]+' and drag a box on the photo.'));
 }
}

function cloneScene(){return S.scene?JSON.parse(JSON.stringify(S.scene)):null}
function pushSceneUndo(){
 if(!S.scene)return;
 S.sceneUndo.push(JSON.stringify({scene:S.scene,sel:S.sceneSel,editType:S.editType,w:S.widthIn,h:S.heightIn,note:S.measureNote}));
 if(S.sceneUndo.length>30)S.sceneUndo.shift();
}
function sceneScalePpi(){
 var ppi=ppiNow();if(ppi)return ppi;
 if(S.scene&&S.img){
  var door=S.scene.elements.filter(function(e){return e.type==='door'})[0];
  if(door)return pxDist(door.quad[0],door.quad[1])/(parseFloat(($('doorAssumeIn')||{}).value)||36);
  var win=S.scene.elements.filter(function(e){return e.type==='window'})[0];
  if(win)return pxDist(win.quad[0],win.quad[1])/36;
  var gar=S.scene.elements.filter(function(e){return e.type==='garage-door'})[0];
  if(gar)return pxDist(gar.quad[0],gar.quad[1])/96;
  var open=S.scene.elements.filter(function(e){return e.type==='open-space'})[0];
  if(open)return pxDist(open.quad[0],open.quad[1])/36;
 }
 return S.img?S.img.naturalWidth/240:50;
}

/* ---------- measurement from surrounding dimensions ----------
   On-device code (no external AI API): standard sizes around the
   selected area + brick/block courses + tape OCR/calibration +
   user-typed sizes are combined, perspective-weighted by depth,
   into width/height with confidence and a ± range. Typed wins. */
/*MEASURE-PURE-START*/
function combineReferences(refs,targetY){
 /* refs: [{ppi,conf,y,sym}] -> weighted, depth-adjusted scale */
 refs=(refs||[]).filter(function(r){return r&&r.ppi>2&&r.ppi<400&&r.conf>0});
 if(!refs.length)return null;
 /* reject outliers vs weighted median */
 var sorted=refs.slice().sort(function(a,b){return a.ppi-b.ppi});
 var totW=sorted.reduce(function(a,r){return a+r.conf},0),acc=0,med=sorted[0].ppi;
 for(var i=0;i<sorted.length;i++){acc+=sorted[i].conf;if(acc>=totW/2){med=sorted[i].ppi;break}}
 var kept=refs.filter(function(r){return r.ppi>med*0.55&&r.ppi<med*1.8});
 if(kept.length)refs=kept;
 /* perspective: log(scale) vs vertical position (depth proxy) */
 var ppi=null;
 if(refs.length>=3){
  var ys=refs.map(function(r){return r.y==null?0.5:r.y});
  var ySpread=Math.max.apply(null,ys)-Math.min.apply(null,ys);
  if(ySpread>0.18){
   var sw=0,sx=0,sy=0,sxx=0,sxy=0;
   refs.forEach(function(r){
    var w=r.conf,x=r.y==null?0.5:r.y,y=Math.log(r.ppi);
    sw+=w;sx+=w*x;sy+=w*y;sxx+=w*x*x;sxy+=w*x*y;
   });
   var den=sw*sxx-sx*sx;
   if(Math.abs(den)>1e-9){
    var slope=(sw*sxy-sx*sy)/den;
    slope=Math.max(-1.6,Math.min(1.6,slope));
    var intercept=(sy-slope*sx)/sw;
    ppi=Math.exp(intercept+slope*(targetY==null?0.5:targetY));
   }
  }
 }
 if(!ppi){
  var wSum=0,pSum=0;
  refs.forEach(function(r){
   var depthW=1/(1+Math.abs((r.y==null?0.5:r.y)-(targetY==null?0.5:targetY))*2.2);
   var w=r.conf*depthW;wSum+=w;pSum+=w*r.ppi;
  });
  ppi=pSum/wSum;
 }
 /* consistency -> confidence + range */
 var dev=0,wTot=0;
 refs.forEach(function(r){dev+=r.conf*Math.abs(Math.log(r.ppi/ppi));wTot+=r.conf});
 dev=wTot?dev/wTot:0.2;
 var baseConf=refs.reduce(function(a,r){return a+r.conf},0)/refs.length;
 var conf=Math.round(Math.max(35,Math.min(98,
   baseConf*(refs.length>=3?1:refs.length===2?0.9:0.78)-dev*55)));
 var rangePct=Math.round(Math.max(2,Math.min(28,dev*70+(refs.length<2?9:refs.length<3?5:2))));
 var syms=[];
 refs.forEach(function(r){if(r.sym&&syms.indexOf(r.sym)<0)syms.push(r.sym)});
 return{ppi:ppi,conf:conf,rangePct:rangePct,syms:syms,count:refs.length};
}
/*MEASURE-PURE-END*/
var STANDARD_SIZES={
 door:{w:36,h:80,sym:'🚪'},window:{w:36,h:48,sym:'🪟'},
 'window-guard':{w:36,h:48,sym:'🪟'},'garage-door':{w:96,h:84,sym:'🚗'},
 gate:{w:48,h:48,sym:'⛩️'},fence:{h:48,sym:'🏡'},rail:{h:36,sym:'〰️'},
 'open-space':{w:36,sym:'⬜'},opening:{w:36,sym:'⬜'},
 spiral:{w:60,h:108,sym:'🌀'},beam:{h:12,sym:'🏗️'}
};
function brickCoursePpi(el){
 /* horizontal mortar-line periodicity beside the selected area:
    brick course 2.625in (2.25 brick + mortar) or block course 8in */
 if(!S.img)return null;
 try{
  var W=320,H=Math.max(80,Math.round(320*S.img.naturalHeight/S.img.naturalWidth));
  if(!S.grayCache||S.grayCache.W!==W){
   var c=document.createElement('canvas');c.width=W;c.height=H;
   var x=c.getContext('2d');x.drawImage(S.img,0,0,W,H);
   var px=x.getImageData(0,0,W,H).data,gray=new Float32Array(W*H);
   for(var i=0;i<W*H;i++)gray[i]=0.299*px[i*4]+0.587*px[i*4+1]+0.114*px[i*4+2];
   S.grayCache={W:W,H:H,gray:gray};
  }
  var G=S.grayCache,g=G.gray;
  var x0=Math.max(0,Math.floor((el.box.x0-0.22)*W)),x1=Math.min(W,Math.ceil((el.box.x1+0.22)*W));
  var y0=Math.max(1,Math.floor(el.box.y0*H)),y1=Math.min(H-1,Math.ceil(el.box.y1*H));
  if(y1-y0<30||x1-x0<20)return null;
  var prof=new Float32Array(y1-y0);
  for(var yy=y0;yy<y1;yy++){
   var s=0,n=0;
   for(var xx=x0;xx<x1;xx+=2){s+=Math.abs(g[yy*W+xx]-g[(yy-1)*W+xx]);n++}
   prof[yy-y0]=n?s/n:0;
  }
  var bestLag=0,bestScore=0;
  for(var lag=4;lag<=Math.min(90,prof.length-4);lag++){
   var score=0,cnt=0;
   for(var j=0;j+lag<prof.length;j++){score+=prof[j]*prof[j+lag];cnt++}
   score/=Math.max(1,cnt);
   /* prefer fundamental period over multiples */
   score/=1+lag/90;
   if(score>bestScore){bestScore=score;bestLag=lag}
  }
  if(!bestLag)return null;
  var scale=S.img.naturalWidth/W; /* analysis px -> photo px */
  var periodPhotoPx=bestLag*scale;
  /* choose course height giving a plausible scale */
  var options=[2.625,8].map(function(course){
   return{ppi:periodPhotoPx/course,course:course};
  }).filter(function(o){return o.ppi>3&&o.ppi<160});
  if(!options.length)return null;
  var pick=options.sort(function(a,b){
   return Math.abs(Math.log(a.ppi/28))-Math.abs(Math.log(b.ppi/28));
  })[0];
  return{ppi:pick.ppi,conf:42,y:(el.box.y0+el.box.y1)/2,sym:'🧱'};
 }catch(e){return null}
}
function surroundingReferences(el){
 var refsX=[],refsY=[];
 var cy=(el.box.y0+el.box.y1)/2;
 var tape=ppiNow();
 if(tape){refsX.push({ppi:tape,conf:98,y:cy,sym:'📏'});
           refsY.push({ppi:tape,conf:98,y:cy,sym:'📏'})}
 if(S.ocr&&S.ocr.length&&tape){
  refsX.push({ppi:tape,conf:90,y:cy,sym:'🔢'});
 }
 if(!tape&&S.tapeAuto&&S.tapeAuto.ppi){
  var tConf=S.tapeAuto.conf||70,tY=(S.tapeAuto.cy==null?cy:S.tapeAuto.cy);
  refsX.push({ppi:S.tapeAuto.ppi,conf:tConf,y:tY,sym:'📏'});
  refsY.push({ppi:S.tapeAuto.ppi,conf:tConf,y:tY,sym:'📏'});
 }
 if(S.scene)S.scene.elements.forEach(function(o){
  if(o===el||o.type==='wall'||o.type==='floor')return;
  var oy=(o.box.y0+o.box.y1)/2;
  var dist=Math.hypot((o.box.x0+o.box.x1-el.box.x0-el.box.x1)/2,oy-cy);
  var near=1/(1+dist*1.6);
  if(o.userW>0)refsX.push({ppi:pxDist(o.quad[0],o.quad[1])/o.userW,conf:97*near+8,y:oy,sym:'✏️'});
  if(o.userH>0)refsY.push({ppi:pxDist(o.quad[0],o.quad[3])/o.userH,conf:97*near+8,y:oy,sym:'✏️'});
  var std=STANDARD_SIZES[o.type];
  if(std&&!o.added){
   var conf=Math.max(30,(o.conf||55)*0.82)*near+6;
   if(std.w&&!(o.userW>0))refsX.push({ppi:pxDist(o.quad[0],o.quad[1])/std.w,conf:conf,y:oy,sym:std.sym});
   if(std.h&&!(o.userH>0))refsY.push({ppi:pxDist(o.quad[0],o.quad[3])/std.h,conf:conf,y:oy,sym:std.sym});
  }
  if(o.type==='stairs'&&(o.stepCount||o.autoSteps)){
   var steps=o.stepCount||o.autoSteps;
   refsY.push({ppi:pxDist(o.quad[0],o.quad[3])/(steps*7.5),conf:52*near+6,y:oy,sym:'🪜'});
  }
 });
 var brick=brickCoursePpi(el);
 if(brick){refsY.push(brick);refsX.push({ppi:brick.ppi,conf:brick.conf-8,y:brick.y,sym:'🧱'})}
 return{x:refsX,y:refsY};
}
function estimateFromSurroundings(el){
 if(!el||!S.img)return null;
 var refs=surroundingReferences(el);
 var cy=(el.box.y0+el.box.y1)/2;
 var wPx=pxDist(el.quad[0],el.quad[1]),hPx=pxDist(el.quad[0],el.quad[3]);
 /* Selected item itself is a labelled reference (e.g. door 36x80):
    low weight, so tape/brick/neighbours around the drawing outvote
    it, but a traced door still measures when surroundings are weak. */
 var std=STANDARD_SIZES[el.type];
 var doorW=(el.type==='door')?(parseFloat(($('doorAssumeIn')||{}).value)||36):null;
 if(std){
  if(std.w)refs.x.push({ppi:wPx/(doorW||std.w),conf:38,y:cy,sym:std.sym});
  if(std.h)refs.y.push({ppi:hPx/std.h,conf:38,y:cy,sym:std.sym});
 }
 var cx=combineReferences(refs.x,cy),cyv=combineReferences(refs.y,cy);
 if(!cx&&!cyv){
  var sm=standardItemMeasure(std,wPx,hPx);
  if(!sm)return null;
  if(!(el.userW>0))el.autoW=Math.max(4,sm.w);
  if(!(el.userH>0))el.autoH=Math.max(4,sm.h);
  el.measureConf=sm.conf;el.measureRange=sm.rangePct;
  el.measureRefs=(std?std.sym:'')+'~';el.measureCount=1;
  applyStandardCheck(el);
  return el;
 }
 if(!cx)cx=cyv;if(!cyv)cyv=cx;
 if(!(el.userW>0))el.autoW=Math.max(4,wPx/cx.ppi);
 if(!(el.userH>0))el.autoH=Math.max(4,hPx/cyv.ppi);
 el.measureConf=Math.round((cx.conf+cyv.conf)/2);
 el.measureRange=Math.max(cx.rangePct,cyv.rangePct);
 /* Door aspect cross-check: a real door is about 80/36 = 2.2x taller
    than wide. If weak references give a far-off shape, blend halfway
    (in log space, area kept) toward door proportions and widen ±. */
 if(el.type==='door'&&!(el.userW>0)&&!(el.userH>0)&&el.measureConf<62){
  var asp=el.autoH/Math.max(1,el.autoW),want=80/(doorW||36);
  if(asp<want*0.76||asp>want*1.32){
   var area=el.autoW*el.autoH;
   var blend=Math.exp((Math.log(asp)+Math.log(want))/2);
   el.autoW=Math.sqrt(area/blend);el.autoH=el.autoW*blend;
   el.measureRange=Math.max(el.measureRange,14);
  }
 }
 el.measureRefs=(cx.syms.concat(cyv.syms)).filter(function(s,i,a){return a.indexOf(s)===i}).join('');
 el.measureCount=cx.count+cyv.count;
 applyStandardCheck(el);
 return el;
}
function recalibrateFromTyped(source){
 if(S.recalibrating||!S.scene)return;
 S.recalibrating=true;
 S.scene.elements.forEach(function(o){
  if(o!==source&&!(o.userW>0)&&!(o.userH>0))estimateFromSurroundings(o);
 });
 S.recalibrating=false;
}
function initElementMeasures(el){
 if(el.autoW==null||el.autoH==null)estimateFromSurroundings(el);
 var ppi=sceneScalePpi();
 if(el.autoW==null)el.autoW=Math.max(6,pxDist(el.quad[0],el.quad[1])/ppi);
 if(el.autoH==null)el.autoH=(el.type==='wall'||el.type==='floor')?(parseFloat(($('railHeightIn')||{}).value)||36):Math.max(6,pxDist(el.quad[0],el.quad[3])/ppi);
 if(isFillable(el)){
  if(!el.fillRecommended)el.fillRecommended=recommendedFill(el);
  /* fillChoice stays null until user taps Door or Window */
 }
 if(el.type==='stairs'){
  if(el.autoSteps==null)el.autoSteps=el.stepCount||el.treads||4;
  if(el.riseIn==null)el.riseIn=Math.round(clamp(el.autoH/Math.max(1,el.autoSteps),4,10)*4)/4;
  if(el.treadIn==null)el.treadIn=11;
  if(el.runIn==null)el.runIn=el.autoSteps*el.treadIn;
 }
 return el;
}
function elW(el){return el.userW>0?el.userW:(el.autoW||0)}
function elH(el){return el.userH>0?el.userH:(el.autoH||0)}
function elSteps(el){return el.userSteps>0?el.userSteps:(el.autoSteps||el.stepCount||0)}
function renumberScene(){
 if(!S.scene)return;var counts={},totals={};
 S.scene.elements.forEach(function(e){totals[e.type]=(totals[e.type]||0)+1});
 S.scene.elements.forEach(function(e){
  counts[e.type]=(counts[e.type]||0)+1;
  var base=e.baseLabel||(e.type==='stairs'?(e.subtype==='full'?'Stairs':'Steps'):TYPE_SINGULAR[e.type]);
  e.label=totals[e.type]>1?base+' '+counts[e.type]:base;
 });
}
function prepareSceneElements(){
 if(!S.scene)return;
 S.scene.elements.forEach(function(el,i){el.id=el.id||('el'+i+'-'+el.type);initElementMeasures(el)});
 renumberScene();
}
function editedSummary(){
 if(!S.scene)return'';
 var parts=[];
 S.scene.elements.forEach(function(el){
  var fillNote=isFillable(el)?(fillChoiceOf(el)?(' — fill with '+fillChoiceOf(el)):' — pick door/window fill'):'';
  if(el.added)parts.push(el.label+' added by you: '+fmtIn(elW(el))+' × '+fmtIn(elH(el))+fillNote);
  else if(el.userW>0||el.userH>0||el.userSteps>0)
   parts.push(el.label+': we measured '+fmtIn(el.autoW)+' × '+fmtIn(el.autoH)+' — you changed it to '+fmtIn(elW(el))+' × '+fmtIn(elH(el))+(el.type==='stairs'?(', '+elSteps(el)+' steps'):'')+fillNote);
 });
 return parts.join('; ');
}
function syncManualFields(){
 function set(id,v){var e=$(id);if(e)e.value=v}
 set('manWFt',Math.floor(S.widthIn/12));set('manWIn',Math.round((S.widthIn%12)*4)/4);
 set('manHFt',Math.floor(S.heightIn/12));set('manHIn',Math.round((S.heightIn%12)*4)/4);
}
function resizeQuadToMeasures(el,oldW,oldH){
 var ppi=sceneScalePpi();
 var curW=pxDist(el.quad[0],el.quad[1])/ppi,curH=pxDist(el.quad[0],el.quad[3])/ppi;
 var sx=curW>0?clamp(elW(el)/curW,0.25,4):1,sy=curH>0?clamp(elH(el)/curH,0.25,4):1;
 var cx=(el.quad[0].x+el.quad[1].x+el.quad[2].x+el.quad[3].x)/4;
 var by=(el.quad[2].y+el.quad[3].y)/2;
 el.quad=el.quad.map(function(p){return{x:clamp(cx+(p.x-cx)*sx,0.005,0.995),y:clamp(by+(p.y-by)*sy,0.005,0.995)}});
 el.box={x0:Math.min(el.quad[0].x,el.quad[3].x),y0:Math.min(el.quad[0].y,el.quad[1].y),
         x1:Math.max(el.quad[1].x,el.quad[2].x),y1:Math.max(el.quad[2].y,el.quad[3].y)};
 if(el.type==='stairs'){
  el.angle=Math.round(Math.atan2(el.riseIn||7,el.treadIn||11)*180/Math.PI);
  el.slopeLine=[{x:el.quad[3].x,y:el.quad[3].y},{x:el.quad[1].x,y:el.quad[1].y}];
  S.pts.diag=el.slopeLine.map(function(p){return{x:p.x,y:p.y}});
 }
}
function suggestDesignFor(el){/* never choose for the user */}
function applyEditedToPlacement(el,announce){
 if(!el)return;
 initElementMeasures(el);
 if(el.userW>0||el.userH>0)recalibrateFromTyped(el);
 S.widthIn=elW(el);S.heightIn=elH(el);S.measured=true;
 syncManualFields();
 if(el.type!=='wall'&&el.type!=='floor'){
  S.sceneQuad=el.quad.map(function(p){return{x:p.x,y:p.y}});
  S.fitQuad=S.sceneQuad.map(function(p){return{x:p.x,y:p.y}});
  S.fitSource='your edited '+el.label.toLowerCase()+' measurements';
 }
 S.fitManual=false;S.fitDirty=false;S.measureNote=editedSummary();
 suggestDesignFor(el);
 renderDesignResult();buildModel();renderOverlay();renderQuote();
 if(announce)editMsg(el.label+' set to '+fmtIn(S.widthIn)+' wide × '+fmtIn(S.heightIn)+' high. That size drives the design, 3D model, estimate and quote.');
}

/* ---------- one-tap touch parameters ----------
   Tap a measurement line/label on the photo, or one parameter chip, and
   only that parameter's editor opens. One parameter active at a time.
   Just the lines highlight on the photo — small labels, no big popup. */
function paramPulse(elm){
 if(!elm)return;
 elm.classList.remove('parampulse');void elm.offsetWidth;elm.classList.add('parampulse');
}
function refreshAfterParam(el,dimensional){
 if(el&&dimensional){applyEditedToPlacement(el,false)}
 else{
  renderCatalog();renderDesignResult();buildModel();renderOverlay();renderQuote();
 }
 drawMeasure();
 if(typeof renderEditListOnly==='function')renderEditListOnly();
 if(typeof updateCompare==='function')updateCompare();
 renderParamControls(true);
}
function setElementSize(el,w,h){
 if(!el)return;
 var oldW=elW(el),oldH=elH(el);
 if(w>0)el.userW=w;
 if(h>0)el.userH=h;
 el.edited=true;
 resizeQuadToMeasures(el,oldW,oldH);
}
function paramDefs(){
 var el=selectedEl(),defs=[];
 var W=el?elW(el):S.widthIn,H=el?elH(el):S.heightIn;
 defs.push({id:'width',label:'Width',value:fmtIn(W),kind:'number',unit:'inches',step:1,min:6,
  get:function(){return el?elW(el):S.widthIn},
  set:function(v){if(el)setElementSize(el,v,0);else{S.widthIn=v;syncManualFields();S.fitDirty=true}}});
 defs.push({id:'height',label:'Height',value:fmtIn(H),kind:'number',unit:'inches',step:1,min:6,
  get:function(){return el?elH(el):S.heightIn},
  set:function(v){if(el)setElementSize(el,0,v);else{S.heightIn=v;syncManualFields();S.fitDirty=true}}});
 defs.push({id:'area',label:'Square feet',value:(W*H/144).toFixed(1)+' sq ft',kind:'number',unit:'sq ft',step:1,min:1,
  get:function(){return Math.round(((el?elW(el):S.widthIn)*(el?elH(el):S.heightIn)/144)*10)/10},
  set:function(v){var w=el?elW(el):S.widthIn;if(w>0){var h=v*144/w;
    if(el)setElementSize(el,0,h);else{S.heightIn=h;syncManualFields();S.fitDirty=true}}}});
 if(el&&(el.type==='stairs'||el.type==='spiral')){
  defs.push({id:'steps',label:'Steps',value:String(elSteps(el)),kind:'number',unit:'steps',step:1,min:1,max:40,
   get:function(){return elSteps(el)},
   set:function(v){el.userSteps=Math.max(1,Math.round(v));el.edited=true;
     setElementSize(el,0,elSteps(el)*(el.riseIn||7))}});
  defs.push({id:'rise',label:'Rise',value:(el.riseIn||7)+' in',kind:'number',unit:'inches',step:0.25,min:3,max:12,
   get:function(){return el.riseIn||7},
   set:function(v){el.riseIn=v;el.edited=true;setElementSize(el,0,elSteps(el)*v)}});
  defs.push({id:'tread',label:'Tread',value:(el.treadIn||11)+' in',kind:'number',unit:'inches',step:0.25,min:6,max:18,
   get:function(){return el.treadIn||11},
   set:function(v){el.treadIn=v;el.runIn=elSteps(el)*v;el.edited=true;
     el.angle=Math.round(Math.atan2(el.riseIn||7,v)*180/Math.PI)}});
  defs.push({id:'angle',label:'Angle',value:Math.round(el.angle||35)+'°',kind:'number',unit:'degrees',step:1,min:10,max:55,
   get:function(){return Math.round(el.angle||35)},
   set:function(v){el.angle=v;el.riseIn=Math.round(Math.tan(v*Math.PI/180)*(el.treadIn||11)*4)/4;
     el.edited=true;setElementSize(el,0,elSteps(el)*el.riseIn)}});
 }
 if(isFillable(el)){
  defs.push({id:'fill',label:'Fill type',value:fillChoiceOf(el)==='window'?'Window':(fillChoiceOf(el)==='door'?'Door':'Pick'),kind:'options',
   options:[{value:'door',label:'🚪 Door'},{value:'window',label:'🪟 Window'}],
   get:function(){return fillChoiceOf(el)},
   set:function(v){el.fillChoice=v;el.edited=true}});
 }
 if((S.design&&S.design.kind==='spiral')||(el&&el.type==='spiral')){
  defs.push({id:'diameter',label:'Diameter',value:S.spiralDia+' in',kind:'options',
   options:[48,54,60,66,72].map(function(v){return{value:String(v),label:v+' in'}}),
   get:function(){return String(S.spiralDia)},
   set:function(v){S.spiralDia=+v;var d=$('spiralDia');if(d)d.value=String(v);
     if(S.design&&S.design.kind==='spiral'){S.widthIn=S.spiralDia;S.fitDirty=true}}});
  defs.push({id:'turn',label:'Turn',value:S.spiralRot+'°',kind:'options',
   options:[180,270,360,450].map(function(v){return{value:String(v),label:v+'°'}}),
   get:function(){return String(S.spiralRot)},
   set:function(v){S.spiralRot=+v;var d=$('spiralRot');if(d)d.value=String(v)}});
 }
 defs.push({id:'finish',label:'Finish',value:S.finish.name,kind:'options',
  options:FINISHES.map(function(f){return{value:f.name,label:f.name}}),
  get:function(){return S.finish.name},
  set:function(v){S.finish=finishByName(v);var fn=$('finishName');if(fn)fn.textContent=v}});
 defs.push({id:'spacing',label:'Spacing',value:S.spacing+' in',kind:'options',
  options:[3,4,5,6].map(function(v){return{value:String(v),label:v+' in'}}),
  get:function(){return String(S.spacing)},
  set:function(v){S.spacing=+v;var d=$('spacing');if(d)d.value=String(v)}});
 defs.push({id:'topRail',label:'Top rail',value:S.topRail,kind:'options',
  options:[{value:'flat',label:'Flat'},{value:'round',label:'Round'},
           {value:'spear',label:'Spear'},{value:'none',label:'None'}],
  get:function(){return S.topRail},
  set:function(v){S.topRail=v;var d=$('topRail');if(d)d.value=v}});
 if(el||S.fitQuad){
  defs.push({id:'corner',label:'Corner',value:String((S.nudgeCorner||0)+1),kind:'options',
   options:[0,1,2,3].map(function(v){return{value:String(v),label:'Corner '+(v+1)}}),
   get:function(){return String(S.nudgeCorner||0)},
   set:function(v){S.nudgeCorner=+v;drawMeasure()}});
 }
 return defs;
}
function renderParamControls(preserveFocus){
 var hosts=document.querySelectorAll('.paramhost');
 if(!hosts.length)return;
 var defs=paramDefs(),el=selectedEl();
 var PICON={width:'↔️',height:'↕️',area:'⬜',steps:'🪜',rise:'↕️',tread:'↔️',angle:'📐',fill:'🚪',diameter:'⭕',turn:'🔄',finish:'🎨',spacing:'↔️',topRail:'〰️',corner:'📍'};
 if(S.activeParam&&!defs.some(function(d){return d.id===S.activeParam}))S.activeParam=null;
 hosts.forEach(function(host){
  var focused=preserveFocus&&host.contains(document.activeElement);
  var focusVal=focused?document.activeElement.value:null;
  var wasParamInput=focused&&document.activeElement.classList&&
    document.activeElement.classList.contains('paraminput');
  var html='<div class="paramchips" role="group" aria-label="Tap one parameter to edit it">';
  defs.forEach(function(d){
   html+='<button type="button" class="paramchip'+(S.activeParam===d.id?' sel':'')+
     '" data-param="'+d.id+'" aria-pressed="'+(S.activeParam===d.id)+'">'+
     '<span class="sym" aria-hidden="true">'+(PICON[d.id]||'👆')+'</span> '+d.label+' <strong>'+d.value+'</strong></button>';
  });
  html+='</div>';
  var active=defs.filter(function(d){return d.id===S.activeParam})[0];
  if(active){
   html+='<div class="parameditor" data-active-param="'+active.id+'">'+
     '<span class="parameditorlabel">✏️ '+(PICON[active.id]||'👆')+' '+active.label+'</span>';
   if(active.kind==='number'){
    html+='<div class="paramstepper">'+
     '<button type="button" class="paramstep" data-step="-1" aria-label="Decrease '+active.label+'">−</button>'+
     '<label class="paraminputwrap"><input class="paraminput" type="number" inputmode="decimal" '+
       'min="'+(active.min||0)+'" '+(active.max?'max="'+active.max+'" ':'')+
       'step="'+active.step+'" value="'+active.get()+'" aria-label="'+active.label+' in '+active.unit+'">'+
       '<span>'+active.unit+'</span></label>'+
     '<button type="button" class="paramstep" data-step="1" aria-label="Increase '+active.label+'">+</button></div>';
   }else{
    html+='<div class="paramoptions">'+active.options.map(function(o){
      return '<button type="button" class="paramoption'+(String(active.get())===String(o.value)?' sel':'')+
        '" data-value="'+o.value+'" aria-label="'+o.label+'" title="'+o.label+'" aria-pressed="'+(String(active.get())===String(o.value))+'">'+o.label+'</button>';
    }).join('')+'</div>';
    if(active.id==='corner'){
     html+='<div class="paramoptions paramnudge">'+
      [['-1,0','← Left'],['0,-1','↑ Up'],['0,1','↓ Down'],['1,0','→ Right']].map(function(n){
        return '<button type="button" class="paramoption" data-nudge="'+n[0]+'">'+n[1]+'</button>';
      }).join('')+'</div>';
    }
   }
   html+='</div>';
  }
  host.innerHTML=html;
  host.querySelectorAll('.paramchip').forEach(function(chip){
   chip.addEventListener('click',function(){
    paramPulse(chip);
    activateParam(chip.dataset.param,true,host);
   });
  });
  if(!active)return;
  var dimensional=['width','height','area','steps','rise','tread','angle','fill'].indexOf(active.id)>-1;
  host.querySelectorAll('.paramstep').forEach(function(btn){
   btn.addEventListener('click',function(){
    if(el)pushSceneUndo();
    var v=(+active.get()||0)+(+btn.dataset.step)*active.step;
    if(active.min!=null)v=Math.max(active.min,v);
    if(active.max!=null)v=Math.min(active.max,v);
    active.set(Math.round(v*100)/100);
    refreshAfterParam(el,dimensional);
    var ed=host.querySelector('.parameditor');paramPulse(ed);
   });
  });
  var input=host.querySelector('.paraminput');
  if(input){
   if(focused&&focusVal!=null)input.value=focusVal;
   input.addEventListener('focus',function(){if(el)pushSceneUndo();paramPulse(input)});
   input.addEventListener('input',function(){
    var v=parseFloat(input.value);
    if(!(v>0))return;
    if(active.min!=null)v=Math.max(active.min,v);
    if(active.max!=null)v=Math.min(active.max,v);
    active.set(v);
    refreshAfterParam(el,dimensional);
   });
   input.addEventListener('change',function(){renderParamControls(false);drawMeasure()});
   if(wasParamInput){ /* typing must not lose the keypad/focus on re-render */
     try{input.focus({preventScroll:true})}catch(e){input.focus()}
     try{input.setSelectionRange(input.value.length,input.value.length)}catch(e){}
   }
  }
  host.querySelectorAll('.paramoption').forEach(function(btn){
   btn.addEventListener('click',function(){
    if(btn.dataset.nudge){
     var target=el||null,quad=target?target.quad:S.fitQuad;
     if(!quad)return;
     if(target)pushSceneUndo();
     var parts=btn.dataset.nudge.split(','),step=0.0035,p=quad[S.nudgeCorner||0];
     p.x=clamp(p.x+(+parts[0])*step,-0.05,1.05);
     p.y=clamp(p.y+(+parts[1])*step,-0.05,1.05);
     if(target){target.edited=true;
       target.box={x0:Math.min(quad[0].x,quad[3].x),y0:Math.min(quad[0].y,quad[1].y),
                   x1:Math.max(quad[1].x,quad[2].x),y1:Math.max(quad[2].y,quad[3].y)}}
     else S.fitManual=true;
     refreshAfterParam(target,!!target);
     if(typeof applyOverlay==='function')applyOverlay();
     return;
    }
    if(el&&dimensional)pushSceneUndo();
    active.set(btn.dataset.value);
    refreshAfterParam(el,dimensional);
    if(el&&active.id==='fill'){renderSceneChips();renderEditPanel()}
   });
  });
 });
}
function activateParam(id,focus,host){
 S.activeParam=id;
 renderParamControls(false);
 var scope=host||document;
 var chip=scope.querySelector('.paramchip[data-param="'+id+'"]')||
          document.querySelector('.paramchip[data-param="'+id+'"]');
 paramPulse(chip);
 if(focus){
  var input=(host&&host.querySelector('.paraminput'))||
            document.querySelector('.paramhost .paraminput');
  var opt=(host&&host.querySelector('.paramoption.sel'))||
          document.querySelector('.paramhost .paramoption.sel');
  var target=input||opt;
  if(target){
   try{target.focus({preventScroll:false})}catch(e){target.focus()}
   if(input&&input.select)input.select();
   paramPulse(target.closest?target.closest('.parameditor'):target);
  }
 }
 var el=selectedEl();
 editMsg('Editing one parameter: '+id+(el?' for '+el.label:'')+'. Tap another chip or measurement line to switch.');
}

function editMsg(t){setSymbolMsg($('editMsg'),t)}
function selectedEl(){return (S.scene&&S.sceneSel!=null)?S.scene.elements[S.sceneSel]:null}
function selectElement(i,announce){
 var target=S.scene?S.scene.elements[i]:null;
 if(!target){S.sceneSel=null;renderSceneChips();renderEditPanel();drawMeasure();return}
 S.addType=null;S.editType=target.type;S.sceneSel=i; /* replaces any previous selection */
 var el=selectedEl();
 if(el&&!el.added&&!el.snapped)snapQuadToEdges(el);
 renderSceneChips();renderEditPanel();drawMeasure();renderQuote();renderParamControls(false);
 if(el&&announce)editMsg(el.label+' selected — the one object for this photo. Type your exact measurements below, or drag its corner dots.');
}
function ftInInputs(prefix,label,totalIn){
 var ft=Math.floor(totalIn/12),inn=Math.round((totalIn-ft*12)*4)/4;
 return '<label>'+label+' ′<input id="'+prefix+'Ft" type="number" inputmode="decimal" min="0" step="1" value="'+ft+'"></label>'+
        '<label>'+label+' in<input id="'+prefix+'In" type="number" inputmode="decimal" min="0" step="0.25" value="'+inn+'"></label>';
}
function readFtIn(prefix){
 var f=parseFloat(($(prefix+'Ft')||{}).value)||0,i=parseFloat(($(prefix+'In')||{}).value)||0;
 return f*12+i;
}
function renderEditTypeSelector(){
 var wrap=$('editTypeSelector');if(!wrap)return;
 wrap.innerHTML='';
 TYPE_ORDER.forEach(function(t,ti){
  if(ti===PRIMARY_TYPES.length){
   var sep=document.createElement('p');sep.className='editstep secondarytypes';
   sep.innerHTML='<strong>More categories</strong>';wrap.appendChild(sep);
  }
  var n=typeCount(t),b=document.createElement('button');b.type='button';
  b.className='edittypebtn'+(S.editType===t?' sel':'')+(ti>=PRIMARY_TYPES.length?' secondary':'');
  b.setAttribute('aria-pressed',S.editType===t?'true':'false');
  b.setAttribute('aria-label',TYPE_NAMES[t]+', '+n+' found');b.title=TYPE_NAMES[t];b.innerHTML=iconImg(TYPE_ICON[t],TYPE_NAMES[t])+'<span class="symlab">'+TYPE_NAMES[t]+'</span><small>'+n+' found</small>';
  b.addEventListener('click',function(){setEditType(t,true)});
  wrap.appendChild(b);
 });
 renderSelectedSummary();
 var st=$('editSelectionStatus');if(st)st.textContent=selectionStatusText();
 var add=$('editAddBtn');
 if(add)add.innerHTML=S.editType?(iconImg(TYPE_ICON[S.editType],'Add '+TYPE_SINGULAR[S.editType],'iconimg-sm')+symHtml('➕','Add')):symHtml('👆','Pick');add.setAttribute('aria-label',S.editType?('Add '+TYPE_SINGULAR[S.editType]):'Pick a category first');
 var tog=$('showOtherTypes');if(tog)tog.checked=!!S.showOtherTypes;
}
function renderSelectedSummary(){
 var wrap=$('selectedSummary');if(!wrap)return;
 var el=selectedEl();
 if(!el){wrap.innerHTML='<p class="muted">No object selected yet.</p>';return}
 var d=S.design,est=d?estimate():0;
 wrap.innerHTML='<h4 style="margin:10px 0 4px">✔️ Selected object</h4>'+
  '<div class="selectedrow"><span class="scenedot" style="background:'+(SCENE_COLORS[el.type]||'#888')+'"></span>'+
  '<span class="selectedname">'+iconImg(TYPE_ICON[el.type]||'open-space',el.label,'iconimg-sm')+' <strong>'+el.label+'</strong><small>'+fmtIn(elW(el))+' × '+fmtIn(elH(el))+
  (standardCheckText(el)?(' · <span class="'+(el.standardCheck.status==='warn'?'std-warn':'std-ok')+'">'+standardCheckText(el)+'</span>'):'')+
  (el.measureConf?(' · '+el.measureConf+'% ±'+el.measureRange+'%'):'')+'</small></span>'+
  '<button type="button" class="smallbtn" data-edit-idx="'+S.sceneSel+'" aria-label="Edit selected object">✏️ Edit</button></div>';
 wrap.querySelectorAll('[data-edit-idx]').forEach(function(b){
  b.addEventListener('click',function(){selectElement(+b.dataset.editIdx,true)});
 });
}
function renderEditPanel(){
 var list=$('editList'),ed=$('editEditor');if(!list||!ed)return;
 enforceSingleSelection();
 var btn=$('editBoxesBtn');
 if(btn){btn.innerHTML=symHtml('⬜',S.editMode?'On':'Off');btn.setAttribute('aria-label','Edit boxes on photo');btn.setAttribute('aria-pressed',S.editMode?'true':'false')}
 renderEditTypeSelector();
 list.innerHTML='';
 if(!S.scene||!S.scene.elements.length){
  ed.innerHTML='<p class="muted">Scan a photo, then pick one object.</p>';
  return;
 }
 prepareSceneElements();
 if(!S.editType){
  ed.innerHTML='<p class="muted">Pick a category above.</p>';
  return;
 }
 var shown=0;
 S.scene.elements.forEach(function(el,i){
  if(el.type!==S.editType)return; /* only the chosen type is listed/selectable */
  shown++;
  var b=document.createElement('button');b.type='button';
  b.className='edititem'+(selectedIndices().indexOf(i)>-1?' sel':'')+(S.sceneSel===i?' editing':'');
  var tag=el.added?'➕':((el.userW>0||el.userH>0||el.userSteps>0)?'✏️':el.conf+'%');
  if(el.openState&&el.type!=='open-space')tag+=' ⬜';
  if(isFillable(el)&&fillChoiceOf(el))tag+=' '+(fillChoiceOf(el)==='window'?'🪟':'🚪');
  b.setAttribute('aria-label',el.label);b.innerHTML=iconImg(TYPE_ICON[el.type]||'open-space',el.label,'iconimg-sm')+' '+el.label+' · '+tag+
   '<small>'+symbolOnly(fmtIn(elW(el)))+' × '+symbolOnly(fmtIn(elH(el)))+
   (el.type==='stairs'?(' · 🪜 '+elSteps(el)+' · '+Math.round(el.angle||35)+'°'):'')+
   '</small>';
  b.dataset.index=i;b.setAttribute('aria-pressed',selectedIndices().indexOf(i)>-1?'true':'false');
  b.addEventListener('click',function(){selectElement(i,true)});
  list.appendChild(b);
 });
 if(!shown)list.innerHTML='<p class="muted">None found. Tap Add.</p>';
 var el=selectedEl();
 if(!el){ed.innerHTML='<p class="muted">Pick one object above.</p>';return}
 var stepsHtml='';
 if(el.type==='stairs'||el.type==='spiral'){
  stepsHtml='<div class="editfields">'+
   '<label>Steps <input id="edSteps" type="number" inputmode="numeric" min="1" max="40" step="1" value="'+elSteps(el)+'"></label>'+
   '<label>Rise (in) <input id="edRise" type="number" inputmode="decimal" min="3" max="12" step="0.25" value="'+(el.riseIn||7)+'"></label>'+
   '<label>Tread (in) <input id="edTread" type="number" inputmode="decimal" min="6" max="18" step="0.25" value="'+(el.treadIn||11)+'"></label>'+
   '<label>Run (in) <input id="edRun" type="number" inputmode="decimal" min="6" step="1" value="'+Math.round(el.runIn||elSteps(el)*(el.treadIn||11))+'"></label></div>';
 }
 var fillHtml='';
 if(isFillable(el)){
  var fc=fillChoiceOf(el),fr=el.fillRecommended||recommendedFill(el);
  fillHtml='<div class="fillbox">'+
   '<div class="typebtns filltoggle" role="group" aria-label="Fill type">'+
   '<button type="button" class="typebtn fillbtn'+(fc==='door'?' sel':'')+'" data-fill="door" aria-pressed="'+(fc==='door')+'" aria-label="Door fill">'+iconImg('door','Door','iconimg-sm')+'<span class="symlab">Door</span></button>'+
   '<button type="button" class="typebtn fillbtn'+(fc==='window'?' sel':'')+'" data-fill="window" aria-pressed="'+(fc==='window')+'" aria-label="Window fill">'+iconImg('window','Window','iconimg-sm')+'<span class="symlab">Window</span></button>'+
   '</div></div>';
 }
 ed.innerHTML=
  '<h4 style="margin:14px 0 4px">'+selectionStatusText()+'</h4>'+
  fillHtml+
  ''+
  '<div class="paramhost" id="paramHostEdit"></div>'+
  '<div class="compare" id="edCompare"></div>'+
  '<div class="snaprow"><button class="bigbtn alt symbtn" id="edSnap" type="button" aria-label="Snap highlight to edges">'+symHtml('🎯','Snap')+'</button></div>'+
  ''+
  '<div class="nudgerow" id="edCorners">'+[0,1,2,3].map(function(ci){return '<button type="button" class="smallbtn cornerbtn'+(S.nudgeCorner===ci?' sel':'')+'" data-corner="'+ci+'">📍 '+(ci+1)+'</button>'}).join('')+'</div>'+
  '<div class="nudgerow"><button type="button" class="smallbtn" data-nudge="-1,0" aria-label="Nudge corner left">←</button>'+
  '<button type="button" class="smallbtn" data-nudge="0,-1" aria-label="Nudge corner up">↑</button>'+
  '<button type="button" class="smallbtn" data-nudge="0,1" aria-label="Nudge corner down">↓</button>'+
  '<button type="button" class="smallbtn" data-nudge="1,0" aria-label="Nudge corner right">→</button></div>'+
  '<div class="editfields">'+ftInInputs('edW','↔️',elW(el))+ftInInputs('edH','↕️',elH(el))+'</div>'+
  stepsHtml+
  '<h4 style="margin:14px 0 4px">📐</h4>'+
  ''+
  '<div class="editfields">'+ftInInputs('plW','↔️',S.widthIn)+ftInInputs('plH','↕️',S.heightIn)+'</div>'+
  '<p class="muted">🔄</p><div class="typebtns" id="edTypes"></div>'+
  '<div class="btnrow"><button class="bigbtn alt" id="edResetItem" type="button" aria-label="Reset this one">↺</button>'+
  '<button class="bigbtn alt" id="edDelete" type="button" aria-label="Delete this one">🗑️</button></div>';
 updateCompare();
 ed.querySelectorAll('.fillbtn').forEach(function(b){
  b.addEventListener('click',function(){
   pushSceneUndo();
   el.fillChoice=b.dataset.fill;el.edited=true;S.activeParam='fill';
   applyEditedToPlacement(el,false);
   renderSceneChips();renderEditPanel();drawMeasure();
   editMsg('Fill this open space with a '+el.fillChoice+': opening size '+fmtIn(elW(el))+' × '+fmtIn(elH(el))+
     '. Pick one design to fit into the opening. Type exact opening measurements below if ours are off.');
  });
 });
 renderParamControls();
 var snapBtn=$('edSnap');
 if(snapBtn)snapBtn.addEventListener('click',function(){
  pushSceneUndo();
  var moved=snapQuadToEdges(el);
  applyEditedToPlacement(el,false);drawMeasure();renderEditListOnly();updateCompare();
  editMsg(moved?('Highlight snapped to the edges of '+el.label+'. Drag a corner (magnifier shows) or nudge it if it still needs a touch. Your typed measurements did not change.')
               :('Highlight is already on the strongest edges we can see for '+el.label+'. Drag a corner or nudge it for a finer fit.'));
 });
 ed.querySelectorAll('.cornerbtn').forEach(function(b){
  b.addEventListener('click',function(){S.nudgeCorner=+b.dataset.corner;S.activeParam='corner';renderEditPanel();drawMeasure();renderParamControls(false)});
 });
 ed.querySelectorAll('[data-nudge]').forEach(function(b){
  b.addEventListener('click',function(){
   pushSceneUndo();
   var parts=b.dataset.nudge.split(','),step=0.0035;
   var p=el.quad[S.nudgeCorner];
   p.x=clamp(p.x+(+parts[0])*step,0.005,0.995);
   p.y=clamp(p.y+(+parts[1])*step,0.005,0.995);
   el.box={x0:Math.min(el.quad[0].x,el.quad[3].x),y0:Math.min(el.quad[0].y,el.quad[1].y),
           x1:Math.max(el.quad[1].x,el.quad[2].x),y1:Math.max(el.quad[2].y,el.quad[3].y)};
   el.edited=true;applyEditedToPlacement(el,false);drawMeasure();renderEditListOnly();updateCompare();
  });
 });
 var types=$('edTypes');
 TYPE_ORDER.forEach(function(t){
  var b=document.createElement('button');b.type='button';
  b.className='typebtn'+(el.type===t?' sel':'');b.setAttribute('aria-label',TYPE_SINGULAR[t]);b.title=TYPE_SINGULAR[t];b.innerHTML=iconImg(TYPE_ICON[t],TYPE_SINGULAR[t],'iconimg-sm')+'<span class="symlab">'+TYPE_SINGULAR[t]+'</span>';
  b.addEventListener('click',function(){
   pushSceneUndo();el.type=t;el.edited=true;S.editType=t;S.addType=null; /* selector follows this one object */
   if(t==='open-space'){el.baseLabel='Empty Opening — fits a door/window';el.openState=el.openState||'empty-opening';el.needsFill=true;
     el.fillRecommended=recommendedFill(el)}
   else if(t!=='opening'){el.baseLabel=null;if(t!=='door'&&t!=='window'){el.openState=null;el.needsFill=false}}
   if((t==='stairs'||t==='spiral')&&el.autoSteps==null){el.autoSteps=t==='spiral'?12:4;el.riseIn=7;el.treadIn=11;el.runIn=el.autoSteps*11;el.subtype=t==='spiral'?'spiral':'porch'}
   renumberScene();applyEditedToPlacement(el,false);
   renderSceneChips();renderEditPanel();drawMeasure();
   editMsg('Changed to '+el.label+' — this one object only. Measurements kept: '+fmtIn(elW(el))+' × '+fmtIn(elH(el))+'.');
  });
  types.appendChild(b);
 });
 ['edWFt','edWIn','edHFt','edHIn'].forEach(function(id){
  var inp=$(id);if(!inp)return;
  inp.addEventListener('focus',function(){pushSceneUndo()});
  inp.addEventListener('input',function(){
   var oldW=elW(el),oldH=elH(el);
   var w=readFtIn('edW'),h=readFtIn('edH');
   if(w>0)el.userW=w;if(h>0)el.userH=h;el.edited=true;
   resizeQuadToMeasures(el,oldW,oldH);
   applyEditedToPlacement(el,false);updateCompare();syncPlacementInputs();drawMeasure();renderEditListOnly();
  });
 });
 ['edSteps','edRise','edTread','edRun'].forEach(function(id){
  var inp=$(id);if(!inp)return;
  inp.addEventListener('focus',function(){pushSceneUndo()});
  inp.addEventListener('input',function(){
   var oldW=elW(el),oldH=elH(el);
   if(id==='edSteps')el.userSteps=Math.max(1,parseInt(inp.value)||1);
   if(id==='edRise')el.riseIn=parseFloat(inp.value)||7;
   if(id==='edTread')el.treadIn=parseFloat(inp.value)||11;
   if(id==='edRun')el.runIn=parseFloat(inp.value)||0;
   if(id!=='edRun'){el.runIn=elSteps(el)*(el.treadIn||11);var r=$('edRun');if(r)r.value=Math.round(el.runIn)}
   el.userH=elSteps(el)*(el.riseIn||7);el.edited=true;
   var hf=$('edHFt'),hi=$('edHIn');
   if(hf)hf.value=Math.floor(el.userH/12);if(hi)hi.value=Math.round((el.userH%12)*4)/4;
   resizeQuadToMeasures(el,oldW,oldH);
   applyEditedToPlacement(el,false);updateCompare();syncPlacementInputs();drawMeasure();renderEditListOnly();
  });
 });
 ['plWFt','plWIn','plHFt','plHIn'].forEach(function(id){
  var inp=$(id);if(!inp)return;
  inp.addEventListener('focus',function(){pushSceneUndo()});
  inp.addEventListener('input',function(){
   var oldW=elW(el),oldH=elH(el),w=readFtIn('plW'),h=readFtIn('plH');
   if(w>0){S.widthIn=w;el.userW=w}if(h>0){S.heightIn=h;el.userH=h}
   el.edited=true;resizeQuadToMeasures(el,oldW,oldH);
   syncManualFields();S.measureNote=editedSummary();S.fitDirty=true;
   renderDesignResult();buildModel();renderOverlay();renderQuote();updateCompare();drawMeasure();renderEditListOnly();
  });
 });
 $('edResetItem').addEventListener('click',function(){
  pushSceneUndo();el.userW=null;el.userH=null;el.userSteps=null;el.edited=false;
  if(el.type==='stairs'){el.riseIn=Math.round(clamp(el.autoH/Math.max(1,el.autoSteps||4),4,10)*4)/4;el.treadIn=11;el.runIn=(el.autoSteps||4)*11}
  applyEditedToPlacement(el,false);renderEditPanel();drawMeasure();
  editMsg(el.label+' reset to what we measured: '+fmtIn(el.autoW)+' × '+fmtIn(el.autoH)+'.');
 });
 $('edDelete').addEventListener('click',function(){
  pushSceneUndo();var name=el.label,delType=el.type;
  S.scene.elements.splice(S.sceneSel,1);
  S.editType=delType;S.sceneSel=firstIndexOfType(delType);
  renumberScene();S.measureNote=editedSummary();
  renderSceneChips();renderEditPanel();drawMeasure();
  editMsg(name+' deleted. '+(selectedEl()?('Now editing '+selectedEl().label+' — one at a time.'):('No '+TYPE_NAMES[delType].toLowerCase()+' left. Add one below or pick another type above.')));
 });
}
function renderEditListOnly(){
 /* refresh list labels without stealing focus from the measurement inputs */
 var list=$('editList');if(!list||!S.scene)return;
 var items=list.querySelectorAll('.edititem');
 items.forEach(function(item){
  var i=+item.dataset.index,el=S.scene.elements[i];
  if(!el)return;
  var tag=el.added?'➕':((el.userW>0||el.userH>0||el.userSteps>0)?'✏️':el.conf+'%');
  if(el.openState&&el.type!=='open-space')tag+=' ⬜';
  if(isFillable(el)&&fillChoiceOf(el))tag+=' '+(fillChoiceOf(el)==='window'?'🪟':'🚪');
  item.innerHTML=iconImg(TYPE_ICON[el.type]||'open-space',el.label,'iconimg-sm')+' '+el.label+' · '+tag+
   '<small>'+symbolOnly(fmtIn(elW(el)))+' × '+symbolOnly(fmtIn(elH(el)))+
   (el.type==='stairs'?(' · 🪜 '+elSteps(el)+' · '+Math.round(el.angle||35)+'°'):'')+
   '</small>';
 });
}
function syncPlacementInputs(){
 function set(id,v){var e=$(id);if(e&&document.activeElement!==e)e.value=v}
 set('plWFt',Math.floor(S.widthIn/12));set('plWIn',Math.round((S.widthIn%12)*4)/4);
 set('plHFt',Math.floor(S.heightIn/12));set('plHIn',Math.round((S.heightIn%12)*4)/4);
}
function updateCompare(){
 var el=selectedEl(),c=$('edCompare');if(!el||!c)return;
 if(el.added)c.innerHTML='➕ <strong>'+symbolOnly(fmtIn(elW(el)))+' × '+symbolOnly(fmtIn(elH(el)))+'</strong>'+(el.type==='stairs'?(' · 🪜 '+elSteps(el)):'');
 else if(el.userW>0||el.userH>0||el.userSteps>0)
  c.innerHTML='🔍 '+symbolOnly(fmtIn(el.autoW))+' × '+symbolOnly(fmtIn(el.autoH))+' → ✏️ <strong>'+symbolOnly(fmtIn(elW(el)))+' × '+symbolOnly(fmtIn(elH(el)))+'</strong>';
 else c.innerHTML='🔍 <strong>'+symbolOnly(fmtIn(el.autoW))+' × '+symbolOnly(fmtIn(el.autoH))+'</strong> ('+el.conf+'%)'+(el.measureRefs?(' '+el.measureRefs+' '+el.measureConf+'% ±'+el.measureRange+'%'):'')+
  (standardCheckText(el)?(' · <span class="'+(el.standardCheck.status==='warn'?'std-warn':'std-ok')+'">'+standardCheckText(el)+'</span>'):'');
}
/* drag / resize / add boxes on the measure photo */
function canvasPoint(e){
 var r=$('measureCanvas').getBoundingClientRect();
 return{x:clamp((e.clientX-r.left)/r.width,0,1),y:clamp((e.clientY-r.top)/r.height,0,1),rect:r};
}
function editHitTest(e){
 var p=canvasPoint(e);
 if(S.addType){
  if(!S.editType||S.addType!==S.editType)return {kind:'add-blocked'};
  return {kind:'add',drag:true,type:S.addType,start:p,cur:p};
 }
 if(!S.scene)return null;
 var el=selectedEl(),rect=p.rect;
 if(el&&el.quad){
  /* Adjustable rectangle: big corner + edge handles, always draggable
     on the one selected object (draw mode still draws a new one). */
  for(var i=0;i<4;i++){
   var dx=(el.quad[i].x-p.x)*rect.width,dy=(el.quad[i].y-p.y)*rect.height;
   if(Math.sqrt(dx*dx+dy*dy)<46)return {kind:'corner',drag:true,corner:i,el:el};
  }
  for(var ei=0;ei<4;ei++){
   var A=el.quad[ei],B=el.quad[(ei+1)%4];
   var ax=A.x*rect.width,ay=A.y*rect.height,bx=B.x*rect.width,by=B.y*rect.height;
   var px2=p.x*rect.width,py2=p.y*rect.height;
   var vx=bx-ax,vy=by-ay,len2=vx*vx+vy*vy||1;
   var tt=((px2-ax)*vx+(py2-ay)*vy)/len2;
   if(tt>0.14&&tt<0.86){
    var qx=ax+vx*tt,qy=ay+vy*tt;
    if(Math.hypot(px2-qx,py2-qy)<34)
     return {kind:'edge',drag:true,edge:ei,el:el,start:p,
             quad:el.quad.map(function(q){return{x:q.x,y:q.y}})};
   }
  }
 }
 var hit=(S.dimHits||[]).filter(function(h){
   return p.x>=h.x0&&p.x<=h.x1&&p.y>=h.y0&&p.y<=h.y1;
 })[0];
 if(hit)return {kind:'dim',index:hit.index,param:hit.param};
 var best=null,bestArea=1e9;
 S.scene.elements.forEach(function(cand,i){
  var touchable=S.editMode||cand.type==='open-space'||
    (S.editType&&cand.type===S.editType);
  if(!touchable)return;
  var b=cand.box;
  if(p.x>=b.x0&&p.x<=b.x1&&p.y>=b.y0&&p.y<=b.y1){
   var area=(b.x1-b.x0)*(b.y1-b.y0);
   if(area<bestArea){bestArea=area;best=i}
  }
 });
 if(best!=null){
   /* In explicit box-edit mode a drag on the object moves it; a tap
      selects it. Outside edit mode it is tap-to-select only, so a
      scroll starting on the object still scrolls the page. */
   return {kind:'object',index:best,drag:!!S.editMode,point:p};
 }
 return null;
}
function startEditDrag(hit,e){
 if(hit.kind==='add'){
  pushSceneUndo();
  S.editDrag={kind:'add',type:hit.type,start:hit.start,cur:hit.start};
 }else if(hit.kind==='corner'){
  pushSceneUndo();S.nudgeCorner=hit.corner;S.activeParam='corner';
  S.editDrag={kind:'corner',corner:hit.corner,el:hit.el};
  renderParamControls(false);drawMeasure();
 }else if(hit.kind==='edge'){
  pushSceneUndo();S.activeParam=hit.edge%2===0?'height':'width';
  S.editDrag={kind:'edge',edge:hit.edge,el:hit.el,start:hit.start,quad:hit.quad};
  renderParamControls(false);drawMeasure();
 }else if(hit.kind==='object'){
  if(S.sceneSel!==hit.index)selectElement(hit.index,true);
  pushSceneUndo();
  S.editDrag={kind:'move',el:selectedEl(),last:hit.point};
 }else return;
 try{e.target.setPointerCapture(e.pointerId)}catch(err){}
}
function editPointerMove(e){
 if(!S.editDrag)return;
 var p=canvasPoint(e),d=S.editDrag;
 if(d.kind==='add'){d.cur=p;drawMeasure();return}
 var el=d.el;if(!el)return;
 if(d.kind==='corner'){
  el.quad[d.corner]={x:clamp(p.x,0.005,0.995),y:clamp(p.y,0.005,0.995)};
 }else if(d.kind==='edge'){
  var edx=p.x-d.start.x,edy=p.y-d.start.y;
  el.quad=d.quad.map(function(q){return{x:q.x,y:q.y}});
  [d.edge,(d.edge+1)%4].forEach(function(ci){
   el.quad[ci]={x:clamp(d.quad[ci].x+edx,0.005,0.995),
                y:clamp(d.quad[ci].y+edy,0.005,0.995)};
  });
 }else if(d.kind==='move'){
  var dx=p.x-d.last.x,dy=p.y-d.last.y;d.last=p;
  el.quad=el.quad.map(function(q){return{x:clamp(q.x+dx,0.005,0.995),y:clamp(q.y+dy,0.005,0.995)}});
 }
 el.box={x0:Math.min(el.quad[0].x,el.quad[3].x),y0:Math.min(el.quad[0].y,el.quad[1].y),
         x1:Math.max(el.quad[1].x,el.quad[2].x),y1:Math.max(el.quad[2].y,el.quad[3].y)};
 el.edited=true;
 /* Dragging updates measurements live (tape + surrounding refs +
    standard check); typed measurements still win. */
 el.autoW=null;el.autoH=null;
 if(!estimateFromSurroundings(el)){
  var ppi=sceneScalePpi();
  el.autoW=Math.max(6,pxDist(el.quad[0],el.quad[1])/ppi);
  el.autoH=Math.max(6,pxDist(el.quad[0],el.quad[3])/ppi);
 }
 applyEditedToPlacement(el,false);
 drawMeasure();renderEditListOnly();updateCompare();
}
function editPointerUp(e){
 if(!S.editDrag)return;
 var d=S.editDrag;S.editDrag=null;
 if(d.kind==='add'){
  var p=canvasPoint(e);
  var x0=Math.min(d.start.x,p.x),x1=Math.max(d.start.x,p.x),
      y0=Math.min(d.start.y,p.y),y1=Math.max(d.start.y,p.y);
  if(x1-x0<0.04||y1-y0<0.04){ /* simple tap: place a starter box there */
   var w=(d.type==='door'||d.type==='open-space')?0.20:(d.type==='garage-door'?0.72:((d.type==='stairs'||d.type==='fence'||d.type==='rail'||d.type==='beam')?0.5:0.32)),h=(d.type==='door'||d.type==='open-space')?0.52:(d.type==='garage-door'?0.45:((d.type==='stairs'||d.type==='spiral')?0.42:0.32));
   x0=clamp(p.x-w/2,0.01,0.98-w);x1=x0+w;y0=clamp(p.y-h/2,0.01,0.98-h);y1=y0+h;
  }
  if(!S.scene)S.scene={elements:[],floorY:0.82,floorConf:0};
  var el={id:'added-'+Date.now()+'-'+Math.round(Math.random()*1e6),type:d.type,label:TYPE_SINGULAR[d.type],conf:100,added:true,edited:true,
   quad:[{x:x0,y:y0},{x:x1,y:y0},{x:x1,y:y1},{x:x0,y:y1}],
   box:{x0:x0,y0:y0,x1:x1,y1:y1}};
  if(d.type==='open-space'||d.type==='opening'){el.baseLabel='Empty Opening — fits a door/window';
   el.openState='empty-opening';el.needsFill=true}
  if(d.type==='stairs'||d.type==='spiral'){el.subtype=d.type==='spiral'?'spiral':'porch';
   el.stepCount=d.type==='spiral'?12:4;el.autoSteps=el.stepCount;el.angle=35;
   el.slopeLine=[{x:x0,y:y1},{x:x1,y:y0}]}
  S.scene.elements.push(el);
  prepareSceneElements();renumberScene();
  S.addType=null;S.editMode=true;S.editType=el.type;syncEditTouchAction();
  S.sceneSel=S.scene.elements.length-1;
   applyEditedToPlacement(el,false);
  renderSceneChips();renderEditPanel();drawMeasure();
  editMsg(el.label+' added by you: '+fmtIn(elW(el))+' × '+fmtIn(elH(el))+'. Type your exact measurements below, or drag the corner dots.');
  var panel=$('editPanel');if(panel)panel.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});
  return;
 }
 renderEditPanel();drawMeasure();
 var el=selectedEl();
 if(el)editMsg(el.label+' box adjusted: '+fmtIn(elW(el))+' × '+fmtIn(elH(el))+'. Type exact measurements above if you know them.');
}
(function wireEditPanel(){
 var eb=$('editBoxesBtn');
 if(eb)eb.addEventListener('click',function(){
  S.editMode=!S.editMode;S.addType=null;if(S.editMode)S.drawMode=false;syncDrawUI();renderEditPanel();drawMeasure();
  editMsg(S.editMode?('Box editing is ON. Tap one box to select it — only that one object — drag to move, drag a corner dot to resize.'):'Box editing is off. Tapping the photo goes back to tape-measure points.');
  if(S.editMode)$('measureCanvas').scrollIntoView({behavior:reduced?'auto':'smooth',block:'center'});
 });
 var ub=$('editUndoBtn');
 if(ub)ub.addEventListener('click',function(){
  var prev=S.sceneUndo.pop();
  if(!prev){editMsg('Nothing to undo yet.');return}
  var st=JSON.parse(prev);S.scene=st.scene;S.sceneSel=st.sel;S.editType=st.editType||null;S.addType=null;enforceSingleSelection();
  S.widthIn=st.w;S.heightIn=st.h;S.measureNote=st.note||'';
  prepareSceneElements();syncManualFields();
  var el=selectedEl();if(el)applyEditedToPlacement(el,false);
  renderSceneChips();renderEditPanel();drawMeasure();
  editMsg('Undone. Back to how it was before that edit.');
 });
 var rb=$('editResetBtn');
 if(rb)rb.addEventListener('click',function(){
  if(!S.sceneOrig){editMsg('Nothing auto-detected to reset to yet. Scan a photo first.');return}
  pushSceneUndo();
  S.scene=JSON.parse(JSON.stringify(S.sceneOrig));S.sceneSel=null;S.addType=null;S.measureNote='';
  prepareSceneElements();
  var firstSpecific=autoArrangeCandidate(S.scene.elements)||
    S.scene.elements.filter(function(e){return ['open-space','door','window','gate','fence','window-guard','garage-door','beam','opening'].indexOf(e.type)>-1})[0]||null;
  S.editType=firstSpecific?firstSpecific.type:null;
  S.sceneSel=S.editType?firstIndexOfType(S.editType):null;
   renderSceneChips();renderEditPanel();drawMeasure();
  editMsg('Reset to what we auto-detected. '+(selectedEl()?('Editing '+selectedEl().label+' — one type, one object at a time.'):'Pick a type above to start.'));
 });
 var addBtn=$('editAddBtn');
 if(addBtn)addBtn.addEventListener('click',function(){
  if(!S.editType){editMsg('Pick a category first.');
   var sel=$('editTypeSelector');if(sel)sel.scrollIntoView({behavior:reduced?'auto':'smooth',block:'center'});return}
  if(!S.img){editMsg('Scan or upload a photo in Step 1 first, then add the '+TYPE_NAMES[S.editType].toLowerCase()+' on it.');return}
  S.addType=S.editType;S.editMode=true;syncEditTouchAction();renderEditPanel();
  editMsg('Adding one '+TYPE_NAMES[S.editType].toLowerCase()+'. Drag a box around it on the photo — or just tap where it is. It becomes the one selected object.');
  $('measureCanvas').scrollIntoView({behavior:reduced?'auto':'smooth',block:'center'});
 });
 var showTog=$('showOtherTypes');
 if(showTog)showTog.addEventListener('change',function(){
  S.showOtherTypes=showTog.checked;drawMeasure();
  editMsg(S.showOtherTypes?'Other types show faintly for context. Only '+(S.editType?TYPE_NAMES[S.editType]:'the type you pick')+' can be selected.'
                           :'Other types are hidden. Only '+(S.editType?TYPE_NAMES[S.editType]:'the type you pick')+' shows and can be selected.');
 });
 var cb=$('editConfirmBtn');
 if(cb)cb.addEventListener('click',function(){
  enforceSingleSelection();
  var idx=selectedIndices(),el=selectedEl();
  if(!el||!idx.length){
   editMsg(S.editType?'Pick one object first, then tap Looks Right. Or tap Skip to measure yourself.'
                     :'Pick a category above first, then pick one object. Or tap Skip to measure yourself.');
   var panel=$('editPanel');if(panel)panel.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});
   return;
  }
  arrangeScene(el,false); /* primary design = the object being edited / last tapped */
  S.measureNote=editedSummary();renderQuote();
  goStep(3);
 });
 var sb=$('editSkipBtn');
 if(sb)sb.addEventListener('click',function(){goStep(3)});
})();


var analyzeBtnEl=$('analyzeBtn');
if(analyzeBtnEl)analyzeBtnEl.addEventListener('click',function(){analyzePhoto(false)});


/* tap a dimension chip or fit label: edit that one parameter */
document.querySelectorAll('.dimchip,.fitlabel').forEach(function(chip){
 chip.addEventListener('click',function(){
   paramPulse(chip);
   activateParam(chip.dataset.param,true,$('paramHostQuote'));
   var host=$('paramHostQuote');
   if(host)host.scrollIntoView({behavior:reduced?'auto':'smooth',block:'nearest'});
 });
});

/* ---------- init ---------- */
declutterScanner();renderCatalog();renderDesignResult();renderEditPanel();drawMeasure();renderOverlay();renderQuote();renderParamControls(false);
/* ?design=spiral|straight-stairs|porch-railing|steel-frame|custom-fabrication
   (from the Our Work gallery "Recreate This Design" buttons) preselects the
   design and jumps straight to the Design step. */
(function(){
 try{
  var want=new URLSearchParams(location.search).get('design');
  if(!want)return;
  for(var i=0;i<DESIGNS.length;i++){
   if(DESIGNS[i].id===want){selectDesign(DESIGNS[i]);goStep(3);break}
  }
 }catch(e){/* older browser: catalog still works by tapping */}
})();
})();
