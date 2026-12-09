const test = require('node:test');
const assert = require('node:assert/strict');
const L = require('../js/logic.js');

const list = [
  { nama: 'Rina Amalia', panggilan: 'Rina' },
  { nama: 'Budi Santoso', panggilan: 'Budi' },
];

test('filter: huruf besar/kecil, spasi, apostrof, panggilan', () => {
  assert.equal(L.filterAnggota(list, '  RINA  ')[0].nama, 'Rina Amalia');
  assert.equal(L.filterAnggota(list, 'santo')[0].nama, 'Budi Santoso');
  assert.equal(L.filterAnggota([{ nama: 'Rina  Amalia', panggilan: 'R' }], 'rina amalia').length, 1);
  assert.equal(L.filterAnggota([{ nama: 'Muhammad Rizky', panggilan: 'Iki' }], 'iki').length, 1);
  assert.equal(L.filterAnggota([{ nama: "Nur'aini", panggilan: 'Nur' }], 'nur’aini').length, 1);
  assert.deepEqual(L.filterAnggota(list, 'zzz'), []);
  for (const q of ['', '   ']) {
    const r = L.filterAnggota(list, q);
    assert.equal(r.length, 2);
    assert.notEqual(r, list);
  }
});

test('initials', () => {
  assert.equal(L.initials('Rina Amalia'), 'RA');
  assert.equal(L.initials('Budi'), 'B');
  assert.equal(L.initials('Ahmad Fauzan Hakim'), 'AH');
  assert.equal(L.initials(''), '?');
});

test('sortByName alfabetis dan tidak mengubah input', () => {
  const input = [{ nama: 'Citra' }, { nama: 'aulia' }, { nama: 'Budi' }];
  const copy = input.slice();
  assert.deepEqual(L.sortByName(input).map((m) => m.nama), ['aulia', 'Budi', 'Citra']);
  assert.deepEqual(input, copy);
});

test('formatTeks', () => {
  assert.equal(L.formatTeks('Belum ada {sebutanAnggota}.', { sebutanAnggota: 'peserta' }), 'Belum ada peserta.');
  assert.equal(L.formatTeks('{n} dari {total} {x}', { n: 2, total: 8 }), '2 dari 8 {x}');
});

test('hexValid', () => {
  for (const ok of ['#fff', '#FFC94A', '#7ba7ff']) assert.ok(L.hexValid(ok), ok);
  for (const no of ['merah', '#12', 'FFC94A', '#ggg', '', null, '#FFC94A00']) assert.ok(!L.hexValid(no), String(no));
});

test('warnaTeksUntuk', () => {
  assert.equal(L.warnaTeksUntuk('#FFC94A'), '#1B1B1F');
  assert.equal(L.warnaTeksUntuk('#FFF6E5'), '#1B1B1F');
  assert.equal(L.warnaTeksUntuk('#1E2A78'), '#FFFFFF');
  assert.equal(L.warnaTeksUntuk('#000'), '#FFFFFF');
  assert.equal(L.warnaTeksUntuk('bukan'), '#1B1B1F');
});

test('tagWarna stabil & dalam rentang', () => {
  assert.equal(L.tagWarna('Musik'), L.tagWarna('  musik '));
  const set = new Set(['Musik', 'Olahraga', 'Masak', 'Desain', 'Baca', 'Game', 'Foto', 'Jalan'].map(L.tagWarna));
  for (const k of set) assert.match(k, /^tag--[1-6]$/);
  assert.ok(set.size >= 3);
  assert.match(L.tagWarna(''), /^tag--[1-6]$/);
});

test('gabungPengaturan', () => {
  const g = L.gabungPengaturan({
    namaGrup: 'Klub Buku', subjudul: '', label: { hobi: 'Kegemaran' },
    warna: { utama: 'merah', aksen: '#123456' }, urutkanNama: 'ya',
  });
  assert.equal(g.namaGrup, 'Klub Buku');
  assert.equal(g.subjudul, L.BAWAAN.subjudul);
  assert.equal(g.label.hobi, 'Kegemaran');
  assert.equal(g.label.tag, 'Tag');
  assert.equal(g.warna.utama, '#FFC94A');
  assert.equal(g.warna.aksen, '#123456');
  assert.equal(g.urutkanNama, false);
  assert.equal(L.gabungPengaturan({ urutkanNama: true }).urutkanNama, true);
  assert.deepEqual(L.gabungPengaturan(undefined), L.BAWAAN);
  assert.notEqual(L.gabungPengaturan(undefined).label, L.BAWAAN.label);
  assert.deepEqual(L.gabungPengaturan({ label: 'x', warna: null }), L.BAWAAN);
});

test('siapkanData', () => {
  assert.equal(L.siapkanData(undefined).status, 'rusak');
  assert.equal(L.siapkanData('x').status, 'rusak');
  assert.equal(L.siapkanData([]).status, 'kosong');
  assert.equal(L.siapkanData([null, { nama: '' }, 5]).status, 'kosong');
  const r = L.siapkanData([{ nama: 'Citra' }, null, { nama: 'Ani' }], false);
  assert.equal(r.status, 'ada');
  assert.deepEqual(r.list.map((m) => m.nama), ['Citra', 'Ani']);
  assert.deepEqual(L.siapkanData([{ nama: 'Citra' }, { nama: 'Ani' }], true).list.map((m) => m.nama), ['Ani', 'Citra']);
});

test('pesan persis', () => {
  assert.equal(L.PESAN_RUSAK, 'Data anggota belum bisa dibaca. Cek tanda koma dan tanda kutip di data/anggota.js');
  assert.equal(L.PESAN_KOSONG, 'Belum ada {sebutanAnggota}. Tambahkan di data/anggota.js.');
  assert.equal(L.PESAN_INFO, 'Menampilkan {n} dari {total} {sebutanAnggota}');
});

test('escapeHTML', () => {
  assert.equal(L.escapeHTML('<a href="x">\'&'), '&lt;a href=&quot;x&quot;&gt;&#39;&amp;');
  assert.equal(L.escapeHTML(null), '');
});
