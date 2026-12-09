# Rancangan: "template-kenalan", versi polosan untuk semua orang

Tanggal: 2026-12-09 · Diturunkan dari website TI 2026 (`web-ti-2026`), tapi berdiri sendiri.

## 1. Tujuan & alasan

Pemilik ingin versi **polosan** dari website perkenalan angkatannya: tanpa unsur Teknologi Informasi,
Universitas Sari Mulia, kampus, atau kata "mahasiswa", supaya **siapa saja (orang awam) bisa
memakainya gratis** untuk kelompok apa pun: kelas, komunitas, tim kerja, panitia acara, keluarga, klub.

Berhasil bila: orang yang belum pernah ngoding bisa mengunduh template, mengisi nama grup dan
anggotanya hanya dengan mengedit teks di dalam tanda kutip, membukanya di laptop, lalu menaruhnya
online gratis di GitHub Pages dengan mengikuti README.

## 2. Sasaran / bukan sasaran / anti-sasaran

**Sasaran**
- Satu halaman: header bergaya parallax ringan → bagian "tentang grup" → kartu anggota 9:16 dengan
  pencarian nama → penutup.
- Semua teks yang khas grup bisa diganti dari **satu file pengaturan** (`pengaturan.js`).
- Daftar orang di **satu file data** (`data/anggota.js`).
- Petunjuk berbahasa Indonesia sederhana di dalam setiap file yang perlu diisi + README langkah demi
  langkah (dari unduh sampai online).
- Lisensi bebas (MIT).

**Bukan sasaran**: halaman editor/formulir di browser (bisa ditambah nanti), server/database, akun,
intro animasi, banyak tema.

**Anti-sasaran**
- Sisa unsur IT/kampus (jendela VS Code, terminal, logo aplikasi, "ngoding", Banjarmasin, Sari Mulia,
  "mahasiswa", "angkatan", "jurusan").
- Pemakai harus memasang program (Node, Python, dsb.) hanya untuk memakai template.
- Halaman rusak/kosong karena pengaturan atau data salah ketik/terlewat.
- Kesan "AI slop" (aturan sama dengan proyek asal: tanpa emoji dekoratif di tampilan, tanpa glow/blur,
  tanpa kalimat klise).

## 3. Batasan

