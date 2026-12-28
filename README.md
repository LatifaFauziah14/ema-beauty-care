# EMA Beauty Care

Website toko kecantikan satu halaman (single-page) untuk menampilkan katalog produk, promo, profil usaha, dan kasir penjualan sederhana. Dibangun dengan HTML, CSS, dan JavaScript murni tanpa framework atau proses build.

## Fitur

- **Navigasi dengan dropdown**: menu *Produk* dapat dibuka dengan klik atau hover, berisi tautan ke kategori (Semua produk, Skincare, Makeup, Body care) dan Promo spesial. Menu menutup otomatis saat klik di luar atau menekan `Escape`.
- **Menu mobile**: tombol hamburger membuka navigasi vertikal; dropdown tetap berfungsi di layar kecil.
- **Katalog interaktif**: pencarian produk berdasarkan nama atau brand, filter kategori, dan tombol tambah ke keranjang langsung dari kartu produk.
- **Promo**: daftar produk diskon dengan badge persentase dan harga coret.
- **Kasir (POS)**: pilih produk, atur jumlah atau hapus item, lihat total bayar, cetak struk, lalu checkout. Checkout hanya aktif setelah struk dicetak.
- **Cetak struk**: tampilan khusus `@media print` yang hanya menampilkan struk.
- **Aset lokal**: seluruh gambar tersimpan di `assets/img/`, sehingga situs tetap tampil tanpa koneksi internet (font Google akan memakai fallback sistem saat offline).
- **Responsif dan aksesibel**: tata letak menyesuaikan desktop, tablet, dan ponsel, dilengkapi skip link, label formulir, `aria-expanded`, serta dukungan `prefers-reduced-motion`.

## Struktur proyek

```text
ema-beauty-care/
├── index.html       # Struktur halaman: header, hero, tentang, katalog, promo, kasir, footer
├── styles.css       # Sistem gaya, komponen, responsivitas, dan aturan cetak
├── script.js        # Data produk, dropdown, filter, keranjang, struk, dan checkout
├── run.bat          # Menjalankan server lokal lalu membuka browser
├── assets/
│   └── img/         # Gambar hero, kolase, dan produk (format JPG)
└── README.md
```

## Cara menjalankan

### Windows (paling mudah)

Klik dua kali `run.bat`. Skrip menyalakan server lokal di `http://localhost:8000` dan membuka browser otomatis. Tutup jendela server untuk menghentikannya.

Jika Python tidak terpasang, `run.bat` membuka `index.html` langsung di browser.

### Manual dengan Python

```bash
py -3 -m http.server 8000
```

Lalu buka `http://localhost:8000`.

### Langsung tanpa server

Buka `index.html` dengan browser. Semua fitur tetap berjalan karena tidak ada permintaan API atau modul eksternal.

## Teknologi

- HTML5 semantik
- CSS3 (CSS Grid, Flexbox, custom properties, `@media print`)
- JavaScript ES6 (vanilla, tanpa dependensi)
- Google Fonts: Inter dan Playfair Display (opsional saat offline)

## Catatan

- Data produk, harga, dan diskon disimpan dalam array `PRODUCTS` di `script.js` dan dipakai bersama oleh katalog, promo, dan kasir.
- Kontak seperti nomor WhatsApp (`08xxxxxxxxxx`) dan alamat merupakan data contoh yang dapat diganti sesuai kebutuhan.
- Gambar produk bersumber dari [Unsplash](https://unsplash.com) dan telah disimpan secara lokal di `assets/img/`.
