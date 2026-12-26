# Test Plan - My Demo App (Android)

## Tujuan
Memastikan alur utama belanja (login, keranjang, urutkan produk, checkout) berjalan sesuai harapan.

## Ruang lingkup
Diuji: login, keranjang, urutkan harga, checkout, cross-device, performa dasar, pemeriksaan log.
Tidak diuji: penetration testing, load testing, iOS, perangkat fisik.

## Lingkungan
- Windows, Android Emulator (Pixel)
- Appium 3.9.1, UiAutomator2 8.7.3, WebdriverIO

## Pendekatan
Skenario login dicoba manual dulu, lalu diotomasi. Data uji memakai akun demo dan data palsu.

## Kriteria lulus
Semua test case Pass dan tidak ada bug yang menghambat alur checkout.