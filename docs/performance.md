# Performance Testing Dasar - My Demo App (Android)

Perangkat: emulator D1. Diukur dengan adb.

| Metrik | Hasil |
|---|---|
| Cold start (5 kali) | 1174, 1038, 754, 702, 696 ms |
| Cold start rata-rata / median | 873 ms / 754 ms |
| Memori (TOTAL PSS), halaman Products | 126323 KB (sekitar 123 MB) |
| Janky frames saat scroll (20 swipe) | 2 dari 445 frame (0,45%) |

## Catatan
- Cold start jauh di bawah ambang 5 detik.
- TotalTime mengukur sampai frame pertama tampil, belum tentu seluruh konten sudah termuat.
- Angka dari emulator, tidak mewakili performa HP asli. Dipakai sebagai baseline.