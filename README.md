# template-kenalan

Template website perkenalan satu halaman untuk grup apa saja: kelas, komunitas,
tim kerja, panitia acara, klub, atau keluarga. Isinya kartu setiap anggota
(nama, peran, tag, hobi, motto, foto) lengkap dengan pencarian nama.

- **Gratis**, boleh dipakai, diubah, dan dibagikan siapa saja (lisensi MIT).
- **Tidak perlu memasang program apa pun.** Cukup mengedit dua file teks.
- Bisa dibuka di laptop dan HP, dan bisa ditaruh online gratis di GitHub Pages.

---

## Cara memakai

### 1. Unduh template

1. Di halaman GitHub template ini, klik tombol hijau **Code**, lalu **Download ZIP**.
2. Klik kanan file ZIP yang terunduh, pilih **Extract All** (Ekstrak Semua).
3. Buka folder hasil ekstraknya.

### 2. Lihat contohnya

Klik dua kali file **`index.html`**. Website contoh akan terbuka di browser.
Biarkan tab ini terbuka; nanti kamu tinggal menekan **F5** untuk melihat perubahan.

### 3. Isi pengaturan grup (`pengaturan.js`)

Buka `pengaturan.js` dengan **Notepad** (klik kanan → Open with → Notepad) atau
aplikasi pengedit teks lain. Ganti tulisan di dalam tanda kutip:

> **Pakai Mac?** Buka dengan **TextEdit**, pilih menu **Format → Make Plain Text**, lalu
> matikan **Edit → Substitutions → Smart Quotes**. Tanpa itu, tanda kutip berubah jadi
> kutip miring dan website tidak bisa membaca filenya.

| Baris | Artinya | Contoh |
|---|---|---|
| `namaGrup` | Nama grup, tampil besar di atas dan bawah | `"Klub Baca Senja"` |
| `kalimatKecil` | Tulisan kecil di atas nama grup | `"Halo, kenalan yuk!"` |
| `subjudul` | Kalimat di bawah nama grup | `"Kenalan dengan pengurus kami"` |
| `judulTentang`, `teksTentang` | Judul dan cerita singkat tentang grup | `"Tentang Kami"` |
| `sebutanAnggota` | Sebutan untuk orang-orangnya, huruf kecil | `"anggota"`, `"peserta"`, `"siswa"` |
| `judulDaftar` | Judul di atas kartu | `"Pengurus 2026"` |
| `pesanTidakKetemu` | Pesan kalau nama yang dicari tidak ada | |
| `teksPenutup` | Kalimat paling bawah | `"Sampai jumpa!"` |
| `urutkanNama` | `false` = urutan sesuai file data, `true` = urut A–Z | `false` |
| `label` | Nama daftar tag dan hobi, dibacakan untuk pengunjung tunanetra | `hobi: "Kegemaran"` |
| `warna` | Warna `utama`, `aksen`, `latar`, dalam kode `#RRGGBB` | `"#FF9EAA"` |

Simpan (**Ctrl+S**), lalu tekan **F5** di browser.

> Kode warna bisa dicari dengan mengetik **color picker** di Google. Warna terang
> atau pastel paling cocok. Warna tulisan akan menyesuaikan sendiri supaya tetap terbaca.

### 4. Isi daftar anggota (`data/anggota.js`)

Buka `data/anggota.js`. Satu orang = satu baris seperti ini:

```js
{ nama: "Rina Amalia", panggilan: "Rina", peran: "Ketua", tag: ["Musik", "Masak"], hobi: [{ emoji: "📷", teks: "Foto" }], motto: "Pelan-pelan asal sampai.", foto: "" },
```

- **Menambah orang:** salin satu baris lengkap, tempel di bawahnya, lalu ganti isinya.
- **Menghapus orang:** hapus satu baris lengkapnya.
- Semua tulisan harus di dalam tanda kutip `"..."`, dan setiap baris diakhiri `},`
- Butuh tanda kutip di dalam tulisan? Pakai kutip satu: `motto: "Kata ibu: 'jangan menyerah'"`.
  Kutip dua di dalam kutip dua membuat seluruh daftar tidak terbaca.
- `tag` boleh 0–4 kata, `hobi` 0–3. Kolom yang dikosongkan (`""` atau `[]`) tidak tampil.
- Motto sebaiknya tidak lebih dari 80 huruf supaya kartunya rapi.

