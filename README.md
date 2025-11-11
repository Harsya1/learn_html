# DemoSite — Situs Sederhana

Ini proyek demo kecil: satu halaman HTML dan satu file CSS.

Cara melihat (opsi localhost):

- Opsi 1 — Jalankan server dengan Python 3 (direkomendasikan):

```powershell
cd e:\html_testing
python -m http.server 8000
# lalu buka http://localhost:8000 di browser
```

- Opsi 2 — Jika menggunakan Node.js:

```powershell
cd e:\html_testing
npx http-server -p 8000
# atau instal http-server secara global: npm i -g http-server
```

- Opsi 3 — Gunakan skrip PowerShell siap-pakai `Start-Server.ps1`:

```powershell
cd e:\html_testing
.\Start-Server.ps1
```

Skrip tersebut akan mencoba menjalankan `python -m http.server` (atau `py -3`), lalu membuka `http://localhost:8000` di browser default.

Jika Anda hanya ingin membuka file tanpa server, bisa klik ganda `e:\html_testing\index.html` atau di PowerShell:

```powershell
Start-Process "e:\html_testing\index.html"
```

Catatan:
- Semua file dirancang agar tetap singkat (<=100 baris per file).
- Silakan ubah `css/styles.css` untuk kustomisasi.