HTML/CSS/JS biasa, tanpa library atau aset dari server luar, jalan dengan **klik dua kali
`index.html`** (file://) maupun di GitHub Pages. Gerakan hanya `transform`/`opacity`;
`prefers-reduced-motion` mematikan animasi & parallax. Kontras teks ≥ 4.5:1, huruf ≥ 11px. Lighthouse
aksesibilitas/BP/SEO 100. Tes otomatis dengan `node --test` (hanya untuk pengembang; pemakai tidak perlu).

## 4. Pendekatan (dipilih pemilik: A)

- **A. Template + satu file pengaturan** ← dipilih. Kode sama dengan proyek asal, isi netral, pemakai
  mengedit `pengaturan.js` + `data/anggota.js`. Paling ringan dan paling sedikit yang bisa rusak.
- B. A + halaman editor di browser: paling ramah awam, tapi ±2× pekerjaan dan foto tetap manual. Ditunda.
- C. Salin & hapus teks khusus, tampilan Terminal Night tetap: tercepat, tapi masih bernuansa IT,
  bertentangan dengan permintaan.

## 5. Yang diputuskan pemilik

- Template untuk **semua jenis kelompok**.
- Pendekatan **A**.
- Harus ada **petunjuk** yang jelas supaya orang awam paham.

## 6. Keputusan asisten (bisa dikoreksi)

**Lokasi**: proyek baru `D:\CodinganRay\template-kenalan` dengan repo git sendiri (terpisah dari
`web-ti-2026`, yang tidak diubah).

**Struktur file**
```
index.html            struktur halaman (blok judul/meta untuk Google ditandai "UBAH DI SINI")
pengaturan.js         ← DIISI PEMAKAI: teks grup, label kolom, warna
data/anggota.js       ← DIISI PEMAKAI: daftar orang
foto/                 ← foto anggota (opsional)
css/style.css         tampilan
js/logic.js, js/cards.js, js/parallax.js, js/main.js
tests/                tes untuk pengembang
README.md             panduan langkah demi langkah
LICENSE               MIT
_config.yml, package.json, .gitignore
```

**`pengaturan.js`** (`globalThis.PENGATURAN`), semua punya nilai bawaan yang masuk akal; kunci yang
hilang/kosong memakai bawaan:
- `namaGrup` — mis. "Nama Grup Kamu" (tampil besar di header & penutup)
- `kalimatKecil` — label kecil di atas judul, mis. "Halo, kenalan yuk!"
- `subjudul` — mis. "Kenalan dengan anggota kami"
- `judulTentang`, `teksTentang` — bagian "tentang kami"
- `sebutanAnggota` — mis. "anggota" (dipakai di lencana jumlah, placeholder pencarian, info hasil)
- `judulDaftar` — mis. "Anggota Kami"
- `pesanTidakKetemu` — mis. "Nama itu belum ada di sini. Coba cek lagi ejaannya, ya!"
- `teksPenutup` — mis. "Sampai jumpa!"
- `label`: `{ peran: "Peran", tag: "Tag", hobi: "Hobi", motto: "Motto" }` (dipakai sebagai aria-label
  dan judul kecil bila perlu)
- `warna`: `{ utama: "#FFC94A", aksen: "#7BA7FF", latar: "#FFF6E5" }` — diterapkan ke variabel CSS saat
  halaman dimuat. Teks di atas warna ini selalu tinta gelap; README menyarankan warna terang/pastel.
  Nilai yang bukan warna hex 3/6 digit diabaikan (pakai bawaan).

**Kartu anggota** (`data/anggota.js`, `globalThis.ANGGOTA`): `nama`, `panggilan`, `peran` (pengganti
"jurusan": jabatan/kelas/divisi, boleh kosong), `tag` (0–4 kata singkat, pengganti "minat"; warnanya
berganti-ganti dari palet tetap karena tidak ada kategori baku), `hobi` (0–3, `{emoji, teks}`),
`motto` (≤ 80 huruf), `foto` (path atau ""). Data salah ketik ditoleransi seperti di proyek asal
(teks tunggal dianggap daftar, kolom kosong disembunyikan, foto rusak → inisial). Tag ada **di bawah
foto** (keputusan terbaru di proyek asal).

**Tampilan "polosan"**: gaya kartu stiker (garis tebal, bayangan padat, sedikit miring) dengan latar
terang netral (krem). Header tanpa foto, tanpa kota/ikon: judul `namaGrup` besar dalam kotak stiker,
subjudul, dan beberapa bentuk geometris sederhana (lingkaran, kotak, garis gelombang, bintang 4 sudut)
berwarna `utama`/`aksen` yang melayang dengan parallax dan bergoyang pelan. Satu huruf sans + satu
monospace untuk label kecil. Tanpa intro.

**Pencarian**: sama dengan proyek asal (tanpa beda huruf besar/kecil, apostrof, spasi ganda). Pesan
kosong dari `pengaturan.pesanTidakKetemu`. Placeholder: "Cari nama…".

**Google/pratinjau link**: `<title>`, meta description, og:* tetap di `index.html` (crawler tidak
menjalankan JS), dalam satu blok berkomentar "UBAH DI SINI". `pengaturan.js` juga mengisi
`document.title` agar tab browser cocok bila pemakai lupa mengubah `<title>`. Tanpa og:image bawaan
(pemakai bisa menambah sendiri, dijelaskan di README).

**Petunjuk ("perintah")**
- Komentar di atas `pengaturan.js` dan `data/anggota.js`: apa yang boleh diubah, contoh, aturan tanda
  kutip/koma, "jangan hapus tanda koma di akhir baris", peringatan data pribadi.
- README (Indonesia, kalimat pendek, bernomor): 1) unduh (Code → Download ZIP) & ekstrak; 2) buka
  `index.html` dengan klik dua kali untuk melihat contoh; 3) isi `pengaturan.js` (pakai Notepad atau
  VS Code); 4) isi `data/anggota.js`; 5) tambah foto; 6) cek lagi di browser; 7) online gratis di
  GitHub Pages (buat akun, buat repo public, upload file lewat "Add file → Upload files", Settings →
  Pages); 8) "kalau ada yang salah": kartu tidak muncul/halaman kosong → cek koma & tanda kutip; foto
  tidak muncul → cek nama file persis; 9) minta izin teman sebelum memasang nama & foto; 10) lisensi.
