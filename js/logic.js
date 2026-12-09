/* Logika murni (tanpa DOM): pengaturan, data, pencarian, warna. Bagian ini tidak perlu diubah. */
(function () {
  var BAWAAN = {
    namaGrup: 'Nama Grup Kamu',
    kalimatKecil: 'Halo, kenalan yuk!',
    subjudul: 'Kenalan dengan anggota kami',
    judulTentang: 'Tentang Kami',
    teksTentang: 'Kami sekelompok orang yang suka belajar dan berkegiatan bersama. ' +
      'Di halaman ini kamu bisa berkenalan dengan setiap anggota kami.',
    sebutanAnggota: 'anggota',
    judulDaftar: 'Anggota Kami',
    pesanTidakKetemu: 'Nama itu belum ada di sini. Coba cek lagi ejaannya, ya!',
    teksPenutup: 'Sampai jumpa!',
    urutkanNama: false,
    label: { peran: 'Peran', tag: 'Tag', hobi: 'Hobi', motto: 'Motto' },
    warna: { utama: '#FFC94A', aksen: '#7BA7FF', latar: '#FFF6E5' }
  };

  var PESAN_RUSAK = 'Data anggota belum bisa dibaca. Cek tanda koma dan tanda kutip di data/anggota.js';
  var PESAN_KOSONG = 'Belum ada {sebutanAnggota}. Tambahkan di data/anggota.js.';
  var PESAN_INFO = 'Menampilkan {n} dari {total} {sebutanAnggota}';
  var TINTA = '#1B1B1F';

  function normalize(s) {
    // apostrof (lurus/miring dari keyboard HP) diabaikan: "Nur'aini" = "Nur’aini" = "Nuraini"
    return String(s == null ? '' : s).toLowerCase().replace(/['‘’`]/g, '').trim().replace(/\s+/g, ' ');
  }

  function filterAnggota(list, query) {
    var q = normalize(query);
    if (!q) return list.slice();
    return list.filter(function (m) {
      return normalize(m.nama).indexOf(q) !== -1 || normalize(m.panggilan).indexOf(q) !== -1;
    });
  }

  function sortByName(list) {
    return list.slice().sort(function (a, b) {
      return String(a.nama || '').localeCompare(String(b.nama || ''), 'id', { sensitivity: 'base' });
    });
  }

  function initials(nama) {
    var words = normalize(nama)
      .split(' ')
      .map(function (w) { return w.replace(/^[^\p{L}\p{N}]+/u, ''); })
      .filter(Boolean);
    if (!words.length) return '?';
    var first = Array.from(words[0])[0];
    var last = words.length > 1 ? Array.from(words[words.length - 1])[0] : '';
    return (first + last).toUpperCase();
  }

  function formatTeks(template, nilai) {
    return String(template).replace(/\{(\w+)\}/g, function (asli, kunci) {
      return nilai && Object.prototype.hasOwnProperty.call(nilai, kunci) ? String(nilai[kunci]) : asli;
    });
  }

  function hexValid(s) {
    return typeof s === 'string' && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(s.trim());
  }

  function luminans(hex) {
    var h = hex.trim().slice(1);
    if (h.length === 3) h = h.replace(/./g, '$&$&');
    var rgb = [0, 2, 4].map(function (i) {
      var c = parseInt(h.substr(i, 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  }

  // Pilih tinta gelap atau putih, mana yang lebih kontras dengan warna latar ini.
  function warnaTeksUntuk(hex) {
    if (!hexValid(hex)) return TINTA;
    var l = luminans(hex);
    var kontrasTinta = (l + 0.05) / (luminans(TINTA) + 0.05);
    var kontrasPutih = 1.05 / (l + 0.05);
    return kontrasPutih > kontrasTinta ? '#FFFFFF' : TINTA;
  }

  // Tag yang sama selalu mendapat warna yang sama.
  function tagWarna(tag) {
    var s = normalize(tag);
    var h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return 'tag--' + (h % 6 + 1);
  }

  function teksSah(x) {
    return typeof x === 'string' && x.trim() !== '';
  }

  function gabungPengaturan(pakai) {
    var p = pakai && typeof pakai === 'object' ? pakai : {};
    var hasil = {};
    Object.keys(BAWAAN).forEach(function (k) {
      if (k === 'label' || k === 'warna' || k === 'urutkanNama') return;
      hasil[k] = teksSah(p[k]) ? p[k].trim() : BAWAAN[k];
    });
    hasil.urutkanNama = p.urutkanNama === true;
    var lbl = p.label && typeof p.label === 'object' ? p.label : {};
    var wrn = p.warna && typeof p.warna === 'object' ? p.warna : {};
    hasil.label = {};
    Object.keys(BAWAAN.label).forEach(function (k) {
      hasil.label[k] = teksSah(lbl[k]) ? lbl[k].trim() : BAWAAN.label[k];
    });
    hasil.warna = {};
    Object.keys(BAWAAN.warna).forEach(function (k) {
      hasil.warna[k] = hexValid(wrn[k]) ? wrn[k].trim() : BAWAAN.warna[k];
    });
    return hasil;
  }

  function siapkanData(mentah, urutkan) {
    if (!Array.isArray(mentah)) return { status: 'rusak', list: [] };
    var list = mentah.filter(function (m) {
      return m && typeof m === 'object' && teksSah(m.nama);
    });
    if (!list.length) return { status: 'kosong', list: [] };
    return { status: 'ada', list: urutkan ? sortByName(list) : list };
  }

  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function escapeHTML(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ESC[c]; });
  }

  var api = {
    BAWAAN: BAWAAN,
    PESAN_RUSAK: PESAN_RUSAK,
    PESAN_KOSONG: PESAN_KOSONG,
    PESAN_INFO: PESAN_INFO,
    normalize: normalize,
    filterAnggota: filterAnggota,
    sortByName: sortByName,
    initials: initials,
    formatTeks: formatTeks,
    hexValid: hexValid,
    warnaTeksUntuk: warnaTeksUntuk,
    tagWarna: tagWarna,
    gabungPengaturan: gabungPengaturan,
    siapkanData: siapkanData,
    escapeHTML: escapeHTML
  };
  globalThis.KLogic = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
