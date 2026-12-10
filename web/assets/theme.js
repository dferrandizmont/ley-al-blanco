// Tema claro u oscuro. Sin preferencia guardada manda el sistema (prefers-color-scheme); al pulsar el botón se guarda la
// elección. Se carga en el <head>, antes de pintar, para que no haya parpadeo. También marca la página como con JS (clase js):
// sin JS no aparece el botón de tema, ni la demo, ni las flechas de las capturas.
(function () {
  var KEY = 'theme';
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  root.classList.add('js');

  function stored() {
    try { var v = localStorage.getItem(KEY); return v === 'light' || v === 'dark' ? v : null; } catch (e) { return null; }
  }
  function effective() {
    return root.getAttribute('data-theme') || (media && media.matches ? 'dark' : 'light');
  }

  var saved = stored();
  if (saved) root.setAttribute('data-theme', saved);

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('[data-theme-toggle]');
    var metas = [].slice.call(document.querySelectorAll('meta[name="theme-color"]'));
    metas.forEach(function (m) { m.setAttribute('data-orig', m.getAttribute('content')); });
    // El color de la barra del navegador sigue a la banda verde de la cabecera: con una elección explícita se fija a ese color;
    // sin ella, vuelven los dos valores (claro y oscuro) que dependen del sistema.
    function sync() {
      if (btn) btn.setAttribute('aria-pressed', effective() === 'dark' ? 'true' : 'false');
      var band = getComputedStyle(root).getPropertyValue('--band').trim();
      metas.forEach(function (m) {
        m.setAttribute('content', root.getAttribute('data-theme') && band ? band : m.getAttribute('data-orig'));
      });
    }
    sync();
    if (btn) {
      btn.addEventListener('click', function () {
        var next = effective() === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem(KEY, next); } catch (e) { /* sin almacenamiento: vale para esta visita */ }
        sync();
      });
    }
    if (media && media.addEventListener) media.addEventListener('change', sync);
  });
})();
