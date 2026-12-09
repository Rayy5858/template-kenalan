const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const AKAR = path.join(__dirname, '..');
function berkas() {
  const daftar = ['index.html', 'pengaturan.js', 'README.md'];
  for (const dir of ['data', 'js', 'css']) {
    if (!fs.existsSync(path.join(AKAR, dir))) continue;
    for (const f of fs.readdirSync(path.join(AKAR, dir))) daftar.push(path.join(dir, f));
  }
  return daftar
    .filter((f) => fs.existsSync(path.join(AKAR, f)) && fs.statSync(path.join(AKAR, f)).isFile())
    .map((f) => [f, fs.readFileSync(path.join(AKAR, f), 'utf8')]);
}

test('tidak ada unsur kampus/IT', () => {
  const LARANG = /mahasiswa|angkatan|jurusan|teknologi informasi|sari mulia|banjarmasin|kampus|ngoding|vs ?code|powershell/i;
  const semua = berkas();
  assert.ok(semua.length >= 3);
  for (const [f, isi] of semua) {
    const m = isi.match(LARANG);
    assert.ok(!m, `${f}: "${m && m[0]}"`);
  }
});
