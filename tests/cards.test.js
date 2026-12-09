const test = require('node:test');
const assert = require('node:assert/strict');
const { cardHTML } = require('../js/cards.js');

const LBL = { peran: 'Peran', tag: 'Tag', hobi: 'Hobi', motto: 'Motto' };
const lengkap = {
  nama: 'Rina Amalia', panggilan: 'Rina', peran: 'Ketua', tag: ['Musik', 'Masak'],
  hobi: [{ emoji: '📷', teks: 'Foto' }, { emoji: '🎧', teks: 'Musik' }], motto: 'pelan-pelan asal sampai', foto: '',
};
const jumlahStiker = (h) => (h.match(/class="stiker /g) || []).length;

test('kartu lengkap', () => {
  const h = cardHTML(lengkap, 0, LBL);
  for (const s of ['Rina Amalia', '"Rina"', 'Ketua', 'Foto', 'pelan-pelan asal sampai', 'aria-label="Tag"', 'aria-label="Hobi"']) {
    assert.ok(h.includes(s), s);
  }
  assert.equal(jumlahStiker(h), 2);
  assert.match(h, /class="stiker tag--[1-6]"/);
  assert.ok(h.includes('kartu__foto--inisial') && h.includes('>RA<'));
});

test('tag ada di bawah foto, setelah peran', () => {
  const h = cardHTML(lengkap, 0, LBL);
  const foto = h.slice(h.indexOf('kartu__foto'), h.indexOf('kartu__isi'));
  assert.ok(!foto.includes('kartu__tag'));
  assert.ok(h.indexOf('kartu__tag') > h.indexOf('kartu__peran'));
});

test('kolom kosong tidak dirender', () => {
  const h = cardHTML({ nama: 'Ani' }, 0, LBL);
  for (const c of ['kartu__panggilan', 'kartu__peran', 'kartu__tag', 'kartu__hobi', 'kartu__motto']) {
    assert.ok(!h.includes(c), c);
  }
  assert.ok(h.includes('kartu__foto--inisial') && h.includes('>A<'));
  const h2 = cardHTML({ nama: 'Ani', panggilan: ' ', peran: '', tag: [], hobi: [], motto: '' }, 0, LBL);
  assert.ok(!/kartu__(panggilan|peran|tag|hobi|motto)/.test(h2));
});

test('tag kosong dibuang, teks tunggal diterima', () => {
  assert.equal(jumlahStiker(cardHTML({ nama: 'A', tag: ['', '  ', 'Musik'] }, 0, LBL)), 1);
  assert.equal(jumlahStiker(cardHTML({ nama: 'A', tag: 'Musik' }, 0, LBL)), 1);
  assert.ok(cardHTML({ nama: 'A', hobi: 'Baca' }, 0, LBL).includes('Baca'));
  assert.ok(!cardHTML({ nama: 'A', hobi: [{ emoji: '', teks: '' }] }, 0, LBL).includes('kartu__hobi'));
});

test('foto', () => {
  const h = cardHTML({ nama: 'Ani', foto: 'foto/ani.jpg' }, 0, LBL);
  assert.ok(h.includes('src="foto/ani.jpg"') && h.includes('alt="Foto Ani"') && h.includes('loading="lazy"'));
  assert.ok(h.includes('class="kartu__foto"'));
});

test('escape', () => {
  const h = cardHTML({ nama: '<script>x</script>', motto: '"a"', foto: 'x" onload="y' }, 0, LBL);
  assert.ok(!h.includes('<script>') && !h.includes('onload="y'));
});

test('label dipakai sebagai aria-label; tanpa label pakai bawaan', () => {
  assert.ok(cardHTML({ nama: 'A', tag: ['x'] }, 0, { ...LBL, tag: 'Keahlian' }).includes('aria-label="Keahlian"'));
  assert.ok(cardHTML({ nama: 'A', tag: ['x'] }, 0).includes('aria-label="Tag"'));
});

test('tidak ada sisa istilah lama', () => {
  const h = cardHTML({ nama: 'A', peran: 'Ketua', tag: ['x'], hobi: ['y'], motto: 'z' }, 0, LBL);
  assert.ok(!/jurusan|minat|kursor/.test(h));
});
