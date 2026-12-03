// Prototype palette switch («Повітря» / «Тиша»). Loaded without defer to avoid a colour flash.
(function(){
  var root=document.documentElement, q=new URLSearchParams(location.search).get('theme'), saved=null;
  try{saved=localStorage.getItem('is-proto-theme');}catch(e){}
  function apply(t){
    t=t==='tysha'?'tysha':'povitria';
    if(t==='tysha') root.setAttribute('data-theme','tysha'); else root.removeAttribute('data-theme');
    document.querySelectorAll('[data-theme-set]').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-theme-set')===t));});
    try{localStorage.setItem('is-proto-theme',t);}catch(e){}
  }
  apply(q||saved);
  document.addEventListener('DOMContentLoaded',function(){apply(q||(function(){try{return localStorage.getItem('is-proto-theme');}catch(e){return null;}})());});
  document.addEventListener('click',function(e){var b=e.target.closest('[data-theme-set]');if(b) apply(b.getAttribute('data-theme-set'));});
})();
