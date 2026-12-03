// Featured-news slider / carousel built on CSS scroll-snap.
// Works for 1 slide per view and several per view. Autoplay pauses on hover,
// on focus, with the pause button, and when the visitor asks for reduced motion.
(function(){
  function init(root){
    var track=root.querySelector('.slides');
    var slides=[].slice.call(track.children);
    var prev=root.querySelector('[data-prev]'), next=root.querySelector('[data-next]');
    var dotsBox=root.querySelector('.dots'), pauseBtn=root.querySelector('[data-pause]');
    var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var playing=!reduce, hover=false, timer=null;

    function step(){return slides.length>1?slides[1].offsetLeft-slides[0].offsetLeft:track.clientWidth;}
    function perView(){return Math.max(1,Math.round(track.clientWidth/step()));}
    function maxIndex(){return Math.max(0,slides.length-perView());}
    function index(){return Math.round(track.scrollLeft/step());}
    function go(i){
      var m=maxIndex(); if(i>m) i=0; if(i<0) i=m;
      track.scrollTo({left:i*step(),behavior:reduce?'auto':'smooth'});
    }
    function buildDots(){
      if(!dotsBox) return;
      var n=maxIndex()+1, h='';
      for(var i=0;i<n;i++) h+='<button type="button" aria-label="'+(i+1)+'"></button>';
      dotsBox.innerHTML=h; sync();
    }
    function sync(){
      var i=index();
      if(dotsBox) [].forEach.call(dotsBox.children,function(d,k){d.setAttribute('aria-current',k===i?'true':'false');});
      slides.forEach(function(s,k){var vis=k>=i&&k<i+perView();s.setAttribute('aria-hidden',vis?'false':'true');s.querySelectorAll('a,button').forEach(function(a){a.tabIndex=vis?0:-1;});});
      var c=root.querySelector('.counter'); if(c) c.textContent=(i+1)+' / '+(maxIndex()+1);
    }
    function tick(){ if(playing&&!hover) go(index()+1); }
    function setPlaying(p){
      playing=p;
      if(pauseBtn){pauseBtn.setAttribute('aria-pressed',String(!p));pauseBtn.classList.toggle('is-paused',!p);}
      clearInterval(timer); if(p) timer=setInterval(tick,6500);
    }
    prev&&prev.addEventListener('click',function(){go(index()-1);});
    next&&next.addEventListener('click',function(){go(index()+1);});
    dotsBox&&dotsBox.addEventListener('click',function(e){var b=e.target.closest('button');if(b) go([].indexOf.call(dotsBox.children,b));});
    pauseBtn&&pauseBtn.addEventListener('click',function(){setPlaying(!playing);});
    root.addEventListener('mouseenter',function(){hover=true;});
    root.addEventListener('mouseleave',function(){hover=false;});
    root.addEventListener('focusin',function(){hover=true;});
    root.addEventListener('focusout',function(){hover=false;});
    root.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){go(index()+1);}if(e.key==='ArrowLeft'){go(index()-1);}});
    var t; track.addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(sync,80);});
    window.addEventListener('resize',buildDots);
    buildDots(); setPlaying(playing);
  }
  function boot(){document.querySelectorAll('[data-slider]').forEach(init);}
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