### 5. Tambahkan foto (boleh dilewati)

1. Taruh foto di folder **`foto/`**, misalnya `foto/rina.jpg`.
2. Tulis lokasinya di kolom foto: `foto: "foto/rina.jpg"`.
3. Nama file harus **persis sama**, termasuk huruf besar/kecil (`Rina.JPG` berbeda dengan `rina.jpg`).
4. Pakai foto tegak (potret), ukurannya sebaiknya di bawah 200 KB supaya cepat dibuka di HP.

Tanpa foto, kartu menampilkan huruf depan nama.

### 6. Cek lagi

Tekan **F5** di browser. Coba ketik nama di kotak pencarian. Coba juga buka di HP
setelah website online (langkah 7).

### 7. Taruh online gratis (GitHub Pages)

1. Buat akun di **github.com** (gratis).
2. Klik **+** di kanan atas → **New repository**. Beri nama, misalnya `kenalan-klub-baca`,
   pilih **Public**, lalu klik **Create repository**.
3. Klik **uploading an existing file**, lalu seret **semua isi** folder template
   (bukan folder luarnya) ke halaman itu. Klik **Commit changes**.
4. Buka **Settings** → **Pages**. Di bagian **Branch**, pilih `main` dan `/ (root)`, lalu **Save**.
5. Tunggu 1–2 menit. Alamat websitemu muncul di halaman itu, bentuknya
   `https://namaakunmu.github.io/kenalan-klub-baca/`.

Mau mengubah isi setelah online? Buka filenya di GitHub, klik ikon pensil, ubah, lalu **Commit changes**.

### 8. Judul di Google dan pratinjau link (boleh dilewati)

Buka `index.html`, cari blok bertuliskan **UBAH DI SINI**, lalu ganti nama grup di
`<title>` dan di kedua deskripsi.

Supaya muncul gambar saat link dibagikan di WhatsApp, taruh gambar (misalnya
`pratinjau.jpg`, 1200×630) di folder utama, lalu tambahkan baris ini di dalam blok yang sama,
dengan alamat website kamu:

```html
<meta property="og:image" content="https://namaakunmu.github.io/kenalan-klub-baca/pratinjau.jpg">
```

---

## Kalau ada yang salah

| Yang terjadi | Penyebab yang paling sering |
|---|---|
| Muncul tulisan **"Data anggota belum bisa dibaca"** | Ada tanda koma atau tanda kutip yang hilang di `data/anggota.js`. Cek baris yang terakhir kamu ubah. |
| Muncul **"Belum ada anggota"** | Daftar di `data/anggota.js` masih kosong, atau semua orang belum diberi `nama`. |
| Nama grup kembali jadi "Nama Grup Kamu" | Ada salah ketik di `pengaturan.js` (tanda kutip atau koma), jadi website memakai tulisan bawaan. |
| Foto tidak muncul (yang tampil huruf depan nama) | Nama file foto tidak persis sama, atau foto tidak berada di folder `foto/`. |
| Warna tidak berubah | Kode warna harus `#` diikuti 3 atau 6 huruf/angka, misalnya `"#FF9EAA"`. |
| Perubahan tidak terlihat | File belum disimpan (Ctrl+S), atau browser belum di-refresh (F5). |

## Jaga privasi

- Jangan menulis nomor HP, alamat rumah, tanggal lahir, atau nomor identitas siapa pun.
- Minta izin dulu sebelum memasang nama dan foto temanmu. Website di GitHub Pages bisa dibuka siapa saja.

## Isi folder

| File/folder | Perlu diubah? |
|---|---|
| `pengaturan.js` | **Ya**: nama grup, teks, warna |
| `data/anggota.js` | **Ya**: daftar orang |
| `foto/` | **Ya**, kalau memakai foto |
| `index.html` | Hanya blok "UBAH DI SINI" (boleh dilewati) |
| `css/`, `js/` | Tidak perlu |
| `tests/`, `docs/`, `package.json` | Untuk pengembang; tidak perlu disentuh |

Untuk pengembang: tes otomatis dijalankan dengan `npm test` (butuh Node.js 18 ke atas).

## Lisensi

MIT: bebas dipakai, diubah, dan dibagikan, termasuk untuk keperluan komersial,
asalkan file `LICENSE` tetap disertakan. Lihat [LICENSE](LICENSE).
