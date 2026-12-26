# Bug Report - My Demo App (Android)

## BUG-001: Tampilan tidak memenuhi layar tablet pada posisi landscape

- Severity: Low (UI)
- Priority: Low
- Perangkat: Pixel Tablet (emulator)

### Langkah reproduksi
1. Buka My Demo App di Pixel Tablet
2. Putar perangkat ke posisi landscape
3. Amati halaman Products

### Hasil diharapkan
Tampilan menyesuaikan lebar layar.

### Hasil aktual
Aplikasi tampil selebar portrait di tengah, dengan bidang hitam di kiri dan kanan.

### Catatan
Fungsi tetap berjalan (TC01-TC07 Pass). Perlu konfirmasi apakah aplikasi memang hanya mendukung portrait.

### Bukti
![BUG-001](../screenshots/bugs/BUG-001.png)