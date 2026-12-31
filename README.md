# Monetra E-Catalog

Dibuat oleh [Lalu Arif Trasna Ashari](https://github.com/LALUARIFTA) · [Portofolio](https://porto.laluarif.site/)

Katalog elektronik untuk pengelolaan aset perangkat — laptop, gadget, dan audio. Dashboard bento dengan pencarian, filter kategori, bandingkan produk, dan spesifikasi. Frontend statis, siap di-publish lewat GitHub Pages.

## Preview

**[Coba demo Monetra](https://laluarifta.github.io/e_catalog_monetra/)** — buka Katalog Produk untuk mencari dan membandingkan perangkat.

[![Preview Monetra E-Catalog](docs/preview.png)](https://laluarifta.github.io/e_catalog_monetra/)

## Struktur

```
.
├── frontend/
│   ├── index.html
│   └── assets/
│       ├── css/styles.css
│       └── js/
│           ├── app.js
│           └── tailwind.config.js
├── docs/preview.png
├── frontend/checks/regression.js
└── .github/workflows/deploy.yml
```

## Menjalankan Lokal

Tidak perlu build atau instalasi npm. Untuk menjalankan demo dengan Python 3:

```sh
git clone https://github.com/LALUARIFTA/e_catalog_monetra.git
cd e_catalog_monetra
python -m http.server 8000 --bind 127.0.0.1 --directory frontend
```

Buka <http://127.0.0.1:8000/> dan pilih **Katalog Produk**. Cari `iPhone` untuk memeriksa hasil pencarian. Jika halaman hanya menampilkan daftar folder, pastikan server menyajikan `frontend/`, bukan direktori utama repo.

## Publish ke GitHub Pages

1. Buka **Settings → Pages → Build and deployment** di repositori kamu.
2. Pilih **Source: GitHub Actions**.
3. Push ke `main` atau jalankan **Deploy static site to GitHub Pages** dari tab **Actions**.

Workflow memublikasikan isi `frontend/`. Buka tautan di deployment `github-pages` untuk melihat hasilnya.

## Catatan

- Menggunakan Tailwind CDN, Font Awesome, Google Fonts, dan gambar profil dari Unsplash — butuh koneksi internet saat dibuka.
- Data produk bersifat demo/statis di dalam JavaScript.

Data tambahan dan keranjang hanya tersimpan selama halaman terbuka; refresh mengembalikan data demo. Analitik, PDF/ZIP, dan beberapa tombol utilitas adalah demonstrasi, bukan integrasi backend. WhatsApp membuka pemilih penerima; sesuaikan nomor bisnis sebelum penggunaan nyata.

## Kustomisasi dan pemeriksaan

- Ubah produk pada `catalogData` di `frontend/assets/js/app.js`.
- Ubah warna/font pada `frontend/assets/js/tailwind.config.js` dan CSS khusus pada `frontend/assets/css/styles.css`.
- Jalankan isi `frontend/checks/regression.js` di console browser setelah halaman dimuat untuk memeriksa navigasi, dialog, dan escaping input.
- Tailwind CDN cocok untuk preview template. Untuk produksi, kompilasi Tailwind menjadi CSS statis agar tidak bergantung pada compiler CDN.

## Menerbitkan perubahan sendiri

Jika menggunakan **Fork**, klon fork tersebut sebagai pengganti URL repo asli di atas. Periksa `git remote -v` sebelum push dan pastikan `origin` menunjuk ke repo milikmu. Aktifkan workflow di tab **Actions** bila diminta. Perubahan pada katalog ada di `frontend/`; gambar `docs/preview.png` hanya digunakan oleh README.
