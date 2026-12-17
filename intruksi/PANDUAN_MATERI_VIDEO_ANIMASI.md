# PANDUAN AI AGENT (LANJUTAN): Pasang Materi, Video, dan Animasi Simulasi

> **Untuk AI agent:** Dokumen ini adalah **lanjutan** dari `PANDUAN_AI_AGENT.md`. Aturan wajib, struktur folder, gaya desain, dan format `levels.json` di dokumen itu **tetap berlaku**. Baca keduanya sebelum bekerja. Jika ragu, baca ulang, jangan menebak, dan jangan menambah fitur di luar yang tertulis.
>
> Jika project belum dibuat, kerjakan dulu sesuai `PANDUAN_AI_AGENT.md`, lalu jalankan perintah di dokumen ini.

---

## 1. Tujuan Dokumen Ini

Tiga pekerjaan khusus:

1. **PERINTAH A:** Memasang 8 video YouTube ke level 1–8.
2. **PERINTAH B:** Melengkapi materi tiap level (sesuai topik video) di `levels.json`.
3. **PERINTAH C:** Menambahkan **animasi** pada setiap simulasi agar konsep lebih jelas.

Batasan tetap: tanpa database, tanpa library tambahan, kode singkat, hanya `express` sebagai dependency, tidak ada fitur di luar konteks.

---

## 2. Data Video Level 1–8 (SUMBER KEBENARAN)

Link di bawah diberikan langsung oleh pemilik proyek. **Gunakan ID persis seperti tabel.** Bagian `?si=...` pada link adalah parameter pelacakan dan **harus dibuang**.

| Level | Link dari pemilik | `video.id` yang dipakai |
|:-:|---|---|
| 1 | https://youtu.be/6fvAxf-lIIE | `6fvAxf-lIIE` |
| 2 | https://youtu.be/x1x71WPgy8I | `x1x71WPgy8I` |
| 3 | https://youtu.be/x7IQ2KZgh9A | `x7IQ2KZgh9A` |
| 4 | https://youtu.be/IhAmT_a73BY | `IhAmT_a73BY` |
| 5 | https://youtu.be/U7W2Qw8NLf8 | `U7W2Qw8NLf8` |
| 6 | https://youtu.be/SJuBfUe3JuE | `SJuBfUe3JuE` |
| 7 | https://youtu.be/7qZBshzuV8I | `7qZBshzuV8I` |
| 8 | https://youtu.be/DMWHYquDBzE | `DMWHYquDBzE` |

---

## 3. PERINTAH A: Pasang Video

**Langkah:**

1. Buka `public/data/levels.json`.
2. Untuk setiap level 1–8, ganti `"video": { "id": "ISI_ID_VIDEO_YOUTUBE", ... }` dengan ID dari tabel bagian 2.
3. Isi `judul` video dengan format `"Video Pendukung Level N"` **kecuali** judul asli video bisa dipastikan (lihat catatan di bawah).
4. Pastikan `level.js` membuat embed seperti ini (satu baris, tanpa library):
   ```js
   `<iframe src="https://www.youtube-nocookie.com/embed/${v.id}" title="${v.judul}" loading="lazy" allowfullscreen></iframe>`
   ```
5. CSS iframe responsif rasio 16:9 (`aspect-ratio: 16/9; width: 100%; border: 4px solid; border-radius: 0;`).
6. Pesan "Video belum dipasang" hanya tampil jika `id` kosong atau masih placeholder.

**Contoh hasil (level 1):**
```json
"video": { "id": "6fvAxf-lIIE", "judul": "Video Pendukung Level 1" }
```

**Catatan penting:**
- Jangan mengarang judul atau isi video. Jika Anda **tidak bisa** membuka/menonton video, cukup pakai judul generik di atas.
- Jika Anda **bisa** membaca judul/deskripsi video dan ternyata topiknya **jauh berbeda** dari topik level di bagian 4, **jangan mengubah urutan sendiri**. Tulis temuan itu di laporan akhir (bagian 8) agar pemilik proyek memutuskan.
- Jika video tidak bisa diputar (dilarang disematkan), tampilkan tautan cadangan "Tonton di YouTube" menuju `https://youtu.be/{id}`.

---

## 4. PERINTAH B: Lengkapi Materi Tiap Level

