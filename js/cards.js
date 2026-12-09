/* Membuat HTML satu kartu anggota. Bagian ini tidak perlu diubah. */
(function () {
  var L = globalThis.KLogic || (typeof require !== 'undefined' ? require('./logic.js') : null);
  var esc = L.escapeHTML;
  var WARNA = ['#FFD66B', '#9EC1FF', '#FFAFC5', '#9BE3BF'];

  // Toleran terhadap salah ketik di data: teks tunggal dianggap daftar, isi kosong dibuang.
  function daftar(x) { return x == null ? [] : [].concat(x); }
  function ada(x) { return x != null && String(x).trim() !== ''; }

  function cardHTML(m, index, label) {
    m = m || {};
    label = label || L.BAWAAN.label;
    var punyaFoto = ada(m.foto);
    var foto = punyaFoto
      ? '<img src="' + esc(m.foto) + '" alt="Foto ' + esc(m.nama) + '" loading="lazy" decoding="async"' +
        ' width="360" height="400"' +
        ' onerror="this.parentNode.classList.add(\'kartu__foto--inisial\');this.remove()">'
      : '';

    var tag = daftar(m.tag).filter(ada).map(function (t) {
      return '<li class="stiker ' + L.tagWarna(t) + '">' + esc(String(t).trim()) + '</li>';
    }).join('');

    var hobi = daftar(m.hobi).map(function (h) {
      return typeof h === 'object' && h ? h : { emoji: '', teks: h };
    }).filter(function (h) { return ada(h.teks); }).map(function (h) {
      var emoji = ada(h.emoji) ? '<span aria-hidden="true">' + esc(h.emoji) + '</span> ' : '';
      return '<li>' + emoji + esc(h.teks) + '</li>';
    }).join('');

    return (
      '<article class="kartu">' +
        '<div class="kartu__foto' + (punyaFoto ? '' : ' kartu__foto--inisial') +
          '" style="--warna:' + WARNA[(index || 0) % WARNA.length] + '">' +
          foto +
          '<span class="kartu__inisial" aria-hidden="true">' + esc(L.initials(m.nama)) + '</span>' +
        '</div>' +
        '<div class="kartu__isi">' +
          '<h3 class="kartu__nama">' + esc(m.nama) + '</h3>' +
          (ada(m.panggilan) ? '<p class="kartu__panggilan">"' + esc(m.panggilan) + '"</p>' : '') +
          (ada(m.peran) ? '<p class="kartu__peran">' + esc(m.peran) + '</p>' : '') +
          (tag ? '<ul class="kartu__tag" aria-label="' + esc(label.tag) + '">' + tag + '</ul>' : '') +
          (hobi ? '<ul class="kartu__hobi" aria-label="' + esc(label.hobi) + '">' + hobi + '</ul>' : '') +
          (ada(m.motto) ? '<p class="kartu__motto" aria-label="' + esc(label.motto) + '">' + esc(m.motto) + '</p>' : '') +
        '</div>' +
      '</article>'
    );
  }

  var api = { cardHTML: cardHTML };
  globalThis.KCards = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
