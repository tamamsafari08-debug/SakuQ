# SakuQ — Aplikasi Catatan Keuangan Offline (Web, HP & Tablet APK)

Dibangun dari desain **SakuQ Financial App UI (SakuSage)** di Stitch menggunakan **React + Vite + Tailwind CSS + Dexie.js (IndexedDB)** dan dibungkus untuk Android menggunakan **Capacitor**.

## Fitur Utama
- **100% Offline**: Semua transaksi, saldo kantong (Tunai & Non-Tunai), dan foto bukti transaksi tersimpan lokal di **IndexedDB (Dexie.js)**.
- **Responsif untuk HP & Tablet**:
  - **HP**: Header ringkas + Bottom Navigation 4 menu (`Dashboard`, `Catat`, `Riwayat`, `Laporan`).
  - **Tablet / Desktop**: Sidebar navigasi di kiri + grid 2 kolom agar lega dan nyaman dibaca.
- **Mode Terang & Mode Gelap** (mengikuti palet SakuSage Light & Dark).
- **Backup & Restore Offline**: Ekspor/impor data transaksi ke file `.json`, serta ekspor ke `.csv` (Excel).

## Menjalankan di Lokal (Preview Browser)
```bash
npm install
npm run dev
```

## Cara Build APK Android Otomatis via GitHub
1. Buat repository baru di GitHub, lalu push seluruh folder proyek ini ke branch `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial SakuQ offline app"
   git branch -M main
   git remote add origin https://github.com/USERNAME/NAMA-REPO.git
   git push -u origin main
   ```
2. Buka tab **Actions** di repository GitHub Anda, pilih workflow **Build SakuQ Android APK**.
3. Setelah selesai (centang hijau), unduh artifact **`SakuQ-debug-apk`** (`app-debug.apk`) dan instal di HP atau Tablet Android Anda.

## Build APK Lokal (Jika Memiliki Android Studio)
```bash
npm run build
npx cap add android
npx cap sync android
npx cap open android
```
