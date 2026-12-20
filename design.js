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
 widthIn:120,heightIn:42,diagIn:0,measured:false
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
  '\nDemo estimate (non-binding): '+money(estimate())+' — final quote after site visit.';
}

/* ---------- wizard ---------- */
function goStep(n){
 document.querySelectorAll('.panel').forEach(function(p){p.classList.remove('active')});
 $('panel'+n).classList.add('active');
 document.querySelectorAll('.stepbtn').forEach(function(b){
   var s=+b.dataset.step;b.classList.toggle('active',s===n);b.classList.toggle('done',s<n);
 });
 var intro=$('scannerIntro');if(intro)intro.hidden=(n!==1);
 var h1=document.querySelector('h1');if(h1)h1.hidden=(n!==1);
 $('panel'+n).scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});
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
 S.pts={cal:[],width:[],height:[],diag:[]};S.tapOrder=[];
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
 if(w>0)S.widthIn=w; if(h>0)S.heightIn=h; S.diagIn=d;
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
 computeMeasures();
}
$('measureCanvas').addEventListener('pointerdown',function(e){
 if(!S.img){$('tapHint').textContent='Scan or upload a photo in Step 1 first.';return}
 var r=e.target.getBoundingClientRect();
 var p={x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height};
 if(S.pts[S.mode].length>=2){S.pts[S.mode]=[];S.tapOrder=S.tapOrder.filter(function(m){return m!==S.mode})}
 S.pts[S.mode].push(p);S.tapOrder.push(S.mode);
 if(S.pts[S.mode].length===2){
   var order=['cal','width','height'],i=order.indexOf(S.mode);
   if(i>-1&&i<2){var next=order[i+1];
     document.querySelectorAll('.modebtn').forEach(function(b){if(b.dataset.mode===next)b.click()});}
 }
 drawMeasure();
});
$('undoBtn').addEventListener('click',function(){
 var m=S.tapOrder.pop();if(m)S.pts[m].pop();drawMeasure();
});
$('clearBtn').addEventListener('click',function(){
 S.pts={cal:[],width:[],height:[],diag:[]};S.tapOrder=[];drawMeasure();
});
['calInches','manWFt','manWIn','manHFt','manHIn'].forEach(function(id){
 $(id).addEventListener('input',function(){drawMeasure();buildModel();renderOverlay()});
});

