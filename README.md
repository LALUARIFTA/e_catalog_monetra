# Monetra E-Catalog

Katalog elektronik untuk pengelolaan aset perangkat — laptop, gadget, dan audio. Dashboard bento dengan pencarian, filter kategori, bandingkan produk, dan spesifikasi. Frontend statis, siap di-publish lewat GitHub Pages.

## Preview

![Preview Monetra E-Catalog](docs/preview.png)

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

Tanpa build, tanpa dependensi.

1. Clone repo.
2. Buka `frontend/index.html` di browser, atau serve statis:

   ```sh
   python -m http.server 8000 --directory frontend
   ```

   Lalu buka `http://localhost:8000`.

## Publish ke GitHub Pages

1. Push ke `main` di `https://github.com/LALUARIFTA/e_catalog_monetra.git`.
2. Di repo, buka **Settings → Pages → Build and deployment**.
3. Pilih **Source: GitHub Actions**.

Workflow `.github/workflows/deploy.yml` otomatis men-deploy isi `frontend/` ke
`https://laluarifta.github.io/e_catalog_monetra/`.

## Catatan

- Menggunakan Tailwind CDN, Font Awesome, Google Fonts, dan gambar profil dari Unsplash — butuh koneksi internet saat dibuka.
- Data produk bersifat demo/statis di dalam JavaScript.

Data tambahan dan keranjang hanya tersimpan selama halaman terbuka; refresh mengembalikan data demo. Analitik, PDF/ZIP, dan beberapa tombol utilitas adalah demonstrasi, bukan integrasi backend. WhatsApp membuka pemilih penerima; sesuaikan nomor bisnis sebelum penggunaan nyata.

## Kustomisasi dan pemeriksaan

- Ubah produk pada `catalogData` di `frontend/assets/js/app.js`.
- Ubah warna/font pada `frontend/assets/js/tailwind.config.js` dan CSS khusus pada `frontend/assets/css/styles.css`.
- Jalankan isi `frontend/checks/regression.js` di console browser setelah halaman dimuat untuk memeriksa navigasi, dialog, dan escaping input.
- Tailwind CDN cocok untuk preview template. Untuk produksi, kompilasi Tailwind menjadi CSS statis agar tidak bergantung pada compiler CDN.

## Push pertama

Jalankan dari folder proyek ini, bukan folder induknya:

```sh
git add .gitignore README.md frontend docs .github
git commit -m "Prepare Monetra static website template"
git push -u origin main
```

Jika repo tujuan sudah berisi commit, sinkronkan riwayatnya terlebih dahulu; jangan gunakan force push.