**Aturan menulis materi (berlaku untuk semua level):**
- Tiap level: **3–4 sub-bagian** materi, tiap sub-bagian **maks. 3 kalimat**, bahasa sederhana untuk siswa TKJ.
- **4–6 istilah penting** (`istilah`) dengan arti satu kalimat.
- **5 soal kuis** (level 8: 8 soal gabungan), 4 pilihan, ada `bahas`. Variasikan posisi jawaban benar.
- Materi harus **akurat**. Jika tidak yakin pada sebuah fakta, pakai versi paling umum, jangan berspekulasi.
- Materi dan video saling melengkapi: materi = ringkasan inti, video = penjelasan visual. Jangan menyalin transkrip video.
- `ringkasan` = satu kalimat tujuan belajar ("Setelah level ini, kamu bisa ...").
- Format JSON wajib sama seperti `PANDUAN_AI_AGENT.md` bagian 5.

**Topik wajib per level** (urutan tidak boleh diubah):

| Level | Judul | Sub-bagian materi yang harus ada | Istilah minimal |
|:-:|---|---|---|
| 1 | Pengenalan Jaringan Nirkabel | Pengertian wireless network; kabel vs nirkabel; contoh teknologi (WiFi, Bluetooth, seluler); kelebihan & kekurangan | WLAN, Wireless, Access Point, Mobilitas |
| 2 | Gelombang Radio & Frekuensi | Gelombang elektromagnetik; frekuensi, panjang gelombang, amplitudo; pita 2,4 GHz vs 5 GHz | Hertz, Frekuensi, Amplitudo, Band, Spektrum |
| 3 | Standar IEEE 802.11 | Apa itu IEEE 802.11; a/b/g/n/ac/ax (WiFi 4/5/6) dan perbedaannya; kompatibilitas | IEEE, 802.11, Throughput, WiFi 6 |
| 4 | Perangkat Jaringan Nirkabel | Access Point; router wireless; wireless NIC/adapter; antena | AP, Router, NIC, Antena |
| 5 | Mode & Topologi Nirkabel | Ad-hoc vs infrastructure; mode AP/client/bridge/repeater; mesh dan roaming | IBSS, BSS, ESS, Repeater, Roaming |
| 6 | Antena, Sinyal & Propagasi | dBm dan kekuatan sinyal; gain antena (dBi), omni vs directional; redaman & interferensi; channel 1, 6, 11 | dBm, dBi, Redaman, Interferensi, Channel |
| 7 | Konfigurasi WLAN | SSID; channel & lebar channel; DHCP & IP AP; langkah dasar konfigurasi AP/router | SSID, DHCP, Channel, Gateway |
| 8 | Keamanan & Troubleshooting | WEP/WPA/WPA2/WPA3; ancaman umum (rogue AP, evil twin, password lemah); langkah troubleshooting | WPA3, Enkripsi, Evil Twin, WPS |

**Batasan keamanan level 8:** hanya konsep dan pertahanan. **Dilarang** menulis langkah, perintah, atau alat untuk meretas jaringan nyata.

**Langkah kerja:**
1. Kerjakan level satu per satu, urut 1 → 8.
2. Setelah selesai tiap level, buka halaman `level.html?id=N` dan cek tampilan serta kuis berjalan.
3. Pastikan JSON valid (tidak ada koma berlebih) sebelum lanjut.

---

## 5. PERINTAH C: Animasi pada Setiap Simulasi

### 5.1 Aturan Umum Animasi (WAJIB untuk semua simulasi)

1. **Tanpa library.** Pakai **CSS** (`@keyframes`, `transition`) untuk elemen DOM, dan **`requestAnimationFrame`** untuk `<canvas>`.
2. **Gaya pixel:** gerakan dibuat bertahap memakai `animation-timing-function: steps(n)` bila memungkinkan. Bentuk tetap kotak/pixel, tanpa blur dan tanpa efek bercahaya berlebihan. Pakai palet warna yang sudah ditetapkan.
3. **Animasi harus menjelaskan konsep**, bukan sekadar hiasan. Tiap animasi wajib menunjukkan sebab-akibat (mis. jarak bertambah → sinyal melemah).
4. **Kontrol:** tiap simulasi punya tombol **Putar/Jeda** dan **Ulangi**. Ukuran minimal 44px.
5. **Hemat & aman:**
   - Hentikan loop animasi saat tab tidak aktif (`document.hidden`) dan saat siswa pindah dari level.
   - Hormati `@media (prefers-reduced-motion: reduce)`: matikan animasi berulang, tampilkan keadaan statis, tombol "Putar" tetap bisa dipakai.
   - Canvas mengikuti lebar layar (cukup 360px) dan tajam di layar HP.
6. **Satu helper bersama saja** di `simulasi.js` (boleh, maks. ±20 baris), mis. fungsi pembuat loop:
   ```js
   function loop(gambar) {            // dipakai semua simulasi canvas
     let jalan = true, id;
     const tick = t => { if (jalan && !document.hidden) gambar(t); id = requestAnimationFrame(tick); };
     id = requestAnimationFrame(tick);
     return { jeda: () => jalan = false, putar: () => jalan = true, stop: () => cancelAnimationFrame(id) };
   }
   ```
   Jangan membuat sistem animasi besar, class, atau engine.
