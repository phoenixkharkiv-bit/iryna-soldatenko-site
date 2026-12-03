// News list: category filter + "load more" (shows `data-step` tiles at a time).
(function(){
  function boot(){
    var list=document.getElementById('tile-list'); if(!list) return;
    var more=document.getElementById('tile-more');
    var step=+list.getAttribute('data-step')||4, shown=step;
    function render(){
      var cat=(document.querySelector('[name=news-cat]:checked')||{}).value||'all';
      var items=[].slice.call(list.children), match=items.filter(function(li){return cat==='all'||li.dataset.cat===cat;});
      items.forEach(function(li){li.hidden=true;});
      match.slice(0,shown).forEach(function(li){li.hidden=false;});
      if(more) more.hidden=match.length<=shown;
    }
    document.addEventListener('change',function(e){if(e.target.name==='news-cat'){shown=step;render();}});
    if(more) more.addEventListener('click',function(){
      var firstNew=shown; shown+=step; render();
      var vis=[].filter.call(list.children,function(li){return !li.hidden;});
      if(vis[firstNew]){var a=vis[firstNew].querySelector('a'); if(a) a.focus();}
    });
    render();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
