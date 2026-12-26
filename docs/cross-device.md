# Cross-Device Testing

| ID | Perangkat | Resolusi | Hasil |
|---|---|---|---|
| D1 | Pixel (acuan) | (isi resolusi) | TC01-TC07 Pass |
| D2 | Small Phone | 720x1280 | TC01-TC07 Pass |
| D3 | Pixel Tablet | (isi resolusi) | TC01-TC07 Pass, 1 temuan UI (BUG-001) |

## Catatan D2
- TC04 awalnya gagal: script belum scroll, lalu klik saat layar masih bergerak. Diperbaiki dengan scroll dan jeda. Cek manual normal, bukan bug aplikasi.
- TC06 hanya memeriksa 2 harga yang terlihat di layar.