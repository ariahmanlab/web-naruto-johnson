# INSTRUKSI BUILD: Johnson × Naruto Shippuden

> **Untuk Claude Code (sesi baru di folder ini).** Folder ini adalah **hasil salinan** dari website "Johnson × Demon Slayer". Tugasmu: **mengubahnya menjadi website "Johnson × Naruto Shippuden"** dengan tetap memakai struktur, komponen, dan sistem tracking yang sudah ada. Baca SELURUH file ini sebelum mengubah apa pun. Kerjakan berurutan sesuai langkah.

---

## ⚠️ ATURAN KRITIS — YANG TIDAK BOLEH DILAKUKAN

1. **JANGAN `git push` sampai diperintah user.** Folder ini mungkin masih membawa konfigurasi git lama. Lihat **Langkah 1** dulu.
2. **JANGAN pakai remote/repo GitHub lama.** Ini website BARU, repo BARU. Jangan menimpa repo Demon Slayer.
3. **JANGAN pakai ID tracking lama** (ini milik Demon Slayer — kalau dipakai, data Naruto masuk ke akun yang salah):
   - Meta Pixel lama: `739797634229737`
   - Google Analytics lama: `G-E63EJZ50VZ`
   - Kode verifikasi domain lama: `facebook-domain-verification` = `tr0v7ftvc7wo2231bfty5kevsvc4hn`
   - Semua ini WAJIB diganti/dikosongkan (lihat **Langkah 7**).
4. **JANGAN membuat/menghapus gambar produk sembarangan.** Kamu tidak bisa membuat foto produk. Pakai nama file yang sudah ditentukan; user yang akan mengisi gambarnya. Kalau gambar belum ada, biarkan path-nya (jangan hapus referensinya).
5. **JANGAN commit/push otomatis.** Selesaikan edit → `pnpm build` → laporkan ke user → tunggu instruksi.
6. **WAJIB baca `AGENTS.md`** di folder ini dulu — ini Next.js 16 dengan perubahan API; baca dokumen di `node_modules/next/dist/docs/` sebelum menulis kode baru.
7. **JANGAN mengubah arsitektur tanpa perlu.** Sebisa mungkin hanya ganti DATA, TEKS, WARNA, dan ID. Struktur komponen biarkan.

---

## ✅ KONTEKS PRODUK YANG DIBANGUN

**Brand:** Johnson × Naruto Shippuden — Official Licensed
**5 Karakter (sneakers):** Naruto, Sasuke, Sakura, Kakashi, Itachi
**2 Sandal (BUKAN per-karakter):** Sandal **Konohagakure** (lambang Desa Daun) & Sandal **Logo Naruto** (pusaran Uzumaki)

> ‼️ **PERBEDAAN MODEL DATA PALING PENTING dari Demon Slayer:**
> Di Demon Slayer, **tiap karakter punya 1 sneaker + 1 sandal**. Di Naruto, **sandal TIDAK terikat ke karakter** — cuma ada **2 sandal generic**. Ini mengubah beberapa hal (lihat **Langkah 3** & **Langkah 6**). Jangan paksakan model sandal-per-karakter.

---

## LANGKAH 1 — Keamanan Git (KERJAKAN PALING AWAL)

1. Cek apakah folder ini masih terhubung ke repo lama: jalankan `git remote -v`.
2. **Putuskan dari repo lama** dengan menghapus history git lama dan mulai fresh:
   - Hapus folder `.git` lama, lalu `git init` baru.
   - JANGAN tambahkan remote apa pun. User yang akan membuat repo baru & menambahkan remote sendiri nanti.
3. Konfirmasi ke user bahwa git sudah fresh tanpa remote.

> Tujuan: memastikan tidak ada kemungkinan push ke repo Demon Slayer.

---

## LANGKAH 2 — Identitas & Branding

