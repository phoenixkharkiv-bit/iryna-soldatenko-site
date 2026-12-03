// Research map: hovering or focusing a direction dims the other branches.
(function(){
  function boot(){
    document.querySelectorAll('.rmap svg').forEach(function(svg){
      var fig=svg.closest('.rmap');
      svg.querySelectorAll('.node').forEach(function(n){
        var k=n.getAttribute('data-dir');
        function on(){fig.setAttribute('data-active',k);}
        function off(){fig.removeAttribute('data-active');}
        n.addEventListener('mouseenter',on); n.addEventListener('mouseleave',off);
        n.addEventListener('focus',on); n.addEventListener('blur',off);
      });
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