- Jika `data/anggota.js` gagal dibaca (salah ketik fatal), halaman menampilkan pesan ramah
  "Data anggota belum bisa dibaca. Cek tanda koma dan tanda kutip di data/anggota.js" alih-alih kosong.

**Lisensi**: MIT, pemegang hak cipta "Rayy5858" (nama akun GitHub pemilik), tahun 2026.

**Data contoh**: 8 orang fiktif yang jelas contoh (nama umum, peran umum seperti "Ketua",
"Bendahara", "Anggota"), tanpa foto (inisial), supaya grid langsung terlihat penuh.

### 6a. Jawaban atas pertanyaan pemeriksa (keputusan asisten)

1. **Teks bawaan ada di HTML.** `index.html` sudah berisi teks bawaan yang sama dengan nilai bawaan
   `pengaturan.js`; JS hanya menimpa elemen bertanda `data-atur="namaKunci"`. Tanpa JS atau bila
   pengaturan rusak, teks bawaan tetap terlihat (tidak ada kotak kosong).
2. **Urutan kartu = urutan di file** (bisa menaruh "Ketua" paling atas). Opsi
   `pengaturan.urutkanNama: true` mengurutkan A–Z. README menjelaskan keduanya.
3. **Data tidak terbaca** = `globalThis.ANGGOTA` tidak ada atau bukan array → pesan ramah
   "Data anggota belum bisa dibaca…". **`[]`** = keadaan sah → pesan "Belum ada {sebutanAnggota}. Tambahkan
   di data/anggota.js." dan pencarian disembunyikan. `pengaturan.js` rusak/hilang → pakai bawaan diam-diam
   + satu `console.warn` (pemakai awam tetap melihat halaman utuh).
4. **Warna pilihan pemakai**: warna teks di atas `latar`, `utama`, dan `aksen` dipilih otomatis (tinta
   gelap atau putih, mana yang kontrasnya lebih tinggi) lewat fungsi murni `warnaTeksUntuk(hex)` di
   `logic.js` (dites). Warna tag memakai palet pastel tetap dengan teks tinta. Semua warna tema lewat
   variabel CSS; tidak ada sisa palet malam/kota dari proyek asal.
5. **Warna tag** ditentukan dari hash teks tag (huruf kecil, tanpa spasi tepi) → tag yang sama selalu
   berwarna sama di semua kartu.
6. **`label`** hanya berisi `tag` dan `hobi` (kunci `peran`/`motto` dihapus setelah review akhir karena tidak berefek), untuk `aria-label` daftar tag/hobi (tidak ada judul kecil terlihat; tinggi kartu
   9:16 tidak berubah). Motto ≤ 80 huruf adalah **anjuran** (tidak dipotong); tes data pengembang
   memeriksa contoh bawaan saja.

## 7. Diserahkan ke pembuat

Bentuk dan posisi hiasan geometris, palet tag, jarak/ukuran, teks contoh persisnya, urutan langkah
README selama isinya lengkap, rincian tes.
