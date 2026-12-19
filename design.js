/* Charlie Ornamental — Design Studio
   Scan -> tape-measure calibration -> design catalog -> parametric 3D + photo overlay.
   Original implementation. Three.js via CDN. Photo never leaves the device. */
(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

var DESIGNS=[
 {id:'picket-rail',name:'Classic Picket Railing',kind:'picket',price:85,unit:'ft',blurb:'From $85 / linear ft'},
 {id:'horiz-rail',name:'Horizontal Rail Railing',kind:'horizontal',price:85,unit:'ft',blurb:'From $85 / linear ft'},
 {id:'scroll-rail',name:'Ornamental Scroll Railing',kind:'scroll',price:85,unit:'ft',blurb:'From $85 / linear ft'},
 {id:'cable-rail',name:'Cable Railing',kind:'cable',price:85,unit:'ft',blurb:'From $85 / linear ft'},
 {id:'picket-fence',name:'Picket Fence',kind:'fence',price:65,unit:'ft',blurb:'From $65 / linear ft'},
 {id:'walk-gate',name:'Walk Gate',kind:'gate',price:950,unit:'each',blurb:'From $950'},
 {id:'drive-gate',name:'Driveway Gate',kind:'drivegate',price:2800,unit:'each',blurb:'From $2,800'},
 {id:'window-guard',name:'Window Guard',kind:'window',price:350,unit:'each',blurb:'From $350'},
 {id:'security-door',name:'Security Door',kind:'door',price:1250,unit:'each',blurb:'From $1,250'},
 {id:'stair-rail',name:'Stair Handrail',kind:'stair',price:75,unit:'ft',blurb:'From $75 / ft · stairs from $4,500/flight'}
];
var FINISHES=[
 {name:'Matte Black',hex:'#15171c',css:'#23262e'},
 {name:'Bronze',hex:'#5a3d22',css:'#7a5636'},
 {name:'White',hex:'#e8e8e6',css:'#f2f2f0'},
 {name:'Galvanized',hex:'#9aa3ad',css:'#b7bfc9'}
];
var S={
 img:null,imgURL:null,stream:null,
 mode:'cal',pts:{cal:[],width:[],height:[],diag:[]},tapOrder:[],
 design:DESIGNS[0],finish:FINISHES[0],spacing:4,topRail:'flat',
 widthIn:120,heightIn:42,diagIn:0,measured:false,
 ocr:[],ocrSel:[],autoBox:null,
 fitQuad:null,fitManual:false,fitDirty:false,fitSource:'',ovScalePrev:100
};
function designById(id){for(var i=0;i<DESIGNS.length;i++)if(DESIGNS[i].id===id)return DESIGNS[i];return DESIGNS[0]}
function fmtIn(inches){
 if(!inches||inches<=0)return '—';
 var ft=Math.floor(inches/12),inn=Math.round((inches-ft*12)*4)/4;
 if(inn===12){ft++;inn=0}
 return ft+' ft '+(inn%1?inn.toFixed(2).replace(/0+$/,'').replace(/\.$/,''):inn)+' in';
}
function money(n){return '$'+Math.round(n).toLocaleString('en-US')}
function estimate(){
 var d=S.design,wFt=S.widthIn/12;
 if(d.unit==='ft')return d.price*Math.max(wFt,0);
 return d.price;
}
function summaryText(){
 return S.design.name+' · '+S.finish.name+' · '+S.spacing+' in spacing · top rail: '+S.topRail+
  '\nWidth: '+fmtIn(S.widthIn)+' · Height: '+fmtIn(S.heightIn)+(S.diagIn?(' · Diagonal: '+fmtIn(S.diagIn)):'')+
  '\nPlacement angle: about '+Math.round(placementAngleDeg())+' degrees (auto-fitted to photo)'+
  '\nDemo estimate (non-binding): '+money(estimate())+' — final quote after site visit.';
}

/* ---------- wizard ---------- */
function goStep(n){
 document.querySelectorAll('.panel').forEach(function(p){p.classList.remove('active')});
 $('panel'+n).classList.add('active');
 document.querySelectorAll('.stepbtn').forEach(function(b){
   var s=+b.dataset.step;b.classList.toggle('active',s===n);b.classList.toggle('done',s<n);
 });
 window.scrollTo({top:0,behavior:reduced?'auto':'smooth'});
 if(n===2)drawMeasure();
 if(n===4){initGL();buildModel();renderOverlay();renderQuote();}
}
document.querySelectorAll('.stepbtn').forEach(function(b){b.addEventListener('click',function(){goStep(+b.dataset.step)})});
document.querySelectorAll('[data-next]').forEach(function(b){b.addEventListener('click',function(){goStep(+b.dataset.next)})});

/* ---------- step 1: scan / photo ---------- */
function setPhoto(img,url){
 S.img=img;S.imgURL=url;
 var c=$('photoCanvas');c.hidden=false;
 var maxW=1400,scale=Math.min(1,maxW/img.naturalWidth);
 c.width=Math.round(img.naturalWidth*scale);c.height=Math.round(img.naturalHeight*scale);
 c.getContext('2d').drawImage(img,0,0,c.width,c.height);
 $('scanMsg').textContent='Got it. Now tap Next: Measure — you will tap two points on your tape measure.';
 S.pts={cal:[],width:[],height:[],diag:[]};S.tapOrder=[];S.ocr=[];S.ocrSel=[];S.autoBox=null;
 S.fitQuad=null;S.fitManual=false;S.fitDirty=true;
 var ocrR=$('ocrResults');if(ocrR)ocrR.innerHTML='';var aiM=$('aiMsg');if(aiM)aiM.textContent='';
 drawMeasure();renderOverlay();
}
function loadFile(file){
 if(!file)return;
 var url=URL.createObjectURL(file),img=new Image();
 img.onload=function(){setPhoto(img,url)};
 img.onerror=function(){$('scanMsg').textContent='That photo could not be opened. Try another photo.'};
 img.src=url;
}
$('photoInput').addEventListener('change',function(e){loadFile(e.target.files[0])});
$('startScan').addEventListener('click',function(){
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){
   $('scanMsg').textContent='Live scanner camera is not available in this browser. Use Take / Upload Photo instead — same result.';
   return;
 }
 navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false})
 .then(function(stream){
   S.stream=stream;var v=$('scanVideo');v.srcObject=stream;
   $('scanWrap').hidden=false;$('scanBtns').hidden=false;
   return v.play();
 })
 .catch(function(){
   $('scanMsg').textContent='Camera permission was not allowed, or no camera was found. No problem — use Take / Upload Photo instead. Your photo stays on your phone either way.';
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
var HINTS={
 cal:'Tap two points on your tape measure (for example the 0 and the 12-inch mark).',
 width:'Tap the left end, then the right end, of the area width.',
 height:'Tap the bottom, then the top, of the area height.',
 diag:'Optional: tap two opposite corners for a diagonal check.'
};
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
 if(!S.img&&!mw&&!mh){el.innerHTML='Scan or upload a photo in Step 1 first — or type width and height above.';return}
 if(!ppi&&!mw&&!mh){el.innerHTML='Tap <strong>two points on your tape measure</strong> first. That is how the software knows the real size.';return}
 var sq=(S.widthIn*S.heightIn/144);
 el.innerHTML='<strong>Width:</strong> '+fmtIn(S.widthIn)+' &nbsp; <strong>Height:</strong> '+fmtIn(S.heightIn)+
  (S.diagIn?(' &nbsp; <strong>Diagonal:</strong> '+fmtIn(S.diagIn)):'')+
  '<br><strong>Linear feet:</strong> '+(S.widthIn/12).toFixed(2)+' ft &nbsp; <strong>Area:</strong> '+sq.toFixed(1)+' sq ft'+
  '<br><span class="muted">Estimate from your tape measure. Final measurements confirmed at site visit.</span>';
 renderDesignResult();renderQuote();
}
function drawMeasure(){
 var c=$('measureCanvas'),x=c.getContext('2d');
 if(!S.img){c.width=1000;c.height=620;x.fillStyle='#171b23';x.fillRect(0,0,c.width,c.height);
  x.fillStyle='#b9bec9';x.font='bold 34px Arial';x.textAlign='center';
  x.fillText('Your scanned photo will appear here',500,300);
  x.font='26px Arial';x.fillText('Go to Step 1 to scan or upload — or type measurements below.',500,350);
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
 computeMeasures();
}
$('measureCanvas').addEventListener('pointerdown',function(e){
 if(!S.img){$('tapHint').textContent='Scan or upload a photo in Step 1 first.';return}
 var r=e.target.getBoundingClientRect();
 var p={x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height};
 if(S.pts[S.mode].length>=2){S.pts[S.mode]=[];S.tapOrder=S.tapOrder.filter(function(m){return m!==S.mode})}
 if(S.mode==='width'||S.mode==='height'||S.mode==='diag'){S.autoBox=null;S.fitManual=false}
 S.pts[S.mode].push(p);S.tapOrder.push(S.mode);
 if(S.pts[S.mode].length===2){
   var order=['cal','width','height'],i=order.indexOf(S.mode);
   if(i>-1&&i<2){var next=order[i+1];
     document.querySelectorAll('.modebtn').forEach(function(b){if(b.dataset.mode===next)b.click()});}
 }
 drawMeasure();buildModel();renderOverlay();
});
$('undoBtn').addEventListener('click',function(){
 var m=S.tapOrder.pop();if(m)S.pts[m].pop();S.fitManual=false;drawMeasure();buildModel();renderOverlay();
});
$('clearBtn').addEventListener('click',function(){
 S.pts={cal:[],width:[],height:[],diag:[]};S.tapOrder=[];S.autoBox=null;S.ocrSel=[];S.fitQuad=null;S.fitManual=false;S.fitDirty=true;renderOcrChips();drawMeasure();buildModel();renderOverlay();
});
['calInches','manWFt','manWIn','manHFt','manHIn'].forEach(function(id){
 $(id).addEventListener('input',function(){if(id!=='calInches')S.fitManual=false;drawMeasure();buildModel();renderOverlay()});
});

/* ---------- parametric front-view SVG (thumbnails + photo overlay) ---------- */
function designSVG(kind,color,spacingIn,topRail,W,H,opts){
 W=W||600;H=H||300;
 var c=color,sw=Math.max(4,W/110),x0=W*0.04,x1=W*0.96,yT=H*0.10,yB=H*0.94;
 var s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="design preview">';
 function line(a,b,cc,ww,dash){s+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+(cc||c)+'" stroke-width="'+(ww||sw)+'" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>'}
 function rect(x,y,w,h,fill){s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+(fill||c)+'"/>'}
 function circ(cx,cy,r,fill){s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+(fill||c)+'"/>'}
 var n=Math.max(3,Math.round((S.widthIn||120)/Math.max(spacingIn,2)));
 n=Math.min(n,60);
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
   for(var r2=1;r2<cr;r2++){var y2=yT+(yB-yT)*r2/cr;line([x0,y2],[x1,y2],'#c8ccd2',Math.max(2,sw*0.45))}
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
   s+='<rect x="'+x0+'" y="'+yT+'" width="'+(x1-x0)+'" height="'+(yB-yT)+'" fill="rgba(120,170,220,.18)" stroke="'+c+'" stroke-width="'+(sw*2)+'"/>';
   xs.forEach(function(px){line([px,yT],[px,yB])});
   [0.33,0.66].forEach(function(f){var y=yT+(yB-yT)*f;line([x0,y],[x1,y])});
 }else if(kind==='door'){
   var dx0=W*0.28,dx1=W*0.72;
   s+='<rect x="'+dx0+'" y="'+(H*0.04)+'" width="'+(dx1-dx0)+'" height="'+(H*0.92)+'" fill="rgba(120,170,220,.14)" stroke="'+c+'" stroke-width="'+(sw*2.2)+'"/>';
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
 }
 s+='</svg>';return s;
}

/* ---------- step 3: catalog ---------- */
function renderCatalog(){
 var g=$('designGrid');g.innerHTML='';
 DESIGNS.forEach(function(d){
   var b=document.createElement('button');b.type='button';
   b.className='designcard'+(S.design.id===d.id?' sel':'');
   b.innerHTML=designSVG(d.kind,S.finish.css,S.spacing,S.topRail,300,150)+'<h3>'+d.name+'</h3><p>'+d.blurb+'</p>';
   b.addEventListener('click',function(){S.design=d;S.fitManual=false;S.fitDirty=true;renderCatalog();renderDesignResult();buildModel();renderOverlay();renderQuote()});
   g.appendChild(b);
 });
 var sw=$('swatches');sw.innerHTML='';
 FINISHES.forEach(function(f){
   var b=document.createElement('button');b.type='button';b.className='swatch'+(S.finish.name===f.name?' sel':'');
   b.style.background=f.css;b.title=f.name;b.setAttribute('aria-label',f.name);
   b.addEventListener('click',function(){S.finish=f;$('finishName').textContent=f.name;renderCatalog();renderDesignResult();buildModel();renderOverlay();renderQuote()});
   sw.appendChild(b);
 });
}
function renderDesignResult(){
 var el=$('designResult');if(!el)return;
 el.innerHTML='<strong>'+S.design.name+'</strong> · '+S.finish.name+' · '+S.spacing+' in spacing'+
  '<br>Size: '+fmtIn(S.widthIn)+' wide × '+fmtIn(S.heightIn)+' high'+
  '<br><span class="estimate">'+money(estimate())+'</span> demo estimate (non-binding, final quote after site visit)';
}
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
 if(S.design.kind==='stair')return stairAngleDeg();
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
   if(S.design.kind==='stair'&&S.pts.diag.length===2){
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
function fitMessage(t){var el=$('fitMsg');if(el)el.textContent=t}
function autoFitDesign(force){
 if(S.fitManual&&!force)return false;
 var d=deriveFitQuad();
 S.fitQuad=d.quad;S.fitSource=d.source;S.fitManual=false;S.fitDirty=false;
 S.ovScalePrev=100;var sz=$('ovSize');if(sz)sz.value=100;
 fitMessage('Auto-fitted to '+d.source+': '+fmtIn(S.widthIn)+' wide × '+fmtIn(S.heightIn)+
   ' high'+(S.design.kind==='stair'?(', stair angle about '+Math.round(stairAngleDeg())+'°'):'')+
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
function overlaySVGString(W){
 W=W||900;
 var H=Math.max(60,Math.round(W*Math.max(S.heightIn,1)/Math.max(S.widthIn,1)));
 var opts=null;
 if(S.design.kind==='stair'&&S.fitQuad){
   var desired=stairAngleDeg()*Math.PI/180;
   var quadAng=topEdgeAngleDeg(S.fitQuad)*Math.PI/180;
   opts={
     riseFrac:clamp((Math.tan(desired)-Math.tan(quadAng))*S.widthIn/Math.max(S.heightIn,1),0,0.78),
     treadSlope:Math.tan(quadAng)
   };
 }
 return{svg:designSVG(S.design.kind,S.finish.css,S.spacing,S.topRail,W,H,opts),w:W,h:H};
}
function renderOverlay(){
 var base=$('overlayBase'),ov=$('overlay');
 if(S.imgURL)base.src=S.imgURL;
 else base.src='images/c3bb54_3f3a20c1a6b541faa46510e4e035a10b.jpg';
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
 ov.style.opacity=$('ovOpacity').value/100;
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
 if(inner)inner.style.transform='perspective(900px) rotateX('+$('ovTilt').value+'deg) rotateY('+$('ovTurn').value+'deg)';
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
 });
 function mid(a,b){return{x:(a.x+b.x)/2,y:(a.y+b.y)/2}}
 var top=mid(q[0],q[1]),side=mid(q[1],q[2]);
 var lw=$('fitLabelW'),lh=$('fitLabelH'),la=$('fitLabelA');
 if(lw){lw.textContent=fmtIn(S.widthIn);lw.style.left=(top.x*100)+'%';lw.style.top=(top.y*100)+'%'}
 if(lh){lh.textContent=fmtIn(S.heightIn);lh.style.left=(side.x*100)+'%';lh.style.top=(side.y*100)+'%';
   var asp=photoAspect();
   var ang=Math.atan2((q[2].y-q[1].y),(q[2].x-q[1].x)*asp)*180/Math.PI;
   lh.style.transform='translate(10px,-50%) rotate('+clamp(ang-90,-60,60)+'deg)'}
 if(la){
   var angDeg=placementAngleDeg();
   la.textContent=(S.design.kind==='stair'?'Stair angle ≈ ':'Angle ≈ ')+Math.round(angDeg)+'°';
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
   fitMessage('Size fine-tuned by hand. Tap Auto-Fit to snap back to your measurements.');}
 S.ovScalePrev=v;applyOverlay();
});
['ovOpacity','ovTilt','ovTurn'].forEach(function(id){$(id).addEventListener('input',applyOverlay)});
$('autoFitBtn').addEventListener('click',function(){
 S.fitManual=false;
 $('ovTilt').value=0;$('ovTurn').value=0;
 autoFitDesign(true);renderOverlay();
});
$('resetFitBtn').addEventListener('click',function(){
 S.fitManual=false;S.fitQuad=null;
 $('ovSize').value=100;S.ovScalePrev=100;
 $('ovTilt').value=0;$('ovTurn').value=0;$('ovOpacity').value=100;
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
   if(drag)fitMessage('Corner adjusted by hand — the design re-warped to match. Tap Auto-Fit to snap back to your measurements.');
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
 el.innerHTML='<strong>Your design:</strong><br>'+summaryText().replace(/\n/g,'<br>');
 var dw=$('dimW'),dh=$('dimH'),dd=$('dimDesign');
 if(dw){dw.textContent='Width '+fmtIn(S.widthIn);dh.textContent='Height '+fmtIn(S.heightIn);dd.textContent=S.design.name+' · '+S.finish.name;
   var da=$('dimA');if(da)da.textContent=(S.design.kind==='stair'?'Stair angle ≈ ':'Angle ≈ ')+Math.round(placementAngleDeg())+'°'}
}
$('quoteForm').addEventListener('submit',function(e){
 e.preventDefault();
 var fd=new FormData(e.target),lines=[];
 fd.forEach(function(v,k){if(v)lines.push(k+': '+v)});
 var body='Charlie Ornamental LLC — Design Studio quote request\n\n'+summaryText()+'\n\n'+lines.join('\n')+
  '\n\nI have a design sheet / photo from the Design Studio to attach.';
 location.href='mailto:charles.ornamental@yahoo.com?subject='+encodeURIComponent('Design Studio Quote — '+S.design.name)+'&body='+encodeURIComponent(body);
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
 ensureFitQuad();
 var W=1200,H=1500,c=document.createElement('canvas');c.width=W;c.height=H;
 var x=c.getContext('2d');
 x.fillStyle='#101216';x.fillRect(0,0,W,H);
 x.fillStyle='#fff';x.font='bold 44px Arial';x.textAlign='left';
 x.fillText('Charlie Ornamental LLC — Design Sheet',50,70);
 x.font='28px Arial';x.fillStyle='#ffb347';
 x.fillText(S.design.name+' · '+S.finish.name+' · auto-fitted to your photo',50,115);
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
   sheetLabel(x,fmtIn(S.widthIn),(quad[0].x+quad[1].x)/2,
     Math.max(box.y+30,(quad[0].y+quad[1].y)/2-34),'#7ee2a0');
   sheetLabel(x,fmtIn(S.heightIn),
     Math.min(box.x+box.w-90,(quad[1].x+quad[2].x)/2+78),
     (quad[1].y+quad[2].y)/2,'#7ee2a0');
   sheetLabel(x,(S.design.kind==='stair'?'Stair angle ≈ ':'Angle ≈ ')+
     Math.round(placementAngleDeg())+'°',
     quad[3].x,Math.min(box.y+box.h-30,quad[3].y+44),'#ffb347');
   x.fillStyle='#fff';x.font='30px Arial';x.textAlign='left';
   var lines=summaryText().split('\n'),y=1030;
   lines.forEach(function(l){x.fillText(l,50,y);y+=44});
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
   drawWarpedImage(x,im,made.w,made.h,quad,$('ovOpacity').value/100);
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
 GL.scene=new THREE.Scene();
 GL.camera=new THREE.PerspectiveCamera(45,1,0.1,300);
 GL.scene.add(new THREE.AmbientLight(0xffffff,0.75));
 var sun=new THREE.DirectionalLight(0xffffff,0.95);sun.position.set(8,14,10);GL.scene.add(sun);
 var fill=new THREE.DirectionalLight(0xbfd4ff,0.35);fill.position.set(-10,6,-8);GL.scene.add(fill);
 var ground=new THREE.Mesh(new THREE.PlaneGeometry(80,40),
   new THREE.MeshStandardMaterial({color:0x2c3128,roughness:1}));
 ground.rotation.x=-Math.PI/2;ground.position.y=-0.02;GL.scene.add(ground);
 GL.group=new THREE.Group();GL.scene.add(GL.group);
 GL.ready=true;
 function resize(){
   var w=canvas.clientWidth||800,h=canvas.clientHeight||480;
   GL.renderer.setSize(w,h,false);GL.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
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
$('resetView').addEventListener('click',function(){
 GL.theta=0.55;GL.phi=1.12;GL.dist=Math.max(14,S.widthIn/12*1.7);
});
function buildModel(){
 renderQuote();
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
 var mat=new THREE.MeshStandardMaterial({color:new THREE.Color(S.finish.hex),metalness:0.65,roughness:0.42});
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
 function post(x,h){box(0.22,h,0.22,x,h/2,0);var s=new THREE.Mesh(new THREE.SphereGeometry(0.17,16,12),mat);s.position.set(x,h+0.14,0);g.add(s)}
 var n=Math.max(3,Math.min(70,Math.round(S.widthIn/Math.max(S.spacing,2))));
 var i,px;
 if(kind==='picket'||kind==='fence'||kind==='scroll'){
   post(x0,H);post(x1,H);
   if(S.topRail!=='none')box(W,0.14,0.14,0,H-0.08,0);
   box(W,0.12,0.12,0,0.22,0);
   for(i=0;i<=n;i++){px=x0+W*i/n;
     var ph=S.topRail==='none'?H+0.25:H-0.1;
     box(0.09,ph,0.09,px,ph/2+0.05,0);
     if(S.topRail==='spear'||kind==='fence'){
       var cone=new THREE.Mesh(new THREE.ConeGeometry(0.11,0.34,4),mat);
       cone.position.set(px,ph+0.2,0);g.add(cone);
     }
   }
   if(kind==='scroll'){
     var bays=Math.max(2,Math.round(n/4));
     for(i=0;i<bays;i++){
       var cx=x0+W*(i+0.5)/bays,rr=Math.min(W/bays,H)*0.3;
       [rr,rr*0.55].forEach(function(r){
         var t=new THREE.Mesh(new THREE.TorusGeometry(r,0.045,10,40),mat);
         t.position.set(cx,H/2,0);g.add(t);
       });
     }
   }
 }else if(kind==='horizontal'){
   post(x0,H);post(x1,H);
   for(i=0;i<5;i++){var y=0.25+(H-0.4)*i/4;box(W,0.13,0.13,0,y,0)}
 }else if(kind==='cable'){
   post(x0,H);post(x1,H);box(W,0.16,0.16,0,H-0.05,0);
   for(i=1;i<6;i++){cyl(0.022,W,0,H*i/6,0,steel,Math.PI/2)}
   [0.25,0.5,0.75].forEach(function(f){box(0.1,H,0.1,x0+W*f,H/2,0)});
 }else if(kind==='gate'||kind==='drivegate'){
   var leaves=kind==='drivegate'?2:1;
   post(x0,H+0.2);post(x1,H+0.2);
   for(var L=0;L<leaves;L++){
     var gx0=x0+W*L/leaves,gx1=x0+W*(L+1)/leaves,gw=gx1-gx0,gcx=(gx0+gx1)/2;
     box(gw,0.15,0.13,gcx,H-0.1,0);box(gw,0.15,0.13,gcx,0.25,0);
     box(0.14,H,0.13,gx0+0.1,H/2,0);box(0.14,H,0.13,gx1-0.1,H/2,0);
     var gn=Math.max(3,Math.round(n/leaves));
     for(i=1;i<gn;i++){px=gx0+gw*i/gn;box(0.09,H-0.2,0.09,px,H/2,0);
       var cn=new THREE.Mesh(new THREE.ConeGeometry(0.11,0.32,4),mat);cn.position.set(px,H+0.12,0);g.add(cn)}
     var diagLen=Math.sqrt(gw*gw+(H-0.4)*(H-0.4));
     box(diagLen,0.09,0.09,gcx,H/2,-0.09,mat,Math.atan2(H-0.4,gw)*(L%2?-1:1));
     box(0.3,0.18,0.2,L===0?gx0+0.12:gx1-0.12,H-0.55,0.1,steel);
     box(0.3,0.18,0.2,L===0?gx0+0.12:gx1-0.12,0.6,0.1,steel);
   }
   var knob=new THREE.Mesh(new THREE.SphereGeometry(0.14,16,12),brass);
   knob.position.set(x1-0.45,H/2,0.22);g.add(knob);
 }else if(kind==='window'){
   var glass=new THREE.Mesh(new THREE.PlaneGeometry(W,H),
     new THREE.MeshStandardMaterial({color:0x7fb2dd,transparent:true,opacity:0.28,side:THREE.DoubleSide}));
   glass.position.set(0,H/2,-0.08);g.add(glass);
   box(W,0.18,0.16,0,H,0);box(W,0.18,0.16,0,0.1,0);
   box(0.18,H,0.16,x0,H/2,0);box(0.18,H,0.16,x1,H/2,0);
   for(i=1;i<n;i++){px=x0+W*i/n;box(0.09,H,0.09,px,H/2,0)}
   [0.33,0.66].forEach(function(f){box(W,0.1,0.1,0,H*f,0)});
 }else if(kind==='door'){
   var dglass=new THREE.Mesh(new THREE.PlaneGeometry(W,H),
     new THREE.MeshStandardMaterial({color:0x7fb2dd,transparent:true,opacity:0.2,side:THREE.DoubleSide}));
   dglass.position.set(0,H/2,-0.1);g.add(dglass);
   box(W,0.22,0.18,0,H,0);box(W,0.22,0.18,0,0.12,0);
   box(0.22,H,0.18,x0,H/2,0);box(0.22,H,0.18,x1,H/2,0);
   var dn=Math.max(4,Math.round(n/2));
   for(i=1;i<dn;i++){px=x0+W*i/dn;box(0.09,H,0.09,px,H/2,0)}
   [0.3,0.55,0.8].forEach(function(f){box(W,0.11,0.11,0,H*f,0)});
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
   var rail=cyl(0.09,railLen,0,railBase+riseTotal/2,0.35,mat,Math.PI/2-Math.atan2(riseTotal,W));
   for(i=0;i<=n;i++){px=x0+W*i/n;var f=i/n;
     var baseY=riseTotal*f,topY=railBase+riseTotal*f;
     box(0.09,Math.max(0.3,topY-baseY),0.09,px,(baseY+topY)/2,0.35);
   }
   post(x0,railBase+0.06);var p2=box(0.22,riseTotal+railBase,0.22,x1,(riseTotal+railBase)/2,0.35);
 }
 GL.dist=Math.max(13,Math.max(W,H)*1.65);
}


/* ---------- OCR tape reading + auto-detect + design generator ----------
   All on-device: OCR (Tesseract.js, lazily loaded) and edge detection run
   in the browser. Photo is never uploaded. Manual measuring always works. */
function drawAIOverlay(x,c){
 if(S.autoBox){
   var b=S.autoBox;x.save();
   x.strokeStyle='#7ee2a0';x.lineWidth=Math.max(3,c.width/280);x.setLineDash([16,10]);
   x.strokeRect(b.x0*c.width,b.y0*c.height,(b.x1-b.x0)*c.width,(b.y1-b.y0)*c.height);
   x.setLineDash([]);x.fillStyle='rgba(0,0,0,.75)';
   var lab='Auto-detected area — tap Width/Height to adjust';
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
function aiMsg(t){var el=$('aiMsg');if(el)el.textContent=t}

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
   b.innerHTML=o.value+'<small>tap to use</small>';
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
   if(diff<1){aiMsg('Those two numbers are the same — pick two different tape numbers, like 12 and 24.');}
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
 renderOcrChips();drawMeasure();buildModel();renderOverlay();
}
$('ocrBtn').addEventListener('click',function(){
 if(!S.img){aiMsg('Scan or upload a photo in Step 1 first — with your tape measure stretched out in it.');return}
 var btn=$('ocrBtn');btn.disabled=true;
 aiMsg('Loading the OCR reader… (first time only, needs internet for the reader itself — your photo still stays on your phone)');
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
   S.ocrSel=[];renderOcrChips();drawMeasure();
   if(S.ocr.length>=2){
     aiMsg('OCR found these tape numbers: '+S.ocr.map(function(o){return o.value}).join(', ')+'. Tap any two (for example 12 and 24) and calibration sets itself.');
   }else if(S.ocr.length===1){
     aiMsg('OCR could only read one number ('+S.ocr[0].value+'). It reads printed tape numbers best when they are large, sharp and straight. Tap your two tape points by hand below — that works just as well.');
   }else{
     aiMsg('OCR could not read numbers on the tape in this photo. Bigger, sharper, straighter tape numbers read best. No problem — tap your two tape points by hand below.');
   }
 }).catch(function(){
   btn.disabled=false;
   aiMsg('The OCR reader could not load (it needs internet the first time). Manual measuring below works exactly the same — tap your two tape points.');
 });
});

/* --- Auto-detect opening: Sobel edges + dominant line scan --- */
function autoDetect(){
 if(!S.img){aiMsg('Scan or upload a photo in Step 1 first.');return}
 var W=320,H=Math.max(80,Math.round(320*S.img.naturalHeight/S.img.naturalWidth));
 var c=document.createElement('canvas');c.width=W;c.height=H;
 var x=c.getContext('2d');x.drawImage(S.img,0,0,W,H);
 var px;
 try{px=x.getImageData(0,0,W,H).data}catch(e){aiMsg('Auto-detect could not read this photo. Tap width and height by hand below.');return}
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
   aiMsg('Auto-detect could not find a clear opening in this photo. Tap the width and height ends by hand below — that is the surest way.');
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
 porch:['picket-rail','horiz-rail','scroll-rail','cable-rail','picket-fence'],
 stairs:['stair-rail','picket-rail','horiz-rail','scroll-rail'],
 fence:['picket-fence','picket-rail','scroll-rail','horiz-rail'],
 gate:['walk-gate','scroll-rail','picket-rail','drive-gate'],
 driveway:['drive-gate','walk-gate','picket-fence','horiz-rail'],
 window:['window-guard','scroll-rail','picket-rail'],
 door:['security-door','scroll-rail','window-guard']
};
var GEN_STYLE={
 classic:{order:['picket-rail','picket-fence','walk-gate','stair-rail'],finish:'Matte Black',spacing:4,topRail:'flat',why:'Timeless look that matches most homes.'},
 modern:{order:['horiz-rail','cable-rail'],finish:'Matte Black',spacing:5,topRail:'flat',why:'Clean lines, open view, modern feel.'},
 ornamental:{order:['scroll-rail'],finish:'Bronze',spacing:4,topRail:'spear',why:'Decorative scrollwork, classic ornamental iron.'},
 security:{order:['security-door','window-guard','picket-rail','walk-gate'],finish:'Matte Black',spacing:3,topRail:'spear',why:'Tight spacing and strong build for security.'}
};
function finishByName(n){for(var i=0;i<FINISHES.length;i++)if(FINISHES[i].name===n)return FINISHES[i];return FINISHES[0]}
function variantEstimate(d){return d.unit==='ft'?d.price*Math.max(S.widthIn/12,0):d.price}
$('genBtn').addEventListener('click',function(){
 var use=$('genUse').value,style=$('genStyle').value;
 var pool=(GEN_USE[use]||GEN_USE.porch).slice(),pref=GEN_STYLE[style]||GEN_STYLE.classic;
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
     if(use==='window')why='Sized to your window, fabricated to fit the opening.';
     if(use==='door')why='Full security door, fabricated and installed.';
     variants.push({design:d,finish:finishByName(combo.finish),spacing:combo.spacing,topRail:combo.topRail,why:why});
   }
 }
 var wrap=$('genResults');wrap.innerHTML='';
 variants.forEach(function(v){
   var b=document.createElement('button');b.type='button';b.className='designcard';
   b.innerHTML=designSVG(v.design.kind,v.finish.css,v.spacing,v.topRail,300,150)+
     '<h3>'+v.design.name+'</h3><p>'+v.finish.name+' · '+v.spacing+' in spacing · '+v.topRail+' top</p>'+
     '<p class="why">'+v.why+'</p>'+
     '<p class="genprice">'+money(variantEstimate(v.design))+' demo estimate</p>'+
     '<p>Tap to see it in 3D →</p>';
   b.addEventListener('click',function(){
     S.design=v.design;S.finish=v.finish;S.spacing=v.spacing;S.topRail=v.topRail;S.fitManual=false;S.fitDirty=true;
     $('spacing').value=String(v.spacing);$('topRail').value=v.topRail;
     $('finishName').textContent=v.finish.name;
     renderCatalog();renderDesignResult();buildModel();renderOverlay();renderQuote();
     goStep(4);
   });
   wrap.appendChild(b);
 });
 $('genMsg').textContent='Generated '+variants.length+' options for your '+fmtIn(S.widthIn)+' × '+fmtIn(S.heightIn)+
  ' area. Prices are demo estimates — final quote after site visit. Tap any option to load it in 3D on your photo.';
});

/* ---------- init ---------- */
renderCatalog();renderDesignResult();drawMeasure();renderOverlay();renderQuote();
})();
