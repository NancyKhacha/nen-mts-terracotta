(function(){
  var d=document;
  d.documentElement.classList.add('js');
  var bar=d.querySelector('.bar'), hero=d.querySelector('.hero');
  function top(){bar.classList.toggle('bar--on',scrollY>hero.offsetHeight-90)} addEventListener('scroll',top,{passive:true});top();

  /* Раскраска: под холстом цветной снимок, на холсте серый. Палец стирает серое, цвет остается. */
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches, small=matchMedia('(max-width: 599px)');
  var box=d.getElementById('paint'), cv=box.querySelector('canvas'), cx=cv.getContext('2d'), hand=box.querySelector('.paint__hand'), btn=d.getElementById('wipe');
  var clay=new Image(), W=0,H=0, NX=8,NY=12, cells={}, open=0, px=null,py=null, asked=false;
  function when(margin,part,fn){ if(!('IntersectionObserver' in window)){fn();return}
    var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();fn()}},{rootMargin:margin,threshold:part});o.observe(box) }
  function load(){clay.src='assets/img/clay'+(small.matches?'-m':'')+'.webp'}
  function cover(){ /* залить серым заново */
    if(!clay.naturalWidth)return; var r=box.getBoundingClientRect(),q=Math.min(devicePixelRatio||1,2);
    W=cv.width=Math.round(r.width*q);H=cv.height=Math.round(r.height*q);cells={};open=0;
    var k=Math.max(W/clay.naturalWidth,H/clay.naturalHeight),w=clay.naturalWidth*k,h=clay.naturalHeight*k;
    cx.globalCompositeOperation='source-over';cx.drawImage(clay,(W-w)/2,(H-h)/2,w,h);cx.globalCompositeOperation='destination-out';box.classList.add('ready');box.classList.remove('done','touched');btn.disabled=true }
  function dab(x,y,r){ var g=cx.createRadialGradient(x,y,r*.35,x,y,r);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.fillRect(x-r,y-r,r*2,r*2);
    for(var i=0;i<NX;i++)for(var n=0;n<NY;n++){var id=i+NX*n;if(!cells[id]&&Math.hypot((i+.5)*W/NX-x,(n+.5)*H/NY-y)<r*.75){cells[id]=1;open++}} }
  function line(x,y,r){ var a=px===null?x:px,b=py===null?y:py,n=Math.max(1,Math.ceil(Math.hypot(x-a,y-b)/(r*.25)));
    for(var i=1;i<=n;i++)dab(a+(x-a)*i/n,b+(y-b)*i/n,r);px=x;py=y }
  function brush(){return Math.max(W*.11,H*.13)}
  function touched(){if(!box.classList.contains('touched'))px=py=null;box.classList.add('touched');box.classList.remove('demo');btn.disabled=false}
  function paint(e){ if(!W||box.classList.contains('done'))return; touched(); var r=box.getBoundingClientRect();
    line((e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H,brush()); if(open>NX*NY*.6)box.classList.add('done') }
  function lift(){px=py=null}
  box.addEventListener('pointerdown',function(e){lift();paint(e)});
  box.addEventListener('pointermove',paint);
  ['pointerup','pointercancel','pointerleave'].forEach(function(n){box.addEventListener(n,lift)});
  btn.addEventListener('click',cover);
  function demo(){ /* рука показывает движение и оставляет первый мазок */
    if(asked||still||!W||box.classList.contains('touched'))return; asked=true;box.classList.add('demo'); var t0=0;
    function step(t){ if(box.classList.contains('touched'))return; t0=t0||t; var s=(t-t0)/1700, k=(1-Math.cos(Math.PI*Math.min(s,5)))/2;
      var x=.3+.4*k, y=small.matches?.64:.62; hand.style.transform='translate('+x*box.clientWidth+'px,'+y*box.clientHeight+'px)';
      if(s<1)line(x*W,y*H,brush()*.6); if(s<5)requestAnimationFrame(step) }
    requestAnimationFrame(step) }
  clay.onload=function(){if(!box.classList.contains('done'))cover();when('0px',.5,demo)};
  clay.onerror=function(){box.classList.add('ready','touched')};
  small.addEventListener('change',load);
  if('ResizeObserver' in window){var was=0;new ResizeObserver(function(){if(box.clientWidth!==was){was=box.clientWidth;if(!box.classList.contains('done'))cover()}}).observe(box)}
  when('1200px',0,load);
})();
