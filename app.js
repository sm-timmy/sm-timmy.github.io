// Сортировка игр и счётчик скачиваний.
(function () {
  var grid = document.getElementById('games');
  var buttons = document.querySelectorAll('[data-sort]');
  function apply(key) {
    if (!grid) return;
    [].slice.call(grid.children).sort(function (a, b) { return Number(b.dataset[key]) - Number(a.dataset[key]); })
      .forEach(function (c) { grid.appendChild(c); });
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.sort === key)); });
    try { localStorage.setItem('sort', key); } catch (e) {}
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { apply(b.dataset.sort); }); });
  var saved = null; try { saved = localStorage.getItem('sort'); } catch (e) {}
  if (saved && saved !== 'installs') apply(saved);

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var to = Number(el.dataset.count), fmt = function (n) { return n.toLocaleString('ru-RU'); };
    if (reduce || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; io.disconnect();
        var t0 = performance.now();
        (function f(t) { var p = Math.min(1, (t - t0) / 1400); el.textContent = fmt(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(f); })(t0);
      });
    });
    io.observe(el);
  });
})();
