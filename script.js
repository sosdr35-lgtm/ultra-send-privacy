(function(){
  var nav=document.getElementById('nav');
  if(nav){
    var onScroll=function(){nav.classList.toggle('scrolled',window.scrollY>30)};
    window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  }

  var items=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
    },{threshold:.15});
    items.forEach(function(el,i){el.style.transitionDelay=(i%3)*90+'ms';io.observe(el)});
  }else{items.forEach(function(el){el.classList.add('in')})}

  var fine=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  if(!fine)return;

  var glow=document.querySelector('.glow');
  window.addEventListener('mousemove',function(e){
    if(glow){glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'}
  },{passive:true});

  document.querySelectorAll('.tilt').forEach(function(c){
    c.addEventListener('mousemove',function(e){
      var r=c.getBoundingClientRect();
      var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      c.style.transform='perspective(700px) rotateY('+(x*10)+'deg) rotateX('+(-y*10)+'deg) translateY(-4px)';
    });
    c.addEventListener('mouseleave',function(){c.style.transform=''});
  });

  var scene=document.querySelector('.scene');
  if(scene){
    window.addEventListener('mousemove',function(e){
      var x=(e.clientX/window.innerWidth-.5)*14,y=(e.clientY/window.innerHeight-.5)*10;
      scene.style.transform='rotateY('+x+'deg) rotateX('+(-y)+'deg)';
    },{passive:true});
  }
})();
