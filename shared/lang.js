// Prototype language switch: UA (default) / EN.
// Elements carry class "uk" or "en"; CSS hides the inactive one.
(function () {
  var root = document.documentElement;
  var params = new URLSearchParams(location.search);
  var saved = null;
  try { saved = localStorage.getItem('is-proto-lang'); } catch (e) {}
  var lang = params.get('lang') || saved || 'uk';

  function apply(next) {
    lang = next === 'en' ? 'en' : 'uk';
    root.setAttribute('data-ui', lang);
    root.lang = lang;
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === lang));
    });
    try { localStorage.setItem('is-proto-lang', lang); } catch (e) {}
  }

  apply(lang);
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-set-lang]');
    if (b) apply(b.getAttribute('data-set-lang'));
  });
})();
