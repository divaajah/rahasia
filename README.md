# A Little Surprise For You

> *"Every little moment with you deserves to be celebrated."*

Website ulang tahun romantis & interaktif berbasis **React + Vite + Tailwind CSS + Framer Motion**. Seluruh teks, nama, tanggal, foto kenangan, lagu spesial, dan pesan rahasia terpusat di **satu file konfigurasi**: `src/data/birthdayData.js`.

---

## Struktur Project

```text
src/
├── assets/
│   ├── images/          # Foto polaroid, cover lagu, dan foto favorit
│   ├── music/           # File audio lokal (contoh: our-song.wav / .mp3)
│   └── fonts/           # Opsional jika ingin memakai font lokal
├── components/
│   ├── Navbar.jsx
│   ├── MusicPlayer.jsx  # Floating mini player yang terus menyala saat scroll
│   ├── FloatingHearts.jsx
│   ├── SparkleEffect.jsx
│   ├── SectionDivider.jsx
│   ├── Envelope.jsx     # Amplop surat interaktif dengan segel lilin
│   ├── PhotoLightbox.jsx
│   ├── ConfettiEffect.jsx
│   └── GiftBox.jsx      # Kotak hadiah interaktif untuk pesan rahasia
├── sections/
│   ├── Welcome.jsx
│   ├── BirthdayHero.jsx
│   ├── BirthdayLetter.jsx
│   ├── Memories.jsx
│   ├── Reasons.jsx
│   ├── OurSong.jsx
│   ├── BirthdayCake.jsx
│   ├── SecretMessage.jsx
│   └── FinalMoment.jsx
├── data/
│   └── birthdayData.js  # Pusat seluruh konten personal
├── hooks/
│   ├── useAudioPlayer.js
│   ├── useMicBlow.js
│   └── useReducedMotionPref.js
├── App.jsx
├── main.jsx
└── index.css
```

---

## Panduan Lengkap Instalasi & Deployment

### 1. Instalasi Node.js
Unduh dan install **Node.js LTS** dari [https://nodejs.org](https://nodejs.org).  
Verifikasi di terminal / PowerShell:
```bash
node -v
npm -v
```
*(Catatan pengguna Windows PowerShell: jika muncul error execution policy saat mengetik `npm`, gunakan `npm.cmd`.)*

### 2. Membuat Project React Vite (jika memulai dari awal)
Project ini sudah siap pakai. Jika suatu saat ingin mengulang dari nol:
```bash
npm create vite@latest a-little-surprise -- --template react
cd a-little-surprise
```

### 3. Instalasi Dependencies
Di folder project ini (`c:\DIVA\BIRTHDAY`), jalankan:
```bash
npm install
```
*(Jika memakai Powershell dengan policy ketat, jalankan `npm.cmd install`.)*

### 4. Menjalankan Development Server
```bash
npm run dev
```
Buka URL yang tampil di terminal (biasanya `http://localhost:5173`).

### 5. Mengganti Foto, Musik, dan Konten Personal
Semua konten berada di satu tempat:
- **Teks, nama, tanggal, surat cinta, alasan, pesan rahasia**: edit `src/data/birthdayData.js`.
  - `senderName`: namamu.
  - `recipientName`: nama pacarmu.
  - `age`: isi angka (misal `22`) atau biarkan `null`.
  - `birthdayDate`: format `"YYYY-MM-DD"`.
- **Foto Kenangan & Foto Favorit**: ganti file di `src/assets/images/`:
  - `memory-1.jpg` sampai `memory-6.jpg` (rasio ideal 4:5 atau 3:4 portrait)
  - `music-cover.jpg` (rasio 1:1 persegi)
  - `favorite-moment.jpg` (rasio 4:3 landscape)
- **Lagu Spesial**: ganti file di `src/assets/music/` dengan file `.mp3` atau `.wav` favorit kalian, lalu sesuaikan baris import di bagian atas `src/data/birthdayData.js`:
  ```js
  import ourSongAudio from '../assets/music/lagu-favorit-kita.mp3';
  ```
  > **Catatan**: Demi pengalaman yang nyaman & kebijakan browser, musik **tidak diputar otomatis** sebelum pengguna menekan tombol Play.

### 6. Build Production
```bash
npm run build
```
Hasil build siap tayang berada di folder `dist/`. Untuk mencoba hasil build secara lokal:
```bash
npm run preview
```

### 7. Deploy ke Vercel
#### Opsi A — Via GitHub (direkomendasikan)
1. Buat repository baru di GitHub (bisa Private atau Public).
2. Push project ini ke GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial romantic birthday website"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. Buka [https://vercel.com](https://vercel.com), login dengan GitHub.
4. Klik **Add New → Project**, pilih repository ini.
5. Vercel otomatis mendeteksi **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
6. Klik **Deploy**.

#### Opsi B — Via Vercel CLI
```bash
npm i -g vercel
vercel --prod
```

*(File `vercel.json` sudah disertakan agar routing & caching asset optimal.)*

### 8. Mendapatkan Public URL untuk Dibagikan
Setelah deploy selesai, Vercel akan memberikan link publik seperti:
`https://a-little-surprise-for-you.vercel.app`

> **Tips Privasi**: Jangan simpan data sensitif di dalam project karena website publik dapat diakses siapa saja yang memiliki tautannya. Kamu bisa mengubah nama domain di **Vercel Dashboard → Project Settings → Domains**.

---

## Fitur Interaktif Utama
- **The Secret Entrance**: Layar pembuka full-screen dengan transisi sinematik blur + scale + fade.
- **Birthday Hero**: Parallax scroll-linked, floating botanicals, sparkles, dan typography romantis.
- **Interactive Love Letter**: Amplop bersegel lilin yang terbuka dengan animasi 3D flap + surat yang tampil bertahap.
- **Digital Scrapbook**: 6 polaroid miring dengan washi tape + lightbox interaktif (mendukung tombol panah & Escape).
- **Little Things I Love**: 6 kartu interaktif yang bisa diklik untuk membuka catatan tambahan.
- **Our Song**: Vinyl record player dengan cover, progress bar scrubbable, equalizer animasi, kontrol volume, dan floating mini player persisten.
- **Interactive Birthday Cake**: Kue ulang tahun dengan 3 lilin menyala—bisa ditiup lewat klik/tap **atau** mikrofon browser—diikuti animasi asap & confetti!
- **Secret Gift Box**: Kotak hadiah animasi yang membuka pesan cinta paling personal.
- **Replay Experience**: Tombol penutup untuk mengulang seluruh cerita dari awal.
- **Aksesibilitas & Reduced Motion**: Menghormati `prefers-reduced-motion` dan mendukung navigasi keyboard.
