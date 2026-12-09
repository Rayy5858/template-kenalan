/* =====================================================================
 *  PENGATURAN WEBSITE  —  ubah teks di file ini supaya cocok dengan grupmu
 * =====================================================================
 *
 *  CARA MENGUBAH
 *  - Ganti HANYA tulisan di dalam tanda kutip "...".
 *      Contoh:  namaGrup: "Nama Grup Kamu",
 *      menjadi: namaGrup: "Klub Baca Senja",
 *  - Jangan hapus tanda kutip, titik dua (:), atau koma (,) di akhir baris.
 *  - Mau memakai tanda kutip di dalam kalimat? Pakai kutip satu ('...') saja.
 *  - Kalau sebuah baris dikosongkan ("") atau terhapus, website memakai
 *    tulisan bawaan, jadi halaman tetap aman.
 *  - Setelah menyimpan file, buka ulang index.html (atau tekan F5).
 */

globalThis.PENGATURAN = {

  // Nama grupmu. Tampil besar di bagian paling atas dan di bagian paling bawah.
  namaGrup: "Nama Grup Kamu",

  // Tulisan kecil di atas nama grup.
  kalimatKecil: "Halo, kenalan yuk!",

  // Kalimat di bawah nama grup.
  subjudul: "Kenalan dengan anggota kami",

  // Judul dan isi bagian "tentang grup". Ceritakan grupmu dalam 1-3 kalimat.
  judulTentang: "Tentang Kami",
  teksTentang: "Kami sekelompok orang yang suka belajar dan berkegiatan bersama. Di halaman ini kamu bisa berkenalan dengan setiap anggota kami.",

  // Sebutan untuk orang-orang di grupmu, huruf kecil.
  // Contoh: "anggota", "peserta", "siswa", "pengurus", "tim", "keluarga".
  sebutanAnggota: "anggota",

  // Judul di atas daftar kartu.
  judulDaftar: "Anggota Kami",

  // Pesan yang muncul kalau nama yang dicari tidak ada.
  pesanTidakKetemu: "Nama itu belum ada di sini. Coba cek lagi ejaannya, ya!",

  // Kalimat di bagian paling bawah.
  teksPenutup: "Sampai jumpa!",

  // Urutan kartu:
  //   false = sesuai urutan di file data/anggota.js (misalnya Ketua paling atas)
  //   true  = otomatis urut nama dari A sampai Z
  // Tulis true atau false TANPA tanda kutip.
  urutkanNama: false,

  // Nama daftar tag dan daftar hobi di kartu. Tidak terlihat di layar, tapi
  // dibacakan oleh aplikasi pembaca layar untuk pengunjung tunanetra,
  // jadi isi dengan kata yang jelas. Contoh: tag: "Keahlian", hobi: "Kegemaran".
  label: {
    tag: "Tag",
    hobi: "Hobi",
  },

  // Warna website, ditulis dengan kode warna: tanda # lalu 6 huruf/angka.
  // Cari "color picker" di Google untuk mendapatkan kodenya.
  // Warna terang atau pastel paling cocok. Warna tulisan menyesuaikan sendiri.
  //   utama = warna kotak nama grup, tombol, dan hiasan
  //   aksen = warna kedua untuk hiasan dan lencana
  //   latar = warna latar belakang halaman
  // Contoh lain: utama "#FF9EAA", aksen "#8FD3B6", latar "#FFF8F0"
  warna: {
    utama: "#FFC94A",
    aksen: "#7BA7FF",
    latar: "#FFF6E5",
  },

};
