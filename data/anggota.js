/* =====================================================================
 *  DAFTAR ANGGOTA  —  satu baris { ... } untuk satu orang
 * =====================================================================
 *
 *  Orang-orang di bawah ini hanya CONTOH. Ganti dengan anggota grupmu.
 *
 *  ISI SETIAP ORANG
 *    nama      : nama lengkap (wajib). Orang tanpa nama tidak ditampilkan.
 *    panggilan : nama panggilan, dipakai juga untuk pencarian
 *    peran     : jabatan, kelas, atau divisi. Contoh: "Ketua", "Kelas 7A"
 *    tag       : 0-4 kata singkat tentang orang ini. Contoh: ["Musik", "Masak"]
 *    hobi      : 0-3 hobi, masing-masing { emoji: "...", teks: "..." }
 *    motto     : satu kalimat pendek, sebaiknya tidak lebih dari 80 huruf
 *    foto      : lokasi foto, contoh "foto/rina.jpg". Tanpa foto? Tulis "".
 *                Kalau kosong, kartu menampilkan huruf depan nama.
 *  Kolom yang dikosongkan ("" atau []) tidak tampil di kartu.
 *
 *  ATURAN PENULISAN (penting!)
 *  - Tulisan selalu di dalam tanda kutip "...".
 *  - Butuh tanda kutip di dalam tulisan (misalnya di motto)? Pakai kutip satu:
 *      motto: "Kata ibu: 'jangan menyerah'",
 *    Kutip dua di dalam kutip dua membuat seluruh daftar tidak terbaca.
 *  - Setiap orang dibungkus { ... } dan diakhiri koma: },
 *  - Untuk menambah orang: salin satu baris lengkap, tempel di bawahnya,
 *    lalu ganti isinya.
 *  - Untuk menghapus orang: hapus satu baris lengkapnya.
 *  - Urutan di sini = urutan kartu di website (bisa diubah di pengaturan.js).
 *  - Nama file foto harus PERSIS sama, termasuk huruf besar/kecil
 *    ("Rina.JPG" berbeda dengan "rina.jpg").
 *
 *  JAGA PRIVASI
 *  - Jangan tulis nomor HP, alamat rumah, tanggal lahir, atau nomor identitas.
 *  - Minta izin dulu sebelum memasang nama dan foto temanmu.
 */

globalThis.ANGGOTA = [
  { nama: "Rina Amalia", panggilan: "Rina", peran: "Ketua", tag: ["Musik", "Masak"], hobi: [{ emoji: "📷", teks: "Foto" }, { emoji: "🎧", teks: "Musik" }], motto: "Pelan-pelan asal sampai.", foto: "" },
  { nama: "Budi Santoso", panggilan: "Budi", peran: "Wakil Ketua", tag: ["Olahraga"], hobi: [{ emoji: "⚽", teks: "Bola" }, { emoji: "🚴", teks: "Bersepeda" }], motto: "Kalau capek, istirahat. Jangan berhenti.", foto: "" },
  { nama: "Citra Lestari", panggilan: "Citra", peran: "Sekretaris", tag: ["Menulis", "Desain"], hobi: [{ emoji: "📚", teks: "Baca" }, { emoji: "✍️", teks: "Menulis" }], motto: "Semua cerita dimulai dari satu kalimat.", foto: "" },
  { nama: "Dewi Anggraini", panggilan: "Dewi", peran: "Bendahara", tag: ["Masak"], hobi: [{ emoji: "🍳", teks: "Masak" }, { emoji: "🌱", teks: "Berkebun" }], motto: "Hemat pangkal kaya, masak pangkal kenyang.", foto: "" },
  { nama: "Eko Prasetyo", panggilan: "Eko", peran: "Anggota", tag: ["Musik", "Olahraga"], hobi: [{ emoji: "🎸", teks: "Gitar" }, { emoji: "🏸", teks: "Badminton" }], motto: "Satu lagu lagi, habis itu tidur.", foto: "" },
  { nama: "Fitri Handayani", panggilan: "Fitri", peran: "Anggota", tag: ["Desain", "Foto"], hobi: [{ emoji: "🎨", teks: "Melukis" }, { emoji: "📷", teks: "Foto" }], motto: "Warna apa pun cocok kalau berani.", foto: "" },
  { nama: "Gilang Ramadhan", panggilan: "Gilang", peran: "Anggota", tag: ["Jalan-jalan"], hobi: [{ emoji: "⛰️", teks: "Mendaki" }, { emoji: "🗺️", teks: "Jalan-jalan" }], motto: "Tersesat itu cara lain untuk menemukan.", foto: "" },
  { nama: "Hana Putri", panggilan: "Hana", peran: "Anggota", tag: ["Baca", "Menulis", "Musik"], hobi: [{ emoji: "🎹", teks: "Piano" }, { emoji: "🐱", teks: "Kucing" }], motto: "Hari ini cukup, besok coba lagi.", foto: "" },
];
