KASIR PESANAN - PAKET PWA

Isi:
- index.html: aplikasi kasir
- manifest.webmanifest: identitas aplikasi PWA
- sw.js: service worker untuk cache/offline
- icon-192.png, icon-512.png, icon-maskable-512.png: ikon aplikasi

CARA MENJALANKAN:
1. Upload semua file ini ke SATU folder di hosting yang mendukung HTTPS.
2. Buka alamat HTTPS aplikasi melalui Chrome Android.
3. Tunggu sampai aplikasi selesai dimuat dan service worker terpasang.
4. Pilih menu Chrome (tiga titik) > Install app / Tambahkan ke layar utama.
5. Jalankan aplikasi dari ikon di layar utama.

PENTING:
- Jangan buka index.html langsung melalui file://. PWA memerlukan HTTPS atau localhost.
- Semua file harus berada dalam folder yang sama sesuai struktur paket.
- Data transaksi tetap disimpan di LocalStorage browser/perangkat. PWA tidak otomatis menyinkronkan data antarperangkat.
- Setelah update file aplikasi, naikkan CACHE_NAME di sw.js (mis. kasir-pesanan-v2) agar cache lama terganti.
