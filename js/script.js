// 포인핸드 — small progressive-enhancement script
(function () {
  // Footer copyright year
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Scroll-to-top button
  var scrollBtn = document.getElementById('scrollTop');
  if (scrollBtn) {
    var toggle = function () {
      var show = window.scrollY > 480;
      scrollBtn.hidden = !show;
    };
    window.addEventListener('scroll', toggle, { passive: true });
    toggle();

    scrollBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
