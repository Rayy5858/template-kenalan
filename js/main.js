/* Merangkai halaman: pengaturan, warna, kartu, pencarian, animasi. Bagian ini tidak perlu diubah. */
(function () {
  var L = window.KLogic;

  // 1. Pengaturan (yang kosong/salah memakai bawaan, jadi halaman selalu utuh).
  if (!window.PENGATURAN || typeof window.PENGATURAN !== 'object') {
    console.warn('pengaturan.js tidak terbaca; memakai tulisan bawaan. Cek tanda koma dan tanda kutip di pengaturan.js.');
  }
  var p = L.gabungPengaturan(window.PENGATURAN);

  // 2. Tulisan. textContent: isi pengaturan selalu tampil sebagai teks, bukan kode.
  document.querySelectorAll('[data-atur]').forEach(function (el) {
    var kunci = el.getAttribute('data-atur');
    if (typeof p[kunci] === 'string') el.textContent = p[kunci];
  });
  if (document.title === L.BAWAAN.namaGrup + ' · ' + L.BAWAAN.subjudul) {
    document.title = p.namaGrup + ' · ' + p.subjudul;
  }

  // 3. Warna.
  var gaya = document.documentElement.style;
  ['utama', 'aksen', 'latar'].forEach(function (k) {
    gaya.setProperty('--' + k, p.warna[k]);
    gaya.setProperty('--teks-' + k, L.warnaTeksUntuk(p.warna[k]));
  });
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', p.warna.latar);

  // 4. Data anggota.
  var r = L.siapkanData(window.ANGGOTA, p.urutkanNama);
  var data = r.list;
  var grid = document.getElementById('grid');
  var input = document.getElementById('cari');
  var cariWadah = document.getElementById('cari-wadah');
  var info = document.getElementById('hasil-info');
  var kosong = document.getElementById('kosong');
  var pesanData = document.getElementById('pesan-data');

  document.querySelectorAll('[data-jumlah]').forEach(function (el) { el.textContent = data.length; });

  if (r.status !== 'ada') {
    if (r.status === 'rusak') console.warn(L.PESAN_RUSAK);
    pesanData.textContent = r.status === 'rusak'
      ? L.PESAN_RUSAK
      : L.formatTeks(L.PESAN_KOSONG, { sebutanAnggota: p.sebutanAnggota });
    pesanData.hidden = false;
    cariWadah.hidden = true;
    grid.hidden = true;
    if (window.KParallax) window.KParallax.init(document.getElementById('hero'));
    return;
  }

  // 5. Kartu: dirender sekali.
  grid.innerHTML = data.map(function (m, i) { return window.KCards.cardHTML(m, i, p.label); }).join('');
  var kartu = Array.prototype.slice.call(grid.children);
  kartu.forEach(function (el, i) { el.style.setProperty('--d', (i % 5) * 60 + 'ms'); });

  // Pencarian: sembunyikan/tampilkan kartu tanpa render ulang.
  function saring() {
    var q = input.value;
    var cocok = new Set(L.filterAnggota(data, q));
    kartu.forEach(function (el, i) { el.hidden = !cocok.has(data[i]); });
    kosong.hidden = cocok.size > 0;
    info.textContent = L.normalize(q) && cocok.size > 0
      ? L.formatTeks(L.PESAN_INFO, { n: cocok.size, total: data.length, sebutanAnggota: p.sebutanAnggota })
      : '';
    tampilkanHasil();
  }

  // Kalau sedang di bawah, hasil yang menyusut bisa berada di atas layar: geser ke awal daftar.
  function tampilkanHasil() {
    var batas = cariWadah.getBoundingClientRect().bottom + 12;
    var atasGrid = grid.getBoundingClientRect().top;
    if (atasGrid < batas) {
      var halus = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: window.scrollY + atasGrid - batas, behavior: halus ? 'smooth' : 'auto' });
    }
  }
  input.addEventListener('input', saring);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { input.value = ''; saring(); }
  });

  // Animasi muncul saat digulir (mati bila pengguna minta kurangi animasi).
  var kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (kurangiGerak || !('IntersectionObserver' in window)) {
    kartu.forEach(function (el) { el.classList.add('terlihat'); });
  } else {
    document.documentElement.classList.add('anim');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('terlihat'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    kartu.forEach(function (el) { io.observe(el); });
  }

  if (window.KParallax) window.KParallax.init(document.getElementById('hero'));
})();
