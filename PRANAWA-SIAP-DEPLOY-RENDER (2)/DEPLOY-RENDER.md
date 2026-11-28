# Deploy PRANAWA + PRANA Assistant AI ke Render

Paket ini menjalankan frontend React dan backend Node.js dalam satu layanan. Jangan deploy sebagai static site karena endpoint `/api/chat` memerlukan server.

## Sebelum mulai
- Siapkan akun GitHub dan Render. Jika belum memenuhi syarat usia atau memerlukan pengaturan pembayaran, minta bantuan orang tua/wali atau pengelola proyek.
- Pengelola proyek perlu membuat API key OpenAI dan mengatur metode pembayaran/batas penggunaan pada akun API. Jangan membagikan API key kepada siapa pun melalui chat atau commit ke GitHub.

## Langkah deployment
1. Ekstrak ZIP ini.
2. Buat repository GitHub baru yang **Private**.
3. Unggah semua isi folder proyek ini ke root repository (pastikan `package.json`, `server.js`, `render.yaml`, dan `src/` berada di root).
4. Buka https://dashboard.render.com/ dan pilih **New + → Blueprint**.
5. Hubungkan repository GitHub tadi. Render akan membaca `render.yaml` dan membuat web service.
6. Pada pengaturan Environment service, isi `OPENAI_API_KEY` dengan API key yang dibuat oleh pengelola. Masukkan langsung di dashboard Render, bukan di file proyek.
7. Tunggu build dan deploy selesai. Buka URL `https://<nama-layanan>.onrender.com` yang diberikan Render.
8. Uji `https://<nama-layanan>.onrender.com/api/health`. Nilai `aiConfigured` harus `true`. Lalu uji menu PRANA Assistant.

## Catatan
- Paket menggunakan Node.js 20 dan Express untuk menyajikan frontend hasil build serta endpoint AI dari origin yang sama.
- Endpoint chat dibatasi 10 permintaan per alamat IP per menit sebagai perlindungan dasar. Ini bukan pengganti autentikasi atau proteksi biaya tingkat produksi.
- Render free dapat mengalami cold start/tidur saat tidak digunakan dan batasan pemakaian dapat berubah. Cek harga dan ketentuan terbaru sebelum publikasi.
- Penggunaan OpenAI API dapat menimbulkan biaya terpisah dari hosting. Atur batas penggunaan/alert pada akun API.
- Jangan mengumpulkan atau mengirim identitas dan informasi medis yang dapat mengidentifikasi pengguna. Chatbot ini untuk edukasi, bukan diagnosis, resep, atau layanan darurat.
- Data fitur selain AI (akun, inhaler, kualitas udara, laporan, konsultasi) masih bersifat simulasi lokal di browser dan bukan database bersama.
