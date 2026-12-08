CRYSTAL BUILDER — VERSI REVISI
Kelompok 4 | Fisika Zat Padat

CARA MENJALANKAN
1. Ekstrak seluruh isi ZIP ke satu folder.
2. Jangan memindahkan index.html terpisah dari style.css, script.js, atau folder assets.
3. Buka index.html menggunakan Google Chrome atau browser modern.

STRUKTUR FOLDER
- index.html : struktur halaman dan menu.
- style.css  : desain dan tata letak.
- script.js  : navigasi, Crystal Builder, model kristal, Explorer, kuis.
- assets/material-specimens.png : lembar ilustrasi visual sampel material untuk Crystal Explorer.

PERUBAHAN PADA VERSI INI
1. Compare Structures memakai proyeksi 3D Canvas internal; tidak membutuhkan Three.js, OrbitControls, CDN, atau folder lib.
2. Orientasi dan skala awal SC, BCC, FCC diseragamkan agar lebih rapi untuk dibandingkan.
3. Crystal Explorer memakai alur material terlebih dahulu: pilih sampel -> tekan Zoom to Atomic Structure -> model struktur kristal.
4. Material: Fe (α-Fe/BCC), Al (FCC), Cu (FCC), W (BCC), Si (diamond cubic), Ge (diamond cubic).
5. Model atom dapat diputar dengan drag, diperbesar dengan scroll, dan di-reset dengan tombol.
6. Crystal Builder menyediakan pilihan basis molekul H2O, CO2, NH3, CH4, O2, N2, HCl, SO2, CH3OH, dan C2H4.
7. Daftar anggota kelompok dipulihkan sesuai data dari website awal.

CATATAN ILMIAH DAN VISUAL
- Gambar sampel material pada katalog adalah ilustrasi visual fotorealistis hasil generasi AI untuk media pembelajaran, bukan foto dokumentasi atau foto sampel laboratorium asli.
- Animasi menuju struktur atom bersifat konseptual, bukan pembesaran literal foto sampai atom terlihat.
- Model kristal adalah model ideal satu kristal. Material nyata dapat berupa polikristal dan kondisi fasenya dapat bergantung pada suhu/tekanan.
- Molekul pada Crystal Builder digambarkan sebagai skema 2D pada basis kisi. Visualisasi tersebut bukan simulasi geometri molekul 3D, ikatan kuantum, atau energi ikatan.
- Untuk Si dan Ge, model diamond cubic digambarkan menggunakan basis dua atom pada kisi FCC (8 posisi atom pada sel konvensional).

PUBLISHING
Website ini tidak memerlukan server atau backend untuk fitur yang tersedia. Untuk GitHub Pages, unggah seluruh isi folder ke repository dan aktifkan Pages dari branch/folder yang memuat index.html. Pertahankan folder assets.

Jika browser membuka file lokal tetapi fitur tertentu tidak tampil, coba jalankan melalui ekstensi Live Server di VS Code atau GitHub Pages.


PEMBARUAN PERBAIKAN BUILDER
- Tombol Reset sekarang mengembalikan parameter kisi, basis, unsur, molekul, dan tampilan ke kondisi awal (Lattice saja), sehingga proses dapat dimulai ulang.
- Saat memilih molekul sebagai basis, kontrol jenis basis atom, pilihan unsur atom, atom kedua, dan tambah atom disembunyikan.
- Mode molekul memiliki pengaturan posisi pusat molekul tersendiri.
- Saat kembali ke mode atom (Molekul: Tidak ada), kontrol satu/dua atom dan pilihan unsur muncul kembali.
- Mengganti mode basis ke molekul akan menghapus atom tambahan agar komposisi molekul tidak tercampur dengan basis atom individual.
