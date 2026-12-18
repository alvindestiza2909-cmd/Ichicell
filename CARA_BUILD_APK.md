# Cara Build APK KasirDagang di GitHub (Gratis)

Paket ini berisi kode **KasirDagang v12** (mode offline lengkap dengan CSS, font, ikon, dan cetak struk Bluetooth/RawBT) beserta konfigurasi Capacitor dan GitHub Actions.

## Langkah Build

1. Ekstrak file ZIP ini.
2. Buat repository baru di GitHub (boleh **Private** atau **Public**).
3. Upload seluruh isi folder ini ke repository tersebut (pastikan folder `.github/workflows/build-apk.yml` dan `scripts/configure-manifest.py` ikut ter-upload).
4. Buka tab **Actions** di repository GitHub kamu.
5. Tunggu workflow **Build KasirDagang APK** selesai (biasanya 3 sampai 5 menit). Jika belum jalan otomatis, klik **Build KasirDagang APK** lalu tekan **Run workflow**.
6. Setelah centang hijau, buka hasil run tersebut lalu unduh **KasirDagang-APK** di bagian **Artifacts**.
7. Ekstrak hasil unduhan untuk mendapatkan file `KasirDagang-v12-debug.apk`, lalu pasang di HP Android.

## Catatan Printer Bluetooth

- Karena WebView Android kadang membatasi Web Bluetooth (`navigator.bluetooth`), aplikasi **RawBT** sudah ditambahkan ke `<queries>` di manifest agar tombol **RawBT** di modal struk bisa langsung mengirim cetak ke printer thermal Bluetooth klasik (58mm/80mm).
- Jika ingin menggunakan **Cetak BT** langsung tanpa aplikasi tambahan, jalankan juga versi PWA-nya lewat Chrome Android.
