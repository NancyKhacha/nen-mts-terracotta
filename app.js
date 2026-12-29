(function(){
  var d=document;
  d.documentElement.classList.add('js');
  var bar=d.querySelector('.bar'), hero=d.querySelector('.hero');
  function top(){bar.classList.toggle('bar--on',scrollY>hero.offsetHeight-90)} addEventListener('scroll',top,{passive:true});top();
  function seen(el,part,fn){ if(!('IntersectionObserver' in window)){fn();return}
    var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();fn()}},{threshold:part}); o.observe(el); }
  var wall=d.querySelector('.prints__wall'); seen(wall,.2,function(){wall.classList.add('on')});
})();