1. **`package.json`** → ubah `"name"` menjadi `"johnson-x-naruto"`.
2. **`src/app/layout.tsx`** → ubah `metadata`:
   - `title`: "Johnson × Naruto Shippuden — Shinobi Collection | Official Licensed Sneakers"
   - `description`: koleksi resmi Johnson × Naruto Shippuden. 5 karakter: Naruto, Sasuke, Sakura, Kakashi, Itachi. Limited edition, official licensed.
   - `keywords`: sepatu naruto, sneakers anime naruto, johnson naruto, sepatu sasuke, sandal konoha, dst.
   - `openGraph`: judul & deskripsi versi Naruto. Tagline saran: **"5 Shinobi. 1 Way of the Ninja."**
3. **`src/components/Navbar.tsx`** → teks logo "JOHNSON x DEMON SLAYER" menjadi "JOHNSON x NARUTO". Array `characters` (dot menu) ganti jadi 5 karakter Naruto + warna masing-masing (lihat palet di Langkah 5).
4. **`src/components/AnnouncementBar.tsx`** → biarkan teks "GRATIS ONGKIR SELURUH INDONESIA" (masih relevan).
5. Cari semua teks khas Demon Slayer dan ganti ke tema Naruto:
   - Hero (`src/components/sections/HeroSection.tsx`): "4 SOULS. 4 BREATHS. 1 SWORD." → "5 SHINOBI. 1 NINJA WAY."; "FIND YOUR BREATHING STYLE" → "FIND YOUR NINJA WAY"; teks pembuka diganti nuansa Naruto.
   - "OFFICIALLY LICENSED. OFFICIALLY RARE." → boleh dipertahankan.
   - Kata "Breathing Style" di mana pun (mis. "EXPLORE OTHER BREATHING STYLES" di halaman karakter) → "EXPLORE OTHER SHINOBI" atau "OTHER NINJA WAYS".

---

## LANGKAH 3 — Data inti: `src/lib/data.ts`

Ini file paling penting. Ganti `characters`, `products`, dan `reviews`.

### 3a. Interface
- Field `breathing` boleh **dipertahankan namanya** (untuk meminimalkan perubahan di banyak file), TAPI isinya = **jutsu/teknik andalan** karakter. Label yang TAMPIL di UI ganti jadi "SIGNATURE JUTSU".
- Tambah dukungan sandal non-karakter (lihat 3c).

### 3b. `characters` (5 karakter) — gunakan data berikut

| slug | name | breathing (jutsu) | rank | particleEffect | colorPrimary | colorBg |
|---|---|---|---|---|---|---|
| naruto | Uzumaki Naruto | Rasengan | Seventh Hokage | ember | #F5751E | #2A1605 |
| sasuke | Uchiha Sasuke | Chidori | Last of the Uchiha | lightning | #3B4CCA | #0A0A1A |
| sakura | Haruno Sakura | Medical Ninjutsu | Medical Kunoichi | petals | #F06292 | #3A0A1E |
| kakashi | Hatake Kakashi | Raikiri (Lightning Blade) | Copy Ninja | lightning | #B8C0CC | #1A1F2B |
| itachi | Uchiha Itachi | Amaterasu | Akatsuki Prodigy | ember | #C0392B | #1A0505 |

