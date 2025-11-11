# Kalkulator Sederhana

Aplikasi kalkulator dengan HTML, CSS, dan JavaScript — desain modern dengan dark theme.

## Fitur

- Operasi dasar: tambah (+), kurang (−), kali (×), bagi (÷)
- Tombol persen (%), hapus (DEL), dan clear (C)
- Dukungan keyboard: angka, operator, Enter, Escape, Backspace
- Desain responsif dan modern
- Maksimal 100 baris per file

## Cara Menjalankan

### Opsi 1 — Python 3 (direkomendasikan):

```powershell
cd e:\html_testing
python -m http.server 8000
# lalu buka http://localhost:8000 di browser
```

### Opsi 2 — Node.js:

```powershell
cd e:\html_testing
npx http-server -p 8000
```

### Opsi 3 — Gunakan skrip PowerShell:

```powershell
cd e:\html_testing
.\Start-Server.ps1
```

### Opsi 4 — Buka file langsung (tanpa server):

```powershell
Start-Process "e:\html_testing\index.html"
```

## Keyboard Shortcuts

- `0-9` — Input angka
- `+ - * /` — Operator
- `.` — Desimal
- `Enter` atau `=` — Hitung hasil
- `Escape` — Clear
- `Backspace` — Hapus digit terakhir
- `%` — Persen

## Menghentikan Server

Jika menjalankan di foreground (opsi 1-2), tekan **Ctrl+C** di terminal.

Jika pakai `Start-Server.ps1`, hentikan proses dengan:

```powershell
$pid = (Get-NetTCPConnection -LocalPort 8000 -State Listen).OwningProcess
Stop-Process -Id $pid -Force
```

## Struktur File

```
e:\html_testing\
├── index.html          (Struktur kalkulator)
├── css/
│   └── styles.css      (Dark theme styling)
├── js/
│   └── calculator.js   (Logika perhitungan)
├── README.md
└── Start-Server.ps1
```
