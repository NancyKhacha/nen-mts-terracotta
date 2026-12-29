(function(){
  var d=document, still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  d.documentElement.classList.add('js');
  var bar=d.querySelector('.bar'), hero=d.querySelector('.hero');
  function top(){bar.classList.toggle('bar--on',scrollY>hero.offsetHeight-90)} addEventListener('scroll',top,{passive:true});top();
  function seen(el,part,fn){ if(!('IntersectionObserver' in window)){fn();return}
    var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();fn()}},{threshold:part}); o.observe(el); }
  var wall=d.querySelector('.prints__wall'); seen(wall,.2,function(){wall.classList.add('on')});

  /* Цвет: поверх серого снимка лежит цветной, видимый сквозь маску. Маску рисуют палец и время. */
  var box=d.getElementById('paint'), cv=box.querySelector('canvas'), cx=cv.getContext('2d'), mask=d.createElement('canvas'), mx=mask.getContext('2d');
  var small=matchMedia('(max-width: 599px)'), pic=new Image(), W=0,H=0, spots=[], raf=0, idle=0, last=0;
  function load(){pic.src='assets/img/color'+(small.matches?'-m':'')+'.webp'}
  function size(){var r=box.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,2);W=cv.width=Math.round(r.width*k);H=cv.height=Math.round(r.height*k);
    mask.width=Math.round(W/3);mask.height=Math.round(H/3);draw()}
  function print(x,y,s){ /* сначала проступает сам отпечаток */
    mx.save();mx.translate(x,y);mx.rotate(-.25);mx.lineWidth=s*.045;mx.strokeStyle='#fff';
    for(var i=1;i<9;i++){mx.beginPath();for(var a=0;a<=6.3;a+=.15){var w=1+.05*Math.sin(3*a+i);
      mx.lineTo(Math.cos(a)*s*.085*i*w,Math.sin(a)*s*.115*i*w)}mx.stroke()}mx.restore()}
  function blob(x,y,r){ var g;for(var i=0;i<5;i++){var a=Math.random()*6.28,q=r*.35*Math.random(),px=x+Math.cos(a)*q,py=y+Math.sin(a)*q,pr=r*(.5+Math.random()*.4);
      g=mx.createRadialGradient(px,py,0,px,py,pr);g.addColorStop(0,'rgba(255,255,255,.16)');g.addColorStop(1,'rgba(255,255,255,0)');mx.fillStyle=g;mx.fillRect(px-pr,py-pr,pr*2,pr*2)} }
  function draw(){ if(!pic.naturalWidth||!W)return; cx.globalCompositeOperation='source-over';cx.clearRect(0,0,W,H);
    cx.drawImage(mask,0,0,W,H);cx.globalCompositeOperation='source-in';
    var k=Math.max(W/pic.naturalWidth,H/pic.naturalHeight),w=pic.naturalWidth*k,h=pic.naturalHeight*k;cx.drawImage(pic,(W-w)/2,(H-h)/2,w,h)}
  function tick(t){ var dt=Math.min(50,t-last||16);last=t; var M=Math.max(mask.width,mask.height),busy=false;
    spots=spots.filter(function(s){s.age+=dt;var p=s.age/s.life;if(p>=1&&!s.held)return false;busy=true;
      if(s.age>250)blob(s.x*mask.width,s.y*mask.height,M*s.max*(.12+.88*Math.min(1,p)));return true});
    if(busy)idle=0;else{idle+=dt; if(idle>2500){mx.globalCompositeOperation='destination-out';mx.fillStyle='rgba(0,0,0,.02)';mx.fillRect(0,0,mask.width,mask.height);mx.globalCompositeOperation='source-over'}}
    draw(); if(idle<9000)raf=requestAnimationFrame(tick);else{raf=0;mx.clearRect(0,0,mask.width,mask.height);draw()} }
  function go(){idle=0;if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
  function spot(x,y,o){var s={x:x,y:y,age:0,life:o.life,max:o.max,held:!!o.held};if(o.print)print(x*mask.width,y*mask.height,Math.max(mask.width,mask.height)*.09);spots.push(s);go();return s}
  function all(){ if(still){mx.fillStyle='#fff';mx.fillRect(0,0,mask.width,mask.height);draw();return}
    [[.5,.5],[.2,.25],[.8,.25],[.2,.8],[.8,.8],[.5,.1]].forEach(function(p,i){setTimeout(function(){spot(p[0],p[1],{life:1800,max:.5})},i*160)}) }
  var held=null,lx=0,ly=0;
  function at(e){var r=box.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]}
  function up(){if(held){held.held=false;held=null}}
  if(!still){
    box.addEventListener('pointerdown',function(e){up();var p=at(e);lx=p[0];ly=p[1];held=spot(lx,ly,{life:2200,max:.42,held:true,print:true})});
    box.addEventListener('pointermove',function(e){if(!held&&e.pointerType!=='mouse')return;var p=at(e);if(Math.hypot(p[0]-lx,p[1]-ly)<.04)return;lx=p[0];ly=p[1];spot(lx,ly,{life:held?900:500,max:held?.2:.13})});
    addEventListener('pointerup',up);addEventListener('pointercancel',up);
    box.addEventListener('contextmenu',function(e){e.preventDefault()});
  }
  d.getElementById('flood').addEventListener('click',all);
  pic.onload=function(){size();if(!pic.shown){pic.shown=1;seen(box,.45,function(){if(!still)spot(small.matches?.45:.6,small.matches?.62:.6,{life:2600,max:.24,print:true})})}};
  small.addEventListener('change',load);
  if('ResizeObserver' in window)new ResizeObserver(size).observe(box);
  seen(box,0,load);
})();
