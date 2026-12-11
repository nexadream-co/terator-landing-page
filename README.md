# Terator Landing Page

Landing page aplikasi [Terator](https://play.google.com/store/apps/details?id=com.caraguna.terator), aplikasi template surat resmi dari Nexadream.

Situs statis: `index.html`, `style.css`, `script.js`, dan folder `assets/`. Tidak ada proses build. Tailwind CSS dan font Inter dimuat lewat CDN, jadi cukup unggah semua file ke hosting statis (atau buka `index.html` langsung di browser).

## Struktur

| Path | Isi |
|---|---|
| `index.html` | Halaman utama |
| `style.css` | Gaya halaman, termasuk mockup ponsel (bingkai, kamera, tombol volume dan daya) |
| `script.js` | Garis di navigasi saat di-scroll, animasi muncul, dan tombol geser galeri |
| `assets/screens/` | Screenshot aplikasi (WebP), diambil dari `store/source/screens/` di repo aplikasi |
| `assets/photos/` | Foto dari [Unsplash](https://unsplash.com) (Unsplash License) |
| `assets/logo/` | Ikon aplikasi, logo Terator transparan (`terator-mark.png`), dan logo Nexadream (dari nexadream.id) |
| `favicon.png` | Favicon dari logo Terator tanpa latar |
| `assets/og-image.png` | Gambar pratinjau saat link dibagikan (grafik fitur Play Store) |
| `logo/` | Logo lama, disimpan untuk tautan lama |

## Memperbarui screenshot

Ganti file di `assets/screens/` dengan nama yang sama. Ukuran sumber 1170 × 2532 (390 × 844 pt), lalu diperkecil ke lebar 780 px dalam format WebP.
