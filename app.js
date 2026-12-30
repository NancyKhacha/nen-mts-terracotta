(function(){
  var d=document;
  d.documentElement.classList.add('js');
  var bar=d.querySelector('.bar'), hero=d.querySelector('.hero');
  function top(){bar.classList.toggle('bar--on',scrollY>hero.offsetHeight-90)} addEventListener('scroll',top,{passive:true});top();
})();
