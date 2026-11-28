# PRANAWA — Prototype Platform Kesehatan Pernapasan

PRANAWA adalah prototype web interaktif untuk edukasi, pemantauan simulasi terapi inhaler, informasi kualitas udara, pelaporan dugaan efek samping obat, konsultasi simulasi, serta dokumentasi Digital Usada Bali dengan landasan Tri Hita Karana.

## Menjalankan proyek
1. Pastikan Node.js 18+ dan npm tersedia.
2. Ekstrak folder proyek.
3. Jalankan `npm install`.
4. Jalankan `npm run dev`.
5. Buka alamat lokal yang ditampilkan Vite (umumnya `http://localhost:5173`).
6. Untuk build produksi: `npm run build`, lalu `npm run preview`.

## Fitur
- Beranda responsif dan navigasi antarhalaman.
- Smart Inhaler: tambah aktivitas, riwayat, grafik, jadwal pengingat, status perangkat demo.
- Kualitas udara: pilihan lokasi contoh, AQI/PM2.5/PM10 simulasi, indikator kategori, dan peringatan.
- PRANA Assistant: antarmuka chatbot terhubung ke OpenAI Responses API melalui backend Node.js; API key tidak dikirim ke browser.
- Pusat edukasi TBC, PPOK, inhaler, dan kualitas udara dengan pencarian/filter.
- Pharmacovigilance dan konsultasi farmasis dengan riwayat simulasi.
- Tri Hita Karana dan katalog edukatif Digital Usada Bali.
- Dashboard pengguna dan farmasis dengan role simulasi.
- Autentikasi demo dan penyimpanan lokal.

## Batasan prototype dan validitas
Aktivitas inhaler, kualitas udara, konsultasi, laporan, akun, dan status perangkat adalah **data simulasi lokal** di `localStorage`. Smart Inhaler, kualitas udara, konsultasi, laporan, dan akun tetap berupa data simulasi lokal. PRANA Assistant memerlukan konfigurasi API key OpenAI pada backend agar dapat menjawab menggunakan model AI sungguhan; tanpa konfigurasi tersebut, endpoint akan menampilkan status belum dikonfigurasi. Jangan gunakan data demo untuk keputusan klinis. PRANAWA tidak mendiagnosis, menentukan dosis, atau menggantikan tenaga kesehatan. Jadwal pengingat hanya diisi pengguna berdasarkan rencana terapi dari tenaga kesehatan.

Informasi Usada Bali disajikan sebagai dokumentasi budaya/edukasi. Klaim nama ilmiah, kandungan, keamanan, dan khasiat tanaman perlu diverifikasi melalui sumber botani/farmakologi dan tidak dimaksudkan sebagai terapi TBC/PPOK.

## Integrasi lanjutan
- **Backend/auth:** API terautentikasi, hashing kata sandi, otorisasi role, audit log, dan kebijakan retensi data.
- **Smart Inhaler:** integrasikan protokol perangkat melalui gateway; validasi timestamp, identitas perangkat, duplikasi event, dan sinkronisasi offline.
- **Air quality:** hubungkan API AQI tepercaya; simpan provider, waktu observasi, satuan, dan penanda data stale. Minta izin lokasi sebelum geolocation.
- **AI assistant:** gunakan backend sebagai proxy API; jangan taruh API key di frontend. Terapkan retrieval sumber tervalidasi, filter keselamatan, sitasi, dan eskalasi kondisi darurat.
- **Farmasis:** verifikasi tenaga kesehatan, kontrol akses, persetujuan pasien, dan audit aktivitas.
- **Privasi:** data kesehatan adalah data sensitif. Terapkan enkripsi, minimisasi data, persetujuan, kontrol akses, dan kepatuhan regulasi.

## Struktur
`src/App.jsx` memuat routing, halaman, dan state demo. `src/styles.css` memuat sistem desain responsif. `src/main.jsx` adalah entry point.


## Mengaktifkan PRANA Assistant dengan AI sungguhan

Integrasi memakai OpenAI Responses API. Dokumentasi: https://developers.openai.com/api/docs/guides/migrate-to-responses dan https://developers.openai.com/api/reference/resources/responses/methods/create.

### Pengembangan lokal
1. Gunakan Node.js 18 atau lebih baru.
2. Jalankan `npm install`.
3. Salin `.env.example` menjadi `.env`, lalu minta pengelola proyek/dewasa yang berwenang mengisi `OPENAI_API_KEY` secara langsung pada lingkungan server. Jangan mengirim API key melalui chat, menaruhnya di `src/`, atau mengunggah `.env` ke repositori.
4. Terminal pertama: `npm run server` (backend di port 3001).
5. Terminal kedua: `npm run dev` (frontend Vite; `/api` diteruskan ke backend).
6. Buka alamat lokal yang ditampilkan Vite.

### Menjalankan versi produksi
1. Pastikan variabel `OPENAI_API_KEY` tersedia di lingkungan hosting/server. Opsional: atur `OPENAI_MODEL` (default `gpt-5.5`) dan `PORT`.
2. Jalankan `npm install` dan `npm run build`.
3. Jalankan `npm start`; server Express menyajikan folder `dist` dan endpoint `/api/chat` dari origin yang sama.
4. Hosting harus mendukung proses Node.js yang terus berjalan. Hosting statis saja tidak dapat menjalankan backend ini.

### Privasi dan batasan
- API key hanya dibaca oleh backend dari environment variable.
- Permintaan API menggunakan `store: false`; tetap periksa kebijakan privasi dan pengaturan retensi penyedia sebelum penggunaan nyata.
- Riwayat percakapan dikirim ke backend untuk memberi konteks jawaban. Jangan masukkan nama lengkap, alamat, nomor identitas, atau informasi medis yang dapat mengidentifikasi seseorang.
- Penggunaan API dapat menimbulkan biaya sesuai akun dan pemakaian. Minta pengelola/dewasa yang berwenang mengatur akses dan batas biaya.
- AI bukan dokter, tidak melakukan diagnosis, tidak menentukan dosis, dan tidak menggantikan dokter/farmasis. Untuk kondisi darurat, cari pertolongan medis langsung.
- `OPENAI_API_KEY` belum disediakan di paket ini. Jadi integrasi kode sudah disiapkan, tetapi koneksi AI belum aktif sampai pengelola mengonfigurasi key di server.