/* ---------- parametric front-view SVG (thumbnails + photo overlay) ---------- */
function designSVG(kind,color,spacingIn,topRail,W,H){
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
   var steps=7;
   for(var si=0;si<steps;si++){
     var sx=x0+(x1-x0)*si/steps,sx2=x0+(x1-x0)*(si+1)/steps,sy=yB-(yB-yT)*0.55*si/steps;
     line([sx,sy],[sx2,sy],'#8a8f98',sw*1.6);line([sx2,sy],[sx2,sy-(yB-yT)*0.55/steps],'#8a8f98',sw*1.2);
   }
   line([x0,yB-H*0.34],[x1,yT],c,sw*2.2);
   xs.forEach(function(px){var f=(px-x0)/(x1-x0);line([px,yB-(yB-yT)*0.55*f],[px,yB-H*0.34-(yB-H*0.34-yT)*f])});
   rect(x0-sw,yB-H*0.36,sw*2.2,H*0.36);rect(x1-sw*1.2,yT-sw,sw*2.2,yB-yT-(yB-yT)*0.55+sw);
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
   b.addEventListener('click',function(){S.design=d;renderCatalog();renderDesignResult();buildModel();renderOverlay();renderQuote()});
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

/* ---------- step 4b: overlay on photo ---------- */
function renderOverlay(){
 var base=$('overlayBase'),ov=$('overlay');
 if(S.imgURL)base.src=S.imgURL;
 else base.src='images/google-work-4.jpg';
 ov.innerHTML=designSVG(S.design.kind,S.finish.css,S.spacing,S.topRail,700,Math.max(160,700*S.heightIn/Math.max(S.widthIn,12)));
 applyOverlay();
}
function applyOverlay(){
 var ov=$('overlay');
 ov.style.width=$('ovSize').value+'%';
 ov.style.opacity=$('ovOpacity').value/100;
 ov.style.transform='perspective(900px) rotateX('+$('ovTilt').value+'deg) rotateY('+$('ovTurn').value+'deg)';
}
['ovSize','ovOpacity','ovTilt','ovTurn'].forEach(function(id){$(id).addEventListener('input',applyOverlay)});
(function(){
 var ov=$('overlay'),drag=null;
 ov.addEventListener('pointerdown',function(e){
   var wrap=$('overlayWrap').getBoundingClientRect(),r=ov.getBoundingClientRect();
   drag={dx:e.clientX-r.left,dy:e.clientY-r.top,wrap:wrap};
   ov.setPointerCapture(e.pointerId);e.preventDefault();
 });
 ov.addEventListener('pointermove',function(e){
   if(!drag)return;
   var left=((e.clientX-drag.dx-drag.wrap.left)/drag.wrap.width)*100;
   var top=((e.clientY-drag.dy-drag.wrap.top)/drag.wrap.height)*100;
   ov.style.left=Math.max(-30,Math.min(85,left))+'%';
   ov.style.top=Math.max(-20,Math.min(90,top))+'%';
 });
 ['pointerup','pointercancel'].forEach(function(ev){ov.addEventListener(ev,function(){drag=null})});
})();

/* ---------- quote / sheet / print ---------- */
function renderQuote(){
 var el=$('quoteSummary');if(!el)return;
 el.innerHTML='<strong>Your design:</strong><br>'+summaryText().replace(/\n/g,'<br>');
 var dw=$('dimW'),dh=$('dimH'),dd=$('dimDesign');
 if(dw){dw.textContent='Width '+fmtIn(S.widthIn);dh.textContent='Height '+fmtIn(S.heightIn);dd.textContent=S.design.name+' · '+S.finish.name}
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
$('downloadSheet').addEventListener('click',function(){
 var W=1200,H=1500,c=document.createElement('canvas');c.width=W;c.height=H;
 var x=c.getContext('2d');
 x.fillStyle='#101216';x.fillRect(0,0,W,H);
 x.fillStyle='#fff';x.font='bold 44px Arial';x.fillText('Charlie Ornamental LLC — Design Sheet',50,70);
 x.font='28px Arial';x.fillStyle='#ffb347';x.fillText(S.design.name+' · '+S.finish.name,50,115);
 function finish(){
   x.fillStyle='#fff';x.font='30px Arial';
   var lines=summaryText().split('\n'),y=1030;
   lines.forEach(function(l){x.fillText(l,50,y);y+=44});
   x.fillStyle='#b9bec9';x.font='26px Arial';
   x.fillText('Call (240) 690-5523 · charles.ornamental@yahoo.com',50,y+16);
   x.fillText('10712 Hollaway Dr, Upper Marlboro, MD 20772',50,y+56);
   var a=document.createElement('a');a.download='charlie-ornamental-design-sheet.png';
   a.href=c.toDataURL('image/png');a.click();
 }
 function drawOverlayThenFinish(){
   var svg=designSVG(S.design.kind,S.finish.css,S.spacing,S.topRail,1000,Math.max(220,1000*S.heightIn/Math.max(S.widthIn,12)));
   var im=new Image();
   im.onload=function(){
     var ov=$('overlay'),wrap=$('overlayWrap');
     var fx=parseFloat(ov.style.left||15)/100,fy=parseFloat(ov.style.top||35)/100,fw=parseFloat($('ovSize').value)/100;
     x.globalAlpha=$('ovOpacity').value/100;
     x.drawImage(im,50+fx*1100,150+fy*820,fw*1100,fw*1100*im.height/im.width);
     x.globalAlpha=1;finish();
   };
   im.onerror=finish;
   im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
 }
 if(S.img){
   var sc=Math.max(1100/S.img.naturalWidth,820/S.img.naturalHeight);
   var dw=S.img.naturalWidth*sc,dh=S.img.naturalHeight*sc;
   x.save();x.beginPath();x.rect(50,150,1100,820);x.clip();
   x.drawImage(S.img,50-(dw-1100)/2,150-(dh-820)/2,dw,dh);x.restore();
   drawOverlayThenFinish();
 }else{
   x.fillStyle='#23262e';x.fillRect(50,150,1100,820);drawOverlayThenFinish();
 }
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
   var steps=8,rise=H*0.55/steps,run=W/steps,conc=new THREE.MeshStandardMaterial({color:0x8a8f98,roughness:0.9});
   for(i=0;i<steps;i++){
     box(run,rise*(i+1),2.6,x0+run*(i+0.5),rise*(i+1)/2,-1.1,conc);
   }
   var railLen=Math.sqrt(W*W+(H*0.55)*(H*0.55));
   var rail=cyl(0.09,railLen,0,H*0.55/2+H*0.42,0.35,mat,Math.PI/2-Math.atan2(H*0.55,W));
   for(i=0;i<=n;i++){px=x0+W*i/n;var f=i/n;
     var baseY=H*0.55*f,topY=H*0.42+H*0.55*f;
     box(0.09,Math.max(0.3,topY-baseY),0.09,px,(baseY+topY)/2,0.35);
   }
   post(x0,H*0.48);var p2=box(0.22,H*0.55+H*0.45,0.22,x1,(H*0.55+H*0.45)/2,0.35);
 }
 GL.dist=Math.max(13,Math.max(W,H)*1.65);
}

/* ---------- init ---------- */
try{var q=new URLSearchParams(location.search).get('design');if(q)S.design=designById(q);}catch(e){}
renderCatalog();renderDesignResult();drawMeasure();renderOverlay();renderQuote();
})();
