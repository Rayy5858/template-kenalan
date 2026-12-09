const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const L = require('../js/logic.js');
const { cardHTML } = require('../js/cards.js');
const baca = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');

test('label hanya berisi kolom yang benar-benar dipakai (tag, hobi)', () => {
  assert.deepEqual(Object.keys(L.BAWAAN.label).sort(), ['hobi', 'tag']);
  const h = cardHTML({ nama: 'A', peran: 'Ketua', motto: 'z' }, 0);
  assert.ok(!/<p[^>]*aria-label/.test(h), 'aria-label tidak boleh di <p>');
  assert.ok(!/peran:|motto:/.test(baca('pengaturan.js').split('label: {')[1].split('}')[0]));
  assert.ok(!/peran: "Jabatan"/.test(baca('README.md')));
});

test('petunjuk data menjelaskan kutip satu di dalam tulisan', () => {
  assert.match(baca('data/anggota.js'), /kutip satu/);
  assert.match(baca('README.md'), /kutip satu/);
});

test('README memperingatkan pemakai Mac soal TextEdit', () => {
  assert.match(baca('README.md'), /TextEdit/);
});

test('pesan "tidak ketemu" diumumkan ke pembaca layar', () => {
  assert.match(baca('index.html'), /id="kosong"[^>]*role="status"|role="status"[^>]*id="kosong"/);
});