Saran `colorSecondary`/`colorAccent` (boleh disesuaikan): Naruto (sec #1B3A6B, accent #FFC107), Sasuke (sec #2C2C54, accent #6CC3E0), Sakura (sec #C2185B, accent #4CAF50), Kakashi (sec #2C3E50, accent #5DADE2), Itachi (sec #0A0A0A, accent #E53935).

- `particleEffect` WAJIB salah satu dari yang sudah didukung `BreathingParticles`: `ember`, `petals`, `wind`, `lightning`. (Boleh tambah efek baru kalau mau, tapi tidak wajib.)
- `tagline`, `quote` (Bahasa Indonesia), `buyerIdentity`, `designStory`: tulis sesuai karakter (lihat saran di bawah). Buat ringkas & emosional seperti gaya Demon Slayer.
  - **Naruto**: tekad pantang menyerah, "Itu jalan ninjaku!". Desain: oranye ikonik + pusaran Uzumaki + aksen Kurama.
  - **Sasuke**: kesendirian & kekuatan, Sharingan. Desain: biru-hitam Uchiha + lambang kipas Uchiha + aksen Chidori.
  - **Sakura**: kekuatan yang tumbuh, tidak mau dilindungi terus. Desain: pink sakura + aksen hijau medis + lambang Haruno.
  - **Kakashi**: setia kawan di atas aturan. Desain: silver + masker + aksen petir Raikiri.
  - **Itachi**: pengorbanan diam-diam demi damai. Desain: merah-hitam Sharingan + awan Akatsuki + aksen Amaterasu.

### 3c. `products` — 5 sneakers + 2 sandal

- **5 sneakers**: satu per karakter (`type: "sneaker"`, `characterSlug` = slug karakter).
- **2 sandal non-karakter**: `type: "sandal"`, beri `characterSlug: ""` (kosong) dan slug/id unik:
  - `{ id: "sandal-konoha", name: "Sandal Konohagakure", type: "sandal", characterSlug: "", ... }`
  - `{ id: "sandal-logo", name: "Sandal Logo Naruto", type: "sandal", characterSlug: "", ... }`
- **Harga (FINAL — ikut skema Demon Slayer, tidak perlu konfirmasi lagi):** sneaker **Rp599.000** (dari Rp799.000, −25%); sandal **Rp249.000**.
- **Helper `getSandal(slug)`**: di Naruto tidak ada sandal per-karakter. Buat helper baru, mis. `getSandals()` yang mengembalikan kedua sandal generic. Helper `getSandal` lama boleh dihapus ATAU dibiarkan mengembalikan `undefined` (lihat dampaknya di Langkah 6).

### 3d. `reviews`
- Hapus review Demon Slayer. Isi placeholder review Naruto (atau minta user kirim review asli). Pertahankan struktur (`characterSlug` harus salah satu slug Naruto). Rating tetap 5 / overall 4.9.

---

## LANGKAH 4 — Bundle: `src/lib/bundles.ts`

Rancang ulang bundle untuk Naruto (pakai struktur `BundleData` yang sama). Saran:
- **TEAM 7** (Naruto + Sasuke + Sakura + Kakashi) — narrative bundle.
- **UCHIHA BROTHERS** (Sasuke + Itachi) — duo.
- **ALL 5 SHINOBI** (kelima sneaker) — best value.
- **NINJA STARTER** (1 sneaker + 1 sandal pilihan).
- **SANDAL PACK** (Konohagakure + Logo Naruto) — bundle 2 sandal.
- Bundle "pilih bebas" (seperti `pick-any-2` lama) boleh dipertahankan.

**Harga bundle — ikut skema Demon Slayer, KECUALI bundle "semua karakter":**
- Combo 2 sneaker: **Rp1.000.000** (dari Rp1.198.000)
- Sneaker + Sandal (starter/cosplay): **Rp699.000** (dari Rp848.000)
- Sandal Pack (Konohagakure + Logo Naruto): **Rp400.000** (dari Rp498.000)
- Team 7 (4 sneaker): **Rp1.600.000** (dari Rp2.396.000)
- ⚠️ **ALL 5 SHINOBI (kelima sneaker): HARGA BELUM DITENTUKAN** — user akan memberi harganya. **JANGAN tebak.** Tandai TODO & tanyakan user dulu. (Pembanding: di DS, bundle semua-4-karakter = Rp1.600.000.)

Aturan:
- `items` pakai `{ slug, type }`. Untuk sandal, `slug` = `"konoha"` / `"logo"` (atau sesuai yang kamu pakai di gambar), `type: "sandal"`.
- Hitung `originalPrice`, `price`, `savings`, `discount` secara konsisten (savings = originalPrice − price; discount = persentase dibulatkan).
- Cek `src/components/BundleList.tsx`: ada penanganan khusus id `"pick-any-2"` & `"sandal-pick-2"` dan daftar `PICK_ANY_IDS`. Sesuaikan id-nya.
- `getBundleWaMessage` di `bundles.ts` menyusun nama item dari slug — pastikan slug sandal menghasilkan nama yang benar ("Sandal Konohagakure", dst). Mungkin perlu penyesuaian agar sandal tidak ditulis sebagai nama karakter.

---

## LANGKAH 5 — Tema warna: `src/app/globals.css`

Di blok `@theme inline`, ganti variabel `--color-<karakter>` Demon Slayer menjadi 5 karakter Naruto (pakai palet di Langkah 3b). Contoh nama variabel: `--color-naruto`, `--color-naruto-bg`, `--color-naruto-accent`, dst. Pastikan kelas Tailwind yang dipakai komponen (mis. `bg-naruto`, `bg-sasuke`) cocok dengan nama variabel baru.

Cek juga referensi warna hardcode di komponen (mis. garis diagonal di HeroSection memakai `bg-tanjiro`, `bg-nezuko`, dst) → ganti ke kelas warna Naruto.

`src/lib/utils.ts` → fungsi `getCharacterColor` & `getCharacterBg` punya map slug→warna hardcode. Update ke 5 slug Naruto.

---

## LANGKAH 6 — Penyesuaian akibat sandal non-karakter

Karena sandal tidak lagi per-karakter, sesuaikan:

1. **`src/app/character/[slug]/page.tsx`**:
   - `generateStaticParams` sekarang menghasilkan 5 slug (otomatis dari `characters`).
   - **Hapus** kartu "SANDAL — Add-On" yang menampilkan `getSandal(slug)` (karena tiap karakter tidak punya sandal). GANTI dengan: blok CTA generic mengarah ke section/halaman sandal (mis. "Lengkapi dengan Sandal Konohagakure / Logo Naruto").
   - Bagian "Unboxing video" memakai YouTube ID hardcode per slug Demon Slayer → ganti dengan ID video Naruto, ATAU hapus section unboxing jika belum ada video.
   - Pastikan tidak ada referensi `sandal.name` yang error saat `getSandal` mengembalikan undefined.
2. **Homepage (`src/app/page.tsx` + sections)**:
   - Tambahkan/ubah satu section khusus menampilkan **2 sandal** (Konohagakure + Logo Naruto) dengan tombol order. Bisa adaptasi komponen yang ada (mis. buat `SandalShowcase`) atau pakai ulang pola kartu produk.
3. **`src/components/sections/ProductStrip.tsx`**:
   - Fungsi `getProductSlug` & `getProductImage` meng-infer slug dari NAMA produk (hardcode Demon Slayer). **Tulis ulang** untuk nama Naruto, dan tangani 2 sandal (arahkan ke gambar sandal yang benar: `/images/sandals/konoha.webp`, `/images/sandals/logo.webp`).
4. **`src/components/sections/SizeChartSection.tsx`** & **`src/components/SizeChart.tsx`**: size chart sneaker vs sandal tetap relevan, biarkan (cek `src/lib/utils.ts` → `SIZE_CHART_SNEAKER`, `SIZE_CHART_SANDAL`).

---

## LANGKAH 7 — Tracking (WAJIB ganti ID)

Set semua ID via **environment variable** dan ganti fallback hardcode menjadi **placeholder kosong** + TODO. JANGAN biarkan ID Demon Slayer.

1. **`src/lib/fbpixel.ts`**: `META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || ""` (kosongkan fallback). Komponen `MetaPixel.tsx` sudah `return null` kalau ID kosong → aman.
2. **`src/components/GoogleAnalytics.tsx`**: `GA_ID = process.env.NEXT_PUBLIC_GA_ID || ""` (kosongkan fallback). Sudah `return null` kalau kosong.
3. **`src/app/layout.tsx`**: hapus/kosongkan `verification.facebook-domain-verification` (atau ganti ke kode domain Naruto saat tersedia). Beri komentar TODO.
4. **`src/lib/utils.ts`**: **Nomor WhatsApp SAMA dengan DS — JANGAN diubah.** `WHATSAPP_NUMBER` = `6285797977721` & `WHATSAPP_LINK` sudah benar. Cukup sesuaikan TEKS pesan di `getWhatsAppOrder` agar sesuai karakter Naruto.

> Event tracking (`Lead`, `generate_lead`, `InitiateCheckout`, dll) di `OrderFormModal.tsx`, `BundleOrderFormModal.tsx`, `ProductOrderFlow.tsx` **biarkan apa adanya** — otomatis jalan begitu ID env diisi.

---

## LANGKAH 8 — Aset gambar (user yang isi)

Struktur folder gambar di `public/images/`. Ganti isinya dengan gambar Naruto memakai **nama file persis** berikut (format `.webp`, kecuali logo):

- `public/images/logo-jxds.png` → ganti logo Johnson × Naruto (boleh tetap nama ini atau rename + update referensi di HeroSection).
- `public/images/characters/{naruto,sasuke,sakura,kakashi,itachi}.webp` — ilustrasi karakter
- `public/images/covers/{naruto,sasuke,sakura,kakashi,itachi}.webp` — foto produk sepatu
- `public/images/onfeet/{naruto,sasuke,sakura,kakashi,itachi}.webp` — foto dipakai
- `public/images/sandals/konoha.webp` & `public/images/sandals/logo.webp` — 2 sandal

> Jika gambar belum tersedia, JANGAN hapus referensinya — biarkan path-nya. User akan mengisi file gambar nanti. Beri tahu user daftar file yang perlu disediakan.

---

## LANGKAH 9 — Build & Verifikasi

1. `pnpm install` (node_modules mungkin tidak ikut tersalin).
2. `pnpm build` — pastikan **lolos tanpa error** TypeScript & build.
3. Perbaiki semua error yang muncul (paling sering: referensi slug lama, warna lama, `getSandal` undefined, gambar path).
4. Jalankan `pnpm dev` dan minta user cek tampilan.
5. **JANGAN commit/push.** Laporkan hasil + daftar yang masih perlu user (gambar, ID tracking, harga final, nomor WA).

---

## LANGKAH 10 — Yang HARUS disiapkan USER (laporkan ini di akhir)

- [ ] Foto/ilustrasi produk Naruto (sesuai daftar Langkah 8)
- [ ] Repo GitHub baru → `git remote add origin <url>` → push (saat user minta)
- [ ] Project Vercel baru → connect repo → set env var: `NEXT_PUBLIC_META_PIXEL_ID`, `NEXT_PUBLIC_GA_ID`
- [ ] Meta Pixel baru, GA4 baru, verifikasi domain baru
- [ ] Tentukan harga bundle **ALL 5 SHINOBI** (satu-satunya harga yang belum diset)
- [ ] (Harga lain & nomor WhatsApp `6285797977721` sudah FINAL — ikut skema DS)

---

## RINGKASAN FILE YANG DIUBAH
- `package.json` (name)
- `src/app/layout.tsx` (metadata, tracking verification, mount tetap)
- `src/lib/data.ts` (karakter, produk, sandal, review) ← **inti**
- `src/lib/bundles.ts` (bundle Naruto)
- `src/lib/utils.ts` (warna, WA, pesan)
- `src/app/globals.css` (palet warna)
- `src/components/Navbar.tsx`, `AnnouncementBar.tsx`
- `src/components/sections/HeroSection.tsx`, `ProductStrip.tsx`, + section sandal baru
- `src/app/character/[slug]/page.tsx` (hapus sandal per-karakter, unboxing, cross-nav)
- `src/lib/fbpixel.ts`, `src/components/GoogleAnalytics.tsx` (kosongkan ID)

**Prinsip:** ganti DATA, TEKS, WARNA, ID — pertahankan ARSITEKTUR. Build harus hijau sebelum lapor. Jangan push tanpa izin user.
