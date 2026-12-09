const test = require('node:test');
const assert = require('node:assert/strict');
const L = require('../js/logic.js');
require('../pengaturan.js');
require('../data/anggota.js');

test('PENGATURAN contoh sama dengan BAWAAN', () => {
  assert.deepEqual(globalThis.PENGATURAN, L.BAWAAN);
});

test('ANGGOTA contoh sah', () => {
  const d = globalThis.ANGGOTA;
  assert.equal(d.length, 8);
  assert.equal(L.siapkanData(d).status, 'ada');
  for (const m of d) {
    assert.deepEqual(Object.keys(m).sort(), ['foto', 'hobi', 'motto', 'nama', 'panggilan', 'peran', 'tag']);
    assert.ok(m.tag.length <= 4 && m.hobi.length <= 3 && m.motto.length <= 80, m.nama);
    assert.equal(m.foto, '');
  }
  assert.equal(d[0].peran, 'Ketua');
});