7. **Umpan balik animasi standar** (konsisten di seluruh website):
   - Benar → kilatan hijau + elemen "melompat" kecil.
   - Salah → goyang horizontal pendek + kilatan merah.
   - Terhubung → garis koneksi "tergambar" lalu paket data berjalan.
   - Durasi transisi 200–600 ms. Loop latar boleh lebih lambat.
8. **Jangan menambah** suara, partikel berat, atau efek 3D.

### 5.2 Spesifikasi Animasi per Simulasi

| Level | Fungsi (`simulasi.js`) | Animasi yang WAJIB ada | Yang harus jelas bagi siswa |
|:-:|---|---|---|
| 1 | `kabelVsNirkabel` | **Mode kabel:** garis kabel dari router ke tiap perangkat, paket data (titik pixel) berjalan sepanjang kabel. Perangkat tidak bisa dipindah jauh (kabel menegang/putus). **Mode nirkabel:** cincin gelombang memancar dari router; saat perangkat masuk cincin, muncul ikon terhubung dan paket data "melayang" ke perangkat. Perangkat bisa digeser bebas. | Kabel = stabil tapi terikat; nirkabel = bebas bergerak tapi bergantung jangkauan. |
| 2 | `gelombang` | Gelombang sinus **bergerak terus** (fase bergeser tiap frame). Slider frekuensi → gelombang merapat/merenggang langsung; slider amplitudo → tinggi gelombang berubah. Panel dua gelombang berdampingan: **2,4 GHz** (panjang, jangkauan luas) vs **5 GHz** (rapat, jangkauan pendek) dengan lingkaran jangkauan yang animasi membesar. | Frekuensi tinggi = gelombang rapat, kecepatan data tinggi, jangkauan lebih pendek. |
| 3 | `standarWifi` | Saat memilih standar, **bar kecepatan terisi bertahap** sesuai nilai relatif, bar jangkauan ikut berubah, dan **kepadatan paket data yang mengalir** meningkat untuk standar lebih cepat. Standar lama diberi animasi paket jarang/lambat, standar baru rapat/cepat. Mode tantangan: jawaban benar mendapat kilatan hijau, salah goyang. | Perbedaan generasi 802.11 terlihat dari kecepatan aliran data dan band. |
| 4 | `rakitJaringan` | Perangkat yang diletakkan **benar**: garis koneksi tergambar ke perangkat tujuan, lampu LED perangkat menyala, paket data mulai berjalan. Perangkat yang **salah**: goyang dan kembali ke posisi awal. Setelah semua benar: seluruh jaringan "menyala" berurutan (efek gelombang menyala dari router ke perangkat). | Fungsi dan posisi tiap perangkat dalam jaringan. |
| 5 | `modeTopologi` | Saat mode diganti, **diagram berubah dengan transisi** dan alur data dianimasikan: *ad-hoc* → paket langsung antar perangkat; *infrastructure* → paket lewat AP; *repeater* → gelombang diperpanjang oleh perangkat tengah (cincin kedua muncul); *roaming* → perangkat bergerak dari AP 1 ke AP 2, koneksi berpindah dengan animasi garis putus-sambung. | Perbedaan alur data tiap mode dan kapan memakainya. |
| 6 | `kekuatanSinyal` | Cincin gelombang dari AP **memudar semakin jauh** (warna hijau → kuning → merah). Perangkat bisa digeser; **bar sinyal naik-turun halus** dan angka dBm berubah real-time. Menambah dinding: gelombang **terhenti/berkurang** saat menabrak dinding. Antena directional: pancaran **menyempit** ke satu arah, omnidirectional: melingkar. Demo channel: dua jaringan di channel berdekatan membuat gelombang **bertabrakan dan berkedip merah** (interferensi); channel 1, 6, 11 tidak saling bertabrakan. | Jarak, dinding, jenis antena, dan channel memengaruhi kualitas sinyal. |
| 7 | `konfigurasiRouter` | Tombol **Simpan** memicu animasi "router restart": lampu LED berkedip berurutan + bar loading pixel. Hasil misi: **sukses** → LED hijau stabil dan gelombang jaringan muncul; **gagal** (mis. channel bentrok, password kosong) → LED merah berkedip dan kolom bermasalah goyang disertai pesan penjelasan. Visual tetangga: jaringan lain ditampilkan sebagai cincin di channel masing-masing sehingga bentrok terlihat. | Setiap pengaturan punya dampak nyata pada jaringan. |
| 8 | `keamananWifi` | **Kekuatan enkripsi:** estimasi waktu bobol ditampilkan sebagai **bar yang terisi/habis bertahap** (WEP sangat cepat, WPA3 + password panjang sangat lama). **Paket data:** pada jaringan terbuka paket tampak terbuka dan "dibaca" penyadap; pada jaringan terenkripsi paket berubah ikon **gembok** dan tidak terbaca. **Evil twin:** perangkat siswa memilih antara dua SSID mirip; salah pilih → animasi data "bocor" ke jaringan palsu. **Mini game troubleshooting:** lampu indikator berubah sesuai masalah dan solusi yang dipilih. | Kenapa enkripsi kuat dan password panjang penting, dan bagaimana ancaman bekerja secara konsep. |

> **Keamanan level 8:** animasi bersifat edukatif dan menggambarkan konsep saja. Jangan menampilkan perintah, alat, atau langkah teknis untuk menyerang jaringan nyata.

### 5.3 Letak Kode Animasi

- Kode animasi **tetap di `public/js/simulasi.js`** (logika) dan **`public/css/style.css`** (keyframes, diberi blok komentar `/* ===== ANIMASI ===== */`).
- Dilarang membuat file/folder baru untuk animasi.
- Nama keyframes pendek dan jelas: `kedip`, `goyang`, `lompat`, `gelombang`, `paket`.
- Jangan menggandakan kode: animasi yang sama (goyang, kedip, paket data) ditulis **sekali** di CSS dan dipakai ulang lewat class.

---

## 6. Urutan Pengerjaan

1. **PERINTAH A** — pasang 8 video (`levels.json`, cek `level.js`).
2. **PERINTAH B** — lengkapi materi level 1 → 8.
3. **PERINTAH C** — tambahkan animasi:
   1. Tulis dulu animasi umum di CSS (`goyang`, `kedip`, `lompat`, `paket`) dan helper `loop`.
   2. Kerjakan simulasi level 1 → 8 satu per satu sesuai tabel 5.2.
   3. Uji tiap simulasi sebelum lanjut.
4. Uji menyeluruh (bagian 7).
5. Update `README.md`: tambahkan cara mengganti video dan menambah materi (jika belum ada), dan catatan bahwa simulasi punya tombol Putar/Jeda.
6. Kirim laporan akhir (bagian 8).

---

## 7. Checklist Akhir

**Video & materi**
- [ ] 8 level memiliki video dengan ID sesuai tabel bagian 2 (tanpa `?si=`)
- [ ] Tidak ada placeholder `ISI_ID_VIDEO_YOUTUBE` yang tersisa
- [ ] Video tampil responsif dan bisa diputar; ada tautan cadangan YouTube
- [ ] Setiap level punya 3–4 sub-materi, 4–6 istilah, 5 soal kuis (level 8: 8 soal)
- [ ] Topik tiap level sesuai tabel bagian 4
- [ ] `levels.json` valid dan semua level terbuka berurutan dengan benar
- [ ] Konten level 8 tidak berisi panduan menyerang jaringan

**Animasi**
- [ ] Setiap dari 8 simulasi memiliki animasi sesuai tabel 5.2
- [ ] Tombol Putar/Jeda dan Ulangi ada di setiap simulasi
- [ ] Animasi berhenti saat tab tidak aktif / pindah level
- [ ] `prefers-reduced-motion` dihormati
- [ ] Umpan balik benar/salah konsisten (hijau + lompat / merah + goyang)
- [ ] Simulasi nyaman di layar 360px, 768px, 1280px dan tidak patah-patah
- [ ] Tidak ada library baru, tidak ada file/folder baru di luar struktur

**Umum**
- [ ] `npm start` berjalan tanpa error
- [ ] Tidak ada database, login, atau fitur di luar dokumen
- [ ] Tidak ada `console.log` atau kode mati yang tersisa

---

## 8. Format Laporan Akhir dari AI Agent

Setelah selesai, balas dengan ringkasan pendek:

1. Daftar level yang sudah terpasang video dan materinya.
2. Daftar simulasi dan animasi yang ditambahkan (satu baris per level).
3. **Temuan:** bila ada video yang topiknya tampak tidak cocok dengan level, atau tidak bisa disematkan, tuliskan di sini. Jangan memperbaikinya sendiri.
4. Hal yang sengaja tidak dikerjakan karena di luar konteks.

---

## 9. Jika Ragu

1. Baca ulang **Aturan Wajib** di `PANDUAN_AI_AGENT.md` bagian 2 dan dokumen ini.
2. Pilih solusi yang **lebih sederhana dan lebih pendek**.
3. Jika masih belum jelas, **tanyakan ke pemilik proyek**. Jangan menambah fitur sendiri.
