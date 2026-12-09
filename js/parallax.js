/* Parallax header yang ringan.
 * - hanya mengubah transform (tidak memicu layout ulang)
 * - satu requestAnimationFrame per frame, listener scroll pasif
 * - berhenti saat header tidak terlihat
 * - efek setengah di layar < 768px, mati total bila "kurangi animasi" aktif
 */
(function () {
  function init(hero) {
    if (!hero) return;
    var layers = Array.prototype.map.call(hero.querySelectorAll('[data-parallax]'), function (el) {
      return { el: el, speed: parseFloat(el.getAttribute('data-parallax')) || 0 };
    });
    if (!layers.length) return;

    var mqGerak = window.matchMedia('(prefers-reduced-motion: reduce)');
    var mqKecil = window.matchMedia('(max-width: 767px)');
    var factor = mqKecil.matches ? 0.5 : 1;
    var terlihat = true;
    var dijadwalkan = false;
    var aktif = false;

    function tulis() {
      dijadwalkan = false;
      if (!aktif || !terlihat) return;
      var y = window.scrollY;
      for (var i = 0; i < layers.length; i++) {
        layers[i].el.style.transform = 'translate3d(0,' + (y * layers[i].speed * factor).toFixed(1) + 'px,0)';
      }
    }
    function jadwalkan() {
      if (!dijadwalkan && aktif && terlihat) { dijadwalkan = true; requestAnimationFrame(tulis); }
    }
    function reset() {
      for (var i = 0; i < layers.length; i++) layers[i].el.style.transform = '';
    }
    function nyalakan() {
      aktif = !mqGerak.matches;
      if (aktif) jadwalkan(); else reset();
    }

    window.addEventListener('scroll', jadwalkan, { passive: true });
    window.addEventListener('resize', jadwalkan, { passive: true });
    function gantiUkuran() { factor = mqKecil.matches ? 0.5 : 1; jadwalkan(); }
    function dengar(mq, fn) {
      if (mq.addEventListener) mq.addEventListener('change', fn); else mq.addListener(fn);
    }
    dengar(mqKecil, gantiUkuran);
    dengar(mqGerak, nyalakan);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        terlihat = entries[0].isIntersecting;
        // hentikan animasi hiasan saat header di luar layar
        hero.classList.toggle('jeda', !terlihat);
        if (terlihat) jadwalkan();
      }).observe(hero);
    }

    nyalakan();
  }

  globalThis.KParallax = { init: init };
})();
