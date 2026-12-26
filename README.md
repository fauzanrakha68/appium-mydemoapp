# Appium Mobile Testing - My Demo App (Android)

[![Mobile Test](https://github.com/fauzanrakha68/appium-mydemoapp/actions/workflows/mobile-test.yml/badge.svg)](https://github.com/fauzanrakha68/appium-mydemoapp/actions/workflows/mobile-test.yml)

Pengujian manual dan otomasi pada Sauce Labs My Demo App (React Native).

## Tools
Appium 3, UiAutomator2, WebdriverIO, Node.js, Android Emulator

## Cakupan
| ID | Skenario |
|---|---|
| TC01-TC03 | Login: valid, akun terkunci, kolom kosong |
| TC04-TC05 | Tambah dan hapus item keranjang |
| TC06 | Urutkan harga termurah (produk yang terlihat) |
| TC07 | Checkout sampai pesanan berhasil |

## Hasil
- TC01-TC07 lulus di 3 emulator (termasuk Small Phone dan Pixel Tablet)
- 6 skenario exploratory, tanpa bug
- 1 temuan UI di tablet landscape (BUG-001)
- Performance dasar: cold start median 754 ms, memori sekitar 123 MB, janky frames 0,45% (emulator)

## Dokumentasi
- [Test Plan](docs/test-plan.md)
- [Hasil Test](docs/hasil-test.md)
- [Exploratory Testing](docs/exploratory.md)
- [Cross-Device Testing](docs/cross-device.md)
- [Bug Report](docs/bug-report.md)
- [Performance](docs/performance.md)
- [Security](docs/security.md)

## Cara menjalankan
1. Nyalakan satu emulator dan pasang APK My Demo App
2. Jalankan `appium`
3. Di terminal lain:
```
npm install
npm test
```