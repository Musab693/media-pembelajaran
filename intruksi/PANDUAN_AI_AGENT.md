# PANDUAN AI AGENT: Website Media Pembelajaran Jaringan Nirkabel

> **Untuk AI agent:** Baca dokumen ini sampai habis sebelum menulis kode. Jika ragu di tengah pekerjaan, **baca ulang dokumen ini**, jangan menebak dan jangan menambah hal di luar yang tertulis.

---

## 1. Ringkasan Proyek

| Item | Isi |
|---|---|
| Nama proyek | **NirKabel Quest** (boleh diganti pemilik proyek) |
| Jenis | Website media pembelajaran interaktif |
| Topik | Jaringan Nirkabel (Wireless Network) |
| Pengguna | Siswa SMK jurusan **TKJ** (Teknik Komputer dan Jaringan) |
| Dipakai oleh | Guru, untuk mengajar siswa |
| Teknologi | **Node.js, HTML, CSS** (+ JavaScript biasa di browser) |
| Database | **TIDAK ADA** |

### Latar belakang
Siswa kesulitan memahami materi jaringan nirkabel karena istilahnya rumit. Website ini dibuat agar siswa bisa belajar **kapan saja**, dengan materi bertahap, video, simulasi, dan kuis yang terasa seperti bermain game.

### Tujuan akhir
Siswa membuka website, memilih level, membaca materi singkat, menonton video, mencoba simulasi, mengerjakan kuis, lalu membuka level berikutnya.

---

## 2. Aturan Wajib (BACA DULU)

1. **Tanpa database.** Semua konten ada di satu file `data/levels.json`. Progres siswa disimpan di `localStorage` browser.
2. **Kode singkat dan sederhana.** Jika ada cara lebih pendek tanpa membuat kode rumit, pakai yang pendek. Jangan buat abstraksi, class, atau pola desain yang tidak perlu.
3. **Hanya Node.js + HTML + CSS + JS biasa.** Dilarang memakai React, Vue, Tailwind, Bootstrap, TypeScript, bundler, atau framework lain.
4. **Satu-satunya dependency npm: `express`.** Jangan tambah paket lain.
5. **Folder harus mudah dipahami orang awam.** Ikuti struktur di bagian 4 persis.
6. **Desain tidak boleh terlihat "AI generik".** Ikuti aturan desain di bagian 6. Dilarang: gradasi ungu-biru, kartu kaca (glassmorphism), emoji sebagai ikon, sudut membulat besar, bayangan lembut berlebihan, teks hero klise.
7. **Jangan kerjakan di luar konteks.** Tidak ada login, akun, admin panel, komentar, chat, pembayaran, atau fitur lain yang tidak disebut di sini.
8. **Bahasa antarmuka: Bahasa Indonesia.** Komentar kode juga Bahasa Indonesia, singkat, hanya di bagian yang perlu dijelaskan.
9. **Jangan mengarang data.** ID video YouTube tidak boleh ditebak (lihat bagian 8).
10. **Materi harus akurat secara teknis.** Jika tidak yakin dengan sebuah fakta jaringan, tulis versi yang paling umum dan aman, jangan berspekulasi.

---

## 3. Fitur yang Harus Ada

1. **Layar loading** bergaya game saat website pertama dibuka.
2. **Beranda + peta level:** minimal **8 level** dari mudah ke sulit. Level terkunci sampai level sebelumnya lulus.
3. **Halaman level** berisi urutan: Materi → Video → Simulasi → Kuis.
4. **Video YouTube** di setiap level (embed).
5. **Simulasi interaktif** di setiap level, relevan dengan materi level itu.
6. **Kuis** di setiap level (pilihan ganda), lulus jika nilai ≥ 70.
7. **Progres & skor** (bintang, XP) disimpan di `localStorage`.
8. **Responsif:** nyaman di HP, tablet, dan laptop.
9. **Bisa dibuka kapan saja:** cukup `npm start`, bisa di-deploy ke hosting Node.js biasa.

**Tidak termasuk:** database, login, upload file, leaderboard antar siswa, backend API rumit.

---

## 4. Struktur Folder (WAJIB IKUTI)

```
nirkabel-quest/
│
├── package.json          ← daftar paket & perintah "npm start"
├── server.js             ← server Node.js (maks. ±15 baris)
├── README.md             ← cara menjalankan (untuk guru/orang awam)
│
└── public/               ← SEMUA yang dilihat siswa ada di sini
    ├── index.html        ← beranda + peta level
    ├── level.html        ← halaman level (satu template untuk semua level)
    │
    ├── css/
    │   └── style.css     ← satu file CSS untuk seluruh website
    │
    ├── js/
    │   ├── app.js        ← loading, peta level, progres (localStorage)
    │   ├── level.js      ← memuat materi/video/kuis dari JSON per level
    │   └── simulasi.js   ← kumpulan fungsi simulasi (satu fungsi per level)
    │
    ├── data/
    │   └── levels.json   ← ISI SEMUA MATERI, VIDEO, KUIS (edit di sini)
    │
    └── img/              ← ikon & gambar pixel (SVG kecil)
```

**Aturan folder:**
- Tidak boleh ada folder tambahan (`components`, `utils`, `lib`, dll).
- Guru yang ingin mengubah materi/video/soal **cukup edit `levels.json`**. Tidak perlu menyentuh kode.
- Satu `level.html` dipakai semua level, dibuka dengan `level.html?id=3`.

### `server.js` (acuan, jangan dibuat lebih rumit)
```js
const express = require('express');
const app = express();
app.use(express.static('public'));
app.listen(process.env.PORT || 3000, () => console.log('Buka http://localhost:3000'));
```

### `package.json`
Berisi `"scripts": { "start": "node server.js" }` dan dependency `express`.

---

## 5. Format Data `levels.json`

Satu array berisi objek level. Contoh satu level:

```json
{
  "id": 1,
  "judul": "Apa Itu Jaringan Nirkabel?",
  "tingkat": "Mudah",
  "ringkasan": "Satu kalimat tujuan belajar level ini.",
  "materi": [
    { "sub": "Pengertian", "isi": "Paragraf pendek (maks. 3 kalimat)." },
    { "sub": "Kelebihan & Kekurangan", "isi": "..." }
  ],
  "istilah": [ { "kata": "SSID", "arti": "Nama jaringan WiFi." } ],
  "video": { "id": "ISI_ID_VIDEO_YOUTUBE", "judul": "Judul video" },
  "simulasi": "kabelVsNirkabel",
  "petunjukSimulasi": "Satu kalimat cara memakai simulasi.",
  "kuis": [
    {
      "tanya": "Pertanyaan?",
      "pilihan": ["A", "B", "C", "D"],
      "benar": 2,
      "bahas": "Penjelasan singkat kenapa jawaban itu benar."
    }
  ]
}
```

- Nilai `simulasi` = nama fungsi di `simulasi.js`.
- `benar` = nomor indeks pilihan (mulai dari 0).
- Setiap level: **5 soal kuis** (level 8 boleh 8 soal).
- Teks materi pendek, bahasa sederhana, istilah asing dijelaskan.

---

## 6. Aturan Desain

### Konsep
Tema **pixel / retro game** (terinspirasi https://pixel-player.webflow.io/): layar loading bergaya game, judul besar bergaya pixel, elemen tebal dengan tepi kotak tajam, kartu level seperti pilihan game, dan interaksi saat scroll/hover yang terasa seperti bermain.

**Yang diambil dari referensi:** layar "LOADING...", tipografi besar, ikon bergaya pixel, kartu dengan label status (di sini: status level & bintang), tombol bergaya game.
**Yang TIDAK boleh:** menyalin gambar, teks, atau aset milik pembuat referensi. Buat ikon sendiri.

### Palet warna (tulis sebagai CSS variable di `:root`)
| Nama | Hex | Fungsi |
|---|---|---|
| `--latar` | `#101820` | background utama |
| `--panel` | `#1b2a38` | kartu/panel |
| `--teks` | `#f4f1e8` | teks utama |
| `--kuning` | `#ffd23f` | aksen utama, tombol |
| `--hijau` | `#3ddc84` | benar / selesai / sinyal kuat |
| `--merah` | `#ff5a5f` | salah / terkunci / sinyal lemah |
| `--cyan` | `#4dd0e1` | info / gelombang |

Maksimal 7 warna ini. Jangan tambah gradasi.

### Tipografi
- Judul & tombol: **"Press Start 2P"** (Google Fonts), fallback `monospace`. Pakai hemat dan ukuran kecil (font ini lebar).
- Isi materi: font sans-serif yang **mudah dibaca** (mis. "DM Sans"), minimal 16px, `line-height` 1.6. **Jangan** pakai font pixel untuk paragraf panjang.

### Gaya komponen
- `border-radius: 0` (tanpa sudut membulat).
- Border tebal 3–4px, bayangan keras tanpa blur: `box-shadow: 4px 4px 0 #000`.
- Tombol saat ditekan: bergeser (`transform: translate(2px,2px)`) dan bayangan mengecil.
- Ikon: SVG pixel sederhana buatan sendiri di `img/` (antena, router, sinyal, gembok, bintang, laptop, HP). Gunakan `image-rendering: pixelated`.
- Animasi secukupnya: kedip kursor loading, sinyal berdenyut, kartu naik saat hover. Hormati `prefers-reduced-motion`.

### Responsif
- Pendekatan mobile-first, satu breakpoint utama sekitar 768px.
- Peta level: 1 kolom di HP, 2–4 kolom di layar besar (CSS Grid).
- Tombol minimal 44px tinggi (mudah ditekan di HP).
- Simulasi harus tetap bisa dipakai di layar 360px (canvas ikut lebar layar).

---

## 7. Spesifikasi Halaman

### 7.1 Layar Loading (di `index.html`)
Tampil ±1,5 detik: teks "LOADING..." dengan bar pixel yang terisi, lalu hilang. Hanya muncul sekali per sesi (`sessionStorage`).

### 7.2 Beranda `index.html`
1. Judul besar website + satu kalimat deskripsi.
2. Info pemain: total bintang & XP, progres (mis. "3/8 level").
3. **Peta level:** kartu level berurutan. Tiap kartu menampilkan nomor, judul, tingkat, ikon, status:
   - **Terkunci** (abu/merah, ikon gembok, tidak bisa diklik)
   - **Terbuka** (kuning)
   - **Selesai** (hijau, 1–3 bintang)
4. Tombol "Mulai Belajar" menuju level terbuka berikutnya.
5. Tombol kecil "Reset Progres" (dengan konfirmasi).

### 7.3 Halaman Level `level.html?id=N`
Satu halaman, empat bagian berurutan (tab atau scroll, pilih yang paling sederhana):

1. **Materi** — sub-judul + paragraf pendek + kotak "Istilah Penting".
2. **Video** — embed YouTube (`youtube-nocookie.com`), responsif rasio 16:9.
3. **Simulasi** — area interaktif + petunjuk satu kalimat + tombol "Ulangi".
4. **Kuis** — satu soal per layar, umpan balik langsung (benar/salah + pembahasan), skor akhir.

Tambahan: tombol kembali ke peta, indikator "Level N dari 8", tombol "Level Berikutnya" setelah lulus.

### 7.4 Aturan Kuis & Progres
- Lulus jika benar ≥ 70%. Bintang: ≥70% = 1, ≥85% = 2, 100% = 3.
- XP = 10 per jawaban benar.
- Gagal → boleh ulang kuis (urutan opsi boleh diacak).
- Level N+1 terbuka setelah level N lulus. Level 1 selalu terbuka.
- Simpan di `localStorage` dengan satu kunci, mis. `nirkabelQuest`, berisi `{ "1": {"bintang":3,"skor":100}, ... }`.
- Semua `localStorage` dibungkus `try/catch` agar tidak error bila diblokir.

---

## 8. Aturan Video YouTube

- Tiap level punya **satu** video pendukung, disimpan sebagai `"video": { "id": "...", "judul": "..." }`.
- **AI agent dilarang menebak atau mengarang ID video.** Isi dengan teks `ISI_ID_VIDEO_YOUTUBE` dan beri tahu pemilik proyek di README untuk menggantinya.
- Jika `id` masih berisi placeholder, tampilkan kotak pesan: "Video belum dipasang untuk level ini."
- Embed memakai `https://www.youtube-nocookie.com/embed/{id}` dengan `loading="lazy"` dan `allowfullscreen`.
- Di README, beri petunjuk cara mengambil ID video (bagian setelah `v=` pada link YouTube) serta saran memilih video berbahasa Indonesia yang singkat (5–10 menit).

---

## 9. Daftar 8 Level (Isi Minimum)

Setiap level = materi singkat + 1 video + 1 simulasi + 5 soal kuis.

### Level 1 — Pengenalan Jaringan Nirkabel (Mudah)
- **Materi:** pengertian wireless network, beda kabel vs nirkabel, contoh (WiFi, Bluetooth, seluler), kelebihan & kekurangan.
- **Simulasi `kabelVsNirkabel`:** siswa menyambungkan laptop, HP, dan printer ke router, sekali dengan kabel dan sekali nirkabel. Tampilkan perbedaan (kabel yang dibutuhkan, mobilitas, risiko gangguan).

### Level 2 — Gelombang Radio & Frekuensi (Mudah)
- **Materi:** gelombang elektromagnetik, frekuensi (Hz), panjang gelombang, amplitudo, band 2,4 GHz dan 5 GHz.
- **Simulasi `gelombang`:** canvas gelombang sinus; slider frekuensi dan amplitudo mengubah bentuk gelombang secara langsung. Tampilkan perbandingan jangkauan vs kecepatan 2,4 vs 5 GHz.

### Level 3 — Standar IEEE 802.11 (Mudah–Sedang)
- **Materi:** IEEE 802.11 a/b/g/n/ac/ax (WiFi 4/5/6), frekuensi dan kecepatan teoretis tiap standar, kompatibilitas.
- **Simulasi `standarWifi`:** siswa memilih standar, lalu terlihat band, kecepatan maksimum, dan bar jangkauan. Mode tantangan: "Pilih standar yang cocok untuk skenario X".

### Level 4 — Perangkat Jaringan Nirkabel (Sedang)
- **Materi:** Access Point, router wireless, wireless NIC/adapter, antena, controller (konsep), fungsi tiap perangkat.
- **Simulasi `rakitJaringan`:** drag & drop (atau klik-pilih agar ramah HP) perangkat ke posisi yang benar pada diagram jaringan kecil. Beri umpan balik tiap penempatan.

### Level 5 — Mode & Topologi Nirkabel (Sedang)
- **Materi:** ad-hoc (IBSS), infrastructure (BSS/ESS), mode AP, client, bridge, repeater, mesh; roaming.
- **Simulasi `modeTopologi`:** siswa memilih mode; diagram berubah dan memperlihatkan alur data. Tantangan: "Rumah dua lantai, sinyal lemah di lantai 2, mode apa yang cocok?"

### Level 6 — Antena, Sinyal & Propagasi (Sedang–Sulit)
- **Materi:** dBm, gain antena (dBi), omnidirectional vs directional, polarisasi, redaman (dinding, jarak), interferensi, channel overlap (1, 6, 11 pada 2,4 GHz), konsep dasar link budget.
- **Simulasi `kekuatanSinyal`:** slider jarak, jumlah dinding, dan jenis antena → kekuatan sinyal (dBm) dan indikator bar berwarna (hijau/kuning/merah). Rumus boleh disederhanakan, tapi arah perubahannya harus benar (jarak naik → sinyal turun).

### Level 7 — Konfigurasi WLAN (Sulit)
- **Materi:** SSID, channel & lebar channel, mode keamanan, DHCP, IP address AP, MAC filtering, hide SSID (dan batasannya), langkah dasar konfigurasi router/AP.
- **Simulasi `konfigurasiRouter`:** tampilan mirip halaman admin router sederhana (form). Siswa mengisi SSID, memilih channel, password, DHCP. Ada skenario misi ("Atur jaringan agar tidak bentrok dengan tetangga di channel 6") dan validasi otomatis.

### Level 8 — Keamanan & Troubleshooting Nirkabel (Sulit)
- **Materi:** WEP, WPA, WPA2, WPA3; WPS; ancaman umum (rogue AP, evil twin, eavesdropping, password lemah); langkah dasar troubleshooting (sinyal lemah, IP tidak didapat, tidak bisa konek).
- **Simulasi `keamananWifi`:** siswa memilih jenis enkripsi dan kekuatan password; simulasi menunjukkan estimasi seberapa mudah dibobol (bersifat edukatif, **tanpa** instruksi teknis menyerang jaringan nyata). Ditambah mini game mendiagnosis masalah koneksi.
- **Kuis akhir:** 8 soal gabungan seluruh level.

> Catatan keamanan: konten level 8 hanya konsep dan pertahanan. Dilarang menulis langkah/perintah praktis untuk meretas jaringan orang lain.

---

## 10. Aturan Penulisan Kode

- JavaScript biasa (ES6), tanpa library tambahan. Gunakan `fetch('data/levels.json')`, `document.querySelector`, dan template string.
- Satu fungsi simulasi = satu fungsi di `simulasi.js`, menerima elemen wadah: `function kabelVsNirkabel(wadah) { ... }`. `level.js` memanggilnya lewat objek: `const SIMULASI = { kabelVsNirkabel, gelombang, ... };`
- Simulasi memakai DOM biasa atau `<canvas>`; tidak boleh library grafis.
- Satu file CSS, tanpa preprocessor. Susun berurutan: variabel → dasar → layout → komponen → simulasi → responsif.
- Tidak ada kode mati, tidak ada `console.log` sisa, tidak ada komentar berlebihan.
- Aksesibilitas dasar: teks alternatif pada gambar penting, kontras warna cukup, bisa dipakai dengan keyboard (fokus terlihat).
- Perkiraan ukuran (acuan, bukan target kaku): `app.js` ±80 baris, `level.js` ±120 baris, `simulasi.js` ±350 baris, `style.css` ±350 baris.

---

## 11. Urutan Pengerjaan untuk AI Agent

Kerjakan **berurutan** dan berhenti untuk konfirmasi bila ada hal tidak jelas:

1. Buat struktur folder, `package.json`, `server.js`. Pastikan `npm start` jalan.
2. Tulis `style.css` (variabel, dasar, komponen tombol/kartu, responsif).
3. Buat `index.html` + `app.js`: loading, peta level, progres, kunci/buka level.
4. Tulis `levels.json` dengan **8 level lengkap** (materi, istilah, kuis). Video berisi placeholder.
5. Buat `level.html` + `level.js`: tampil materi, video, kuis, simpan skor.
6. Buat `simulasi.js`: kerjakan 1 simulasi per level, mulai dari yang termudah (level 1 → 8).
7. Uji di lebar layar 360px, 768px, 1280px.
8. Tulis `README.md` untuk orang awam: cara menjalankan, cara mengganti video, cara mengedit materi dan soal.
9. Periksa **Checklist Akhir**.

---

## 12. README.md yang Harus Dihasilkan

Isi singkat, bahasa awam:
1. Apa ini.
2. Cara menjalankan: instal Node.js → buka folder → `npm install` → `npm start` → buka `http://localhost:3000`.
3. Penjelasan folder satu kalimat per folder.
4. Cara mengganti video YouTube (edit `id` di `levels.json`).
5. Cara menambah/mengubah materi dan soal.
6. Catatan: progres tersimpan di browser tiap siswa dan hilang bila data browser dihapus.

---

## 13. Checklist Akhir

- [ ] `npm install` lalu `npm start` berjalan tanpa error
- [ ] Ada layar loading bergaya game
- [ ] Minimal 8 level, urutan mudah → sulit, level terkunci berurutan
- [ ] Tiap level punya materi, video (placeholder atau ID asli), simulasi berfungsi, 5 soal kuis
- [ ] Progres tersimpan dan terbaca setelah halaman dimuat ulang
- [ ] Tidak ada database, login, atau fitur di luar dokumen ini
- [ ] Tampilan nyaman di 360px, 768px, 1280px
- [ ] Palet warna sesuai, tanpa gradasi, tanpa emoji sebagai ikon, tanpa sudut membulat
- [ ] Struktur folder persis seperti bagian 4
- [ ] Hanya dependency `express`
- [ ] README dapat dipahami orang awam
- [ ] Tidak ada aset/teks yang disalin dari website referensi
- [ ] Materi akurat dan tidak berisi panduan menyerang jaringan

---

## 14. Jika Ragu

1. Baca ulang **bagian 2 (Aturan Wajib)**.
2. Pilih solusi yang **lebih sederhana dan lebih pendek**.
3. Jika masih belum jelas, **tanyakan ke pemilik proyek**. Jangan menambah fitur sendiri.
