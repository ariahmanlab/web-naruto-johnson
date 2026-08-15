# INSTRUKSI BUILD WEBSITE — JOHNSON x DEMON SLAYER
## "Breathing Style Collection"
## Untuk dieksekusi oleh Claude Code

---

## OVERVIEW

Bangun website landing page premium untuk kolaborasi Johnson x Demon Slayer (Kimetsu no Yaiba). Website ini berfungsi sebagai **brand temple** — storytelling + branding, BUKAN e-commerce. Semua pembelian diarahkan ke Shopee via CTA button.

### Tagline
"4 Souls. 4 Breaths. 1 Sword. Find Your Breathing Style."

### Tujuan Website
1. Brand prestige — elevate dari "sepatu marketplace" ke "limited collectible"
2. Storytelling — setiap karakter punya narrative yang menjual identitas
3. Drive traffic ke Shopee — semua CTA "Buy on Shopee" link ke halaman produk Shopee
4. Viral tool — quiz "Find Your Breathing Style" bisa di-share ke social media

---

## TECH STACK

- **Framework**: Next.js 14+ (App Router) atau Astro 4+
- **Styling**: Tailwind CSS 3+
- **Animations**: Framer Motion atau CSS animations (prefer CSS untuk performa)
- **Particles**: tsParticles atau custom Canvas API untuk breathing effects
- **Icons**: Lucide React atau Heroicons
- **Font**: Google Fonts — Bebas Neue (display) + Inter (body) + Noto Serif JP (quotes)
- **Hosting**: Vercel (deploy dari Git)
- **Language**: TypeScript preferred, JavaScript OK

### Performance Requirements
- First Contentful Paint < 1.5 detik
- Total page weight < 3 MB
- Mobile-first responsive
- Core Web Vitals harus PASS
- Lazy load semua gambar
- WebP format untuk images

---

## COLOR SYSTEM

### Global Colors
```
--bg-primary: #0A0A0A          (background utama)
--bg-card: #111111              (card/section background)
--bg-elevated: #1A1A1A          (hover states, elevated surfaces)
--text-primary: #FFFFFF          (headlines, nama karakter)
--text-secondary: #A0A0A0       (body text, deskripsi)
--text-muted: #555555           (captions, footnotes)
--accent-red: #E4002B           (Demon Slayer brand red — headlines, badges, dividers)
--cta-orange: #EE4D2D           (CTA buttons — match Shopee orange)
--border: #222222               (subtle borders)
--gold: #FFD700                 (quote borders, special highlights)
```

### Character Color Families
```
TANJIRO (Sun Breathing):
  --tanjiro-primary: #1B7A4E    (forest green)
  --tanjiro-secondary: #1A1A1A  (charcoal)
  --tanjiro-accent: #C41E3A     (crimson — Hinokami fire)
  --tanjiro-bg: #0D3B25         (dark green gradient)

NEZUKO (Demon Form):
  --nezuko-primary: #E8739A     (cherry blossom pink)
  --nezuko-secondary: #8FBC8F   (bamboo green)
  --nezuko-accent: #FFF5E1      (soft cream)
  --nezuko-bg: #4A1528          (deep rose)

INOSUKE (Beast Breathing):
  --inosuke-primary: #6CC3E0    (sky blue)
  --inosuke-secondary: #F5F5F5  (pure white)
  --inosuke-accent: #8B6914     (earth brown — boar mask)
  --inosuke-bg: #0A1929         (navy)

ZENITSU (Thunder Breathing):
  --zenitsu-primary: #F5C518    (lightning yellow)
  --zenitsu-secondary: #0A0A0A  (deep black)
  --zenitsu-accent: #FFFFF0     (electric white)
  --zenitsu-bg: #332B00         (dark gold)
```

---

## TYPOGRAPHY

```
Display / Headlines:
  font-family: 'Bebas Neue', sans-serif
  Sizes: 72px (hero), 48px (section), 32px (subsection)
  Weight: 400 (Bebas Neue hanya 1 weight)
  Letter-spacing: 2-4px
  Text-transform: uppercase

Body / UI:
  font-family: 'Inter', sans-serif
  Sizes: 18px (body), 16px (small body), 14px (caption), 12px (footnote)
  Weight: 400 (regular), 600 (semibold), 700 (bold)
  Line-height: 1.6

Character Quotes:
  font-family: 'Noto Serif JP', serif
  Style: italic
  Size: 20-24px
  Line-height: 1.5
  Digunakan untuk character quotes dan storytelling emphasis

Data / Pricing:
  font-family: 'Inter', sans-serif
  font-variant-numeric: tabular-nums
  Size: 24-32px (prices), 14px (labels)
```

---

## KONTEN DATA — 4 KARAKTER

### TANJIRO
```
name: "Kamado Tanjiro"
breathing: "Sun Breathing"
rank: "Lead Demon Slayer"
tagline: "The flame that never dies."
quote: "Aku akan menjadi pelindung. Bukan dengan kebencian - dengan tekad."
buyerIdentity: "Untuk kamu yang carry weight tapi tidak pernah break."
designStory: "Pola Ichimatsu (checker) hijau-hitam diadaptasi langsung dari haori Tanjiro - pola tradisional Jepang yang menyimbolkan keberlanjutan dan harmoni. Aksen merah Hinokami (Sun Breathing) di insole - kekuatan dari warisan keluarga."
color: "#1B7A4E"
particleEffect: "ember" (rising ember/fire particles)
price: 499000
stock: 1399
rating: 5.0
reviews: 137
sold: 256
favorit: 1100
shopeeLink: "https://shopee.co.id/product/140948606/TANJIRO" (GANTI DENGAN LINK ASLI)
sandalName: "Sandal Tanjiro Black"
sandalStock: 1227
```

### NEZUKO
```
name: "Kamado Nezuko"
breathing: "Demon Form"
rank: "Princess of the Night"
tagline: "Strong enough to protect. Gentle enough to love."
quote: "Aku akan tetap menjadi diriku - apapun yang dunia katakan tentangku."
buyerIdentity: "Untuk perempuan yang melawan label tanpa harus berteriak."
designStory: "Color palette dari kimono ikonik Nezuko - pink cherry blossom simbol kekuatan feminin yang bermekar di tengah penderitaan. Aksen hijau muda bambu - simbol kontrol diri."
color: "#E8739A"
particleEffect: "petals" (falling cherry blossom petals)
price: 499000
stock: 1121
rating: 5.0
reviews: 38
sold: 102
favorit: 1000
shopeeLink: "https://shopee.co.id/product/140948606/NEZUKO" (GANTI DENGAN LINK ASLI)
sandalName: "Sandal Nezuko White"
sandalStock: 1187
```

### INOSUKE
```
name: "Hashibira Inosuke"
breathing: "Beast Breathing"
rank: "Wild Card"
tagline: "Untamed. Unbroken. Unstoppable."
quote: "Aturan? Aku tidak tahu apa itu. Aku hanya tahu - bertarung sampai akhir."
buyerIdentity: "Untuk kamu yang rough around the edges dan bangga akan itu."
designStory: "Color palette dari langit bebas - biru muda kebebasan tanpa batas, putih naluri murni yang tidak terkontaminasi. Aksen coklat boar mask - identitas wild yang tidak dia tinggalkan."
color: "#6CC3E0"
particleEffect: "wind" (wind/dust lines)
price: 499000
stock: 418
rating: 5.0
reviews: 25
sold: 52
favorit: 383
shopeeLink: "https://shopee.co.id/product/140948606/INOSUKE" (GANTI DENGAN LINK ASLI)
sandalName: "Sandal Inosuke White"
sandalStock: 594
```

### ZENITSU
```
name: "Agatsuma Zenitsu"
breathing: "Thunder Breathing"
rank: "Hidden Genius"
tagline: "Quiet on the outside. Lightning within."
quote: "Aku takut. Tapi saat tiba waktunya - aku tidak akan mundur."
buyerIdentity: "Untuk kamu yang quiet di luar tapi kuat di dalam."
designStory: "Color palette dari Thunder Breathing - kuning lightning kecepatan murni, hitam lapisan luar yang tampak lemah. Pola zigzag petir di sol - jejak yang dia tinggalkan saat Godspeed aktif."
color: "#F5C518"
particleEffect: "lightning" (lightning crack flashes, electric sparks)
price: 499000
stock: 785
rating: 5.0
reviews: 17
sold: 27
favorit: 320
shopeeLink: "https://shopee.co.id/product/140948606/ZENITSU" (GANTI DENGAN LINK ASLI)
sandalName: "Sandal Zenitsu Black"
sandalStock: 781
```

---

## BUNDLE DATA

```
bundles:
  - name: "Brother & Sister"
    chars: ["tanjiro", "nezuko"]
    price: 879000
    save: 119000
    story: "The bond that defies the demons"

  - name: "Cosplay-Ready Tanjiro"
    items: "Sneakers Tanjiro + Sandal Tanjiro Black"
    price: 599000
    save: 100000
    story: "Wear it to the convention"

  - name: "Cosplay-Ready Nezuko"
    items: "Sneakers Nezuko + Sandal Nezuko White"
    price: 599000
    save: 100000
    story: "Pink-coded power complete"

  - name: "Slayer Squad"
    chars: ["tanjiro", "nezuko", "inosuke", "zenitsu"]
    price: 1699000
    save: 297000
    story: "Demon Slayer Corps united"

  - name: "Hashira Complete"
    items: "4 sneakers + 4 sandal"
    price: 2799000
    save: 593000
    story: "Ultimate collector edition"
```

---

## PACKAGE INCLUDE (semua karakter sama)

```
- Sepatu Official Licensed
- Hard Box Premium (kolektor-friendly)
- Acrylic Hang Tag (display piece)
- Sticker Pack Eksklusif
- Dust Bag Premium
```

---

## GUARANTEE BADGES

```
- Free Size Exchange (1x, 7 hari)
- Garansi sol 6 bulan
- COD Cek Dulu
- 100% Original - palsu uang kembali 5x lipat
- 15 Hari Pengembalian (Shopee)
```

---

## SIZE CHART

```
36 = 24 cm
37 = 24,5 cm
38 = 25 cm
39 = 25,5 cm
40 = 26,5 cm
41 = 27 cm
42 = 27,5 cm
43 = 28 cm
44 = 29 cm
45 = 30 cm
```

---

## WEBSITE STRUCTURE — PAGE BY PAGE

### PROJECT STRUCTURE
```
/
├── app/ (atau src/pages untuk Astro)
│   ├── layout.tsx              (dark theme, fonts, metadata)
│   ├── page.tsx                (landing page)
│   ├── character/
│   │   └── [slug]/page.tsx     (tanjiro, nezuko, inosuke, zenitsu)
│   └── quiz/page.tsx           (breathing style quiz)
├── components/
│   ├── Navbar.tsx              (fixed top, transparent-to-dark)
│   ├── HeroSection.tsx         (full-screen intro animation)
│   ├── CharacterSelect.tsx     (4 columns / swipe cards)
│   ├── ProductStrip.tsx        (horizontal auto-scroll marquee)
│   ├── PackageSection.tsx      (unboxing reveal)
│   ├── SocialProof.tsx         (reviews + stats bar)
│   ├── UrgencyCounter.tsx      (stock counter + CTA)
│   ├── QuizSection.tsx         (3-question quiz embed)
│   ├── Footer.tsx
│   ├── CharacterCard.tsx       (reusable per-character card)
│   ├── ProductCard.tsx         (sneaker/sandal product card)
│   ├── SizeSelector.tsx        (grid size buttons)
│   ├── GuaranteeBadges.tsx     (horizontal badge strip)
│   ├── PackageChecklist.tsx    (included items list)
│   ├── QuoteBlock.tsx          (character quote with gold border)
│   ├── BreathingParticles.tsx  (canvas particle effects)
│   └── MobileCTA.tsx           (sticky bottom buy bar)
├── data/
│   └── characters.ts           (all character data from above)
├── lib/
│   └── utils.ts
├── public/
│   ├── images/
│   │   ├── tanjiro-sneaker.webp
│   │   ├── tanjiro-sandal.webp
│   │   ├── nezuko-sneaker.webp
│   │   ├── nezuko-sandal.webp
│   │   ├── inosuke-sneaker.webp
│   │   ├── inosuke-sandal.webp
│   │   ├── zenitsu-sneaker.webp
│   │   ├── zenitsu-sandal.webp
│   │   ├── unboxing.webp
│   │   └── logo-jxds.svg
│   └── fonts/ (jika self-host)
├── tailwind.config.ts
├── next.config.js
└── package.json
```

---

## LANDING PAGE SECTIONS (page.tsx)

Build sections ini BERURUTAN dari atas ke bawah (vertical scroll, single page):

### SECTION 1: HERO (100vh)
```
- Background: #0A0A0A, full viewport height
- Center vertically:
  - Text kecil fade-in: "Setiap langkah dimulai dengan napas pertama."
    font: Noto Serif JP, italic, 18px, color #888
  - Delay 1.5s, lalu tagline muncul:
    "4 SOULS. 4 BREATHS. 1 SWORD."
    font: Bebas Neue, 64px desktop / 36px mobile, color #FFFFFF
    letter-spacing: 4px
  - Subtitle: "FIND YOUR BREATHING STYLE"
    font: Inter, 14px, color #E4002B, uppercase, letter-spacing: 3px
  - CTA Button: "EXPLORE COLLECTION"
    background: #EE4D2D, color white, padding 14px 40px
    border-radius: 8px, hover: glow shadow dengan #EE4D2D
    scroll-to: character select section
- Bottom: scroll indicator (animated chevron down, color #333)
- Optional: 4 diagonal colored line accents
  (green, pink, blue, yellow) sebagai decorative background
```

### SECTION 2: CHARACTER SELECT
```
- Header: "CHOOSE YOUR BREATH"
  font: Bebas Neue, 48px, color #FFFFFF, text-align center
  Subtitle: "Setiap napas adalah identitas. Pilih jalanmu."
  font: Inter, 16px, color #888

- Layout DESKTOP: 4 columns equal width, gap 0
  Setiap column:
    - Background: gradient dari #0A0A0A (top) ke character-color 20% opacity (bottom)
    - Height: 500px
    - Content (centered, bottom-aligned):
      - Character name (Bebas Neue, 28px, white)
      - Breathing style (Inter, 12px, character-color)
      - Tagline (Inter italic, 14px, #888)
    - Hover effect:
      - Column width expand sedikit (+20px)
      - Background gradient opacity naik ke 40%
      - Box-shadow glow character-color
    - Click: navigate ke /character/[slug]

- Layout MOBILE: horizontal scroll carousel
  - Snap scroll
  - Cards 280px wide, 400px tall
  - Swipeable dengan touch

- Divider di bawah: gradient line (green-pink-blue-yellow) height 2px
```

### SECTION 3: PRODUCT STRIP
```
- Background: #111111
- Auto-scrolling horizontal marquee (CSS animation, infinite loop)
- 8 product images (4 sneakers + 4 sandal) berulang
- Setiap item: product image (200x200) + nama + "Rp 499.000"
- Speed: smooth, animation-duration: 30s
- Hover: pause animation
- Badge repeating: "OFFICIAL LICENSED" di antara produk
- Height: sekitar 280px
```

### SECTION 4: PACKAGE SECTION
```
- Header: "MORE THAN JUST SHOES"
  font: Bebas Neue, 48px, white

- Layout: 2 columns desktop, stack mobile
  Left: gambar unboxing (placeholder: dark box dengan items laid out)
  Right: checklist items
    - Hard Box Premium
    - Acrylic Hang Tag
    - Sticker Pack Eksklusif
    - Dust Bag Premium
    Setiap item: check icon + text, Inter 16px

- Subtext: "Total value Rp 750.000+ - semua dalam satu pembelian"
  color: #E4002B
- Background: #0A0A0A
```

### SECTION 5: SOCIAL PROOF
```
- Header: "TRUSTED BY DEMON SLAYER FANS"
- Stats bar (horizontal, centered):
  "5.0 Rating" | "437+ Sold" | "2,800+ Favorites" | "Official Licensed"
  Setiap stat: large number (Bebas Neue, 32px, white) + label (Inter, 12px, #888)

- Review cards: grid 2x2 (desktop) / 1 column (mobile)
  Setiap card:
    - Background: #111
    - Border-left: 3px character-color (match karakter yang direview)
    - Quote text: Inter italic, 14px, #ccc
    - Reviewer: Inter, 12px, #888
    - Rating: "5 bintang"
  Contoh review:
    - "Detail Hinokami di insole gila banget. Box-nya premium!" (Tanjiro)
    - "Warna pink-nya cantik, gak girly norak." (Nezuko)
    - "Warna birunya fresh banget, beda dari collab lain." (Inosuke)
    - "Warna kuningnya bold banget! Zenitsu underrated tapi sepatunya juara." (Zenitsu)
```

### SECTION 6: URGENCY / STOCK COUNTER
```
- Background: gradient subtle dari #0A0A0A ke #1a0505
- Center content:
  - "LIMITED EDITION" badge (border #E4002B, text white)
  - Stock counter: "7,512 UNITS REMAINING"
    font: Bebas Neue, 64px, #FFFFFF
    Animasi: count dari 0 ke 7512 saat scroll into view (1.5s duration)
  - Subtext: "Tidak Diproduksi Ulang Setelah Phase 1"
    font: Inter, 14px, #888
  - CTA: "SHOP NOW ON SHOPEE"
    Background: #EE4D2D, large, link ke Shopee toko Johnson
    hover: scale 1.05 + shadow glow
```

### SECTION 7: QUIZ TEASER
```
- Background: #111
- Header: "FIND YOUR BREATHING STYLE"
  font: Bebas Neue, 48px, white
- Subtext: "Jawab 3 pertanyaan. Temukan identitasmu."
  font: Inter, 16px, #888
- CTA: "MULAI QUIZ" button
  Background: transparent, border 2px #E4002B, color white
  hover: fill #E4002B
  link ke: /quiz
- 4 small breathing style icons (colored dots: green, pink, blue, yellow)
  horizontal, centered, below CTA
```

### SECTION 8: FOOTER
```
- Background: #0A0A0A
- Border-top: 1px solid #222
- Content:
  - Logo: "JOHNSON x DEMON SLAYER" text (Inter bold, 14px, white)
  - Links: Shopee Indonesia | WhatsApp
  - Copyright: "(c) Koyoharu Gotouge / KG, S, A, U - Official Licensed"
  - "Breathing Style Collection 2026"
  - Social icons (placeholder): Instagram, TikTok
- Padding: generous (60px top/bottom)
```

---

## CHARACTER PAGE (/character/[slug])

Halaman individual per karakter. Data diambil dari characters.ts.

### SECTION 1: CHARACTER SPLASH (100vh)
```
- Full-screen background: gradient dari #0A0A0A ke character-bg-color
- Breathing particle effect di background (Canvas):
  tanjiro = rising embers (orange-red particles, float up)
  nezuko = falling petals (pink particles, float down)
  inosuke = wind lines (white streaks, horizontal)
  zenitsu = lightning (yellow flash, random positions)
- Content (centered):
  - Character name: Bebas Neue, 72px, white
  - Breathing style: Inter, 16px, character-color, uppercase, letter-spacing 3px
  - Quote: Noto Serif JP, italic, 22px, #ccc
    border-left: 3px solid #FFD700
    padding-left: 16px
  - Buyer identity: Inter, 14px, #888
    (contoh: "Untuk kamu yang carry weight tapi tidak pernah break.")
```

### SECTION 2: DESIGN STORY
```
- 2 columns (desktop), stack (mobile)
- Left: product image besar (sneaker)
  Hover: subtle rotate 5deg
- Right:
  - "DESIGN STORY" header (Inter bold, 12px, #E4002B, uppercase)
  - Story text (Inter, 16px, #bbb)
  - Material specs list:
    - Upper: Premium synthetic leather
    - Insole: Johnson Comfort Foam
    - Outsole: Rubber vulcanized
    - Triple stitched, jahit 3 lapis
```

### SECTION 3: PRODUCT CARDS
```
- 2 cards side by side (desktop), stack (mobile)
- Card 1: SNEAKER
  - Product image
  - Name + breathing style
  - Price: Rp 499.000
  - "Buy on Shopee" CTA (#EE4D2D)
  - Size selector component (grid buttons 36-45)
  - Package include checklist

- Card 2: SANDAL (matching character)
  - Product image
  - Name
  - Tagline: "Complete Your Cosplay-Ready Setup"
  - "Buy Sandal on Shopee" CTA (outline style)
  - Bundle suggestion: "Bundle sneakers + sandal save Rp 100k"
```

### SECTION 4: CROSS-NAVIGATION
```
- "EXPLORE OTHER BREATHING STYLES" header
- 3 cards (other characters) horizontal
- Setiap card: character-color left border, name, breathing style, link
- Click: navigate ke character page lain
```

---

## QUIZ PAGE (/quiz)

### Flow
```
Step 1: Welcome
  - "FIND YOUR BREATHING STYLE"
  - "Jawab 3 pertanyaan. Temukan jalan ninjamu."
  - "MULAI" button

Step 2: Question 1
  "Saat menghadapi masalah, kamu..."
  4 options (cards, click to select):
    A: "Lindungi orang lain dulu" → tanjiro +1
    B: "Diam, observasi, bertindak tepat" → nezuko +1
    C: "Serang langsung tanpa pikir panjang!" → inosuke +1
    D: "Takut dulu, tapi tetap maju" → zenitsu +1

Step 3: Question 2
  "Warna yang paling menggambarkan kamu..."
  4 color swatches (large circles):
    Green (#1B7A4E) → tanjiro +1
    Pink (#E8739A) → nezuko +1
    Blue (#6CC3E0) → inosuke +1
    Yellow (#F5C518) → zenitsu +1

Step 4: Question 3
  "Yang paling penting dalam hidup..."
  4 options:
    A: "Melindungi keluarga" → tanjiro +1
    B: "Tetap menjadi diri sendiri" → nezuko +1
    C: "Kebebasan tanpa batas" → inosuke +1
    D: "Membuktikan diri ke dunia" → zenitsu +1

Step 5: Result
  - Character dengan score tertinggi = result
  - Dramatic reveal: dark screen → character color flash → result
  - "YOUR BREATHING STYLE: [CHARACTER NAME]"
  - Character tagline
  - Sneaker product image
  - "SHOP YOUR STYLE" CTA → Shopee link
  - "SHARE RESULT" button (copy link atau share ke social)
  - "TRY AGAIN" button
```

---

## NAVBAR COMPONENT

```
- Position: fixed top, z-50
- Background: transparent on top, bg-black/80 backdrop-blur after scroll 100px
- Height: 64px
- Layout:
  - Left: "JOHNSON x DEMON SLAYER" text logo (Inter bold, 14px, white)
  - Center: 4 colored dots (12px circles) — navigation ke character pages
    Green (Tanjiro), Pink (Nezuko), Blue (Inosuke), Yellow (Zenitsu)
    Hover: scale 1.3 + tooltip nama karakter
    Click: navigate to /character/[slug]
  - Right: "SHOP NOW" button (#EE4D2D, padding 8px 20px, rounded)
    Link: Shopee toko Johnson

- MOBILE:
  - Left: logo
  - Right: hamburger icon (3 lines, white)
  - Hamburger opens: full-screen overlay #0A0A0A
    - 4 character links with colored dots
    - "SHOP NOW" button
    - "QUIZ" link
    - Close X button top right
```

---

## MOBILE STICKY CTA (MobileCTA component)

```
- Visible only on mobile (hidden lg:hidden)
- Position: fixed bottom, z-40
- Height: 60px
- Background: #111111 with backdrop-blur
- Border-top: 1px solid #222
- Layout:
  - Left: "Rp 499.000" (Inter bold, 18px, white)
  - Right: "BUY ON SHOPEE" button (#EE4D2D, rounded)
- Show only on character pages dan product sections
```

---

## ANIMASI SPECS

```
1. Page load:
   - Fade in dari black, duration 0.8s

2. Scroll animations (IntersectionObserver):
   - Elements fade-up + opacity 0→1
   - Transform: translateY(30px) → translateY(0)
   - Duration: 0.6s, ease-out
   - Stagger: 0.1s antar element

3. Character select hover:
   - Scale: 1 → 1.02
   - Background opacity: 0.2 → 0.4
   - Box-shadow: 0 0 30px character-color at 30% opacity
   - Duration: 0.3s ease

4. CTA buttons:
   - Subtle pulse glow (box-shadow animation)
   - Keyframes: 0% shadow 0, 50% shadow 0 0 20px cta-color 30%, 100% shadow 0
   - Duration: 2s infinite

5. Product marquee:
   - CSS animation: translateX(0) → translateX(-50%)
   - Duration: 30s linear infinite
   - Pause on hover

6. Stock counter:
   - CountUp animation dari 0 ke target number
   - Duration: 1.5s
   - Trigger: scroll into view (once)

7. Quiz transitions:
   - Slide left/right antar pertanyaan
   - Result reveal: scale 0 → 1 with character-color flash background

8. Breathing particles (Canvas):
   - Tanjiro: 50 particles, orange-red, size 2-5px, float UP, speed 0.5-1.5px/frame
   - Nezuko: 30 particles, pink, size 3-8px, float DOWN, rotate, speed 0.3-1px/frame
   - Inosuke: 20 particles, white, size 1-3px, move HORIZONTAL, speed 2-4px/frame
   - Zenitsu: 10 particles, yellow, random FLASH (opacity 0→1→0), size 1-2px
   - Performance: requestAnimationFrame, reduce count on mobile (halve)
   - Disable jika prefers-reduced-motion
```

---

## EXTERNAL LINKS

```
Shopee Toko: https://shopee.co.id/johnson.store (GANTI DENGAN LINK ASLI)
WhatsApp: https://wa.me/6285218308372

Per-character Shopee links: PLACEHOLDER — ganti dengan product link asli sebelum deploy.
Format: https://shopee.co.id/product/140948606/[PRODUCT_ID]
```

---

## IMAGES

Saat ini belum ada product images yang di-reshoot. Untuk development, gunakan:
- Placeholder dark boxes (600x600, character-color border)
- Text overlay "PRODUCT IMAGE" di center
- Atau extract dari screenshot Shopee yang ada di folder:
  `/Users/ariahman/Movies/digital-marketing-johnson/Demon Slayer/`

Nanti saat foto produk baru ready, ganti dengan WebP format images.

---

## METADATA & SEO

```
title: "Johnson x Demon Slayer — Breathing Style Collection | Official Licensed Sneakers"
description: "Koleksi sneakers resmi Johnson x Demon Slayer (Kimetsu no Yaiba). 4 karakter, 4 breathing style. Tanjiro, Nezuko, Inosuke, Zenitsu. Limited edition, official licensed."
keywords: "sepatu demon slayer, sneakers anime, johnson demon slayer, kimetsu no yaiba shoes, sepatu tanjiro, sepatu nezuko"
ogImage: "/images/og-breathing-style.webp" (1200x630, all 4 shoes on dark bg)
locale: "id_ID"
```

---

## DEPLOYMENT

```
1. Push ke GitHub repository
2. Connect ke Vercel
3. Auto-deploy on push to main branch
4. Custom domain: breathing-style.johnson.id (atau demonslayer.johnson.id)
5. SSL: auto via Vercel
6. Analytics: Google Analytics 4 tracking code di layout
```

---

## CHECKLIST SEBELUM LAUNCH

- [ ] Semua Shopee links diganti dengan link produk asli
- [ ] WhatsApp number verified
- [ ] Product images diganti dengan foto reshoot (WebP)
- [ ] Logo Johnson x Demon Slayer SVG ready
- [ ] Quiz logic tested (semua 4 result paths)
- [ ] Mobile responsive tested (375px, 768px, 1024px, 1440px)
- [ ] Core Web Vitals pass (Lighthouse score > 90)
- [ ] OG image dan meta tags correct
- [ ] Analytics tracking active
- [ ] Copyright notice "(c) KG/S, A, U" visible di footer

---

## CATATAN PENTING

1. Website ini BUKAN e-commerce. Tidak ada cart, checkout, atau payment gateway. Semua pembelian diarahkan ke Shopee.
2. Demon Slayer logo adalah licensed asset — TIDAK BOLEH dimodifikasi. Hanya gunakan dalam lockup "Johnson x Demon Slayer" sesuai guidelines.
3. Background SELALU dark (#0A0A0A). JANGAN gunakan background putih di manapun.
4. CTA button SELALU #EE4D2D (Shopee orange) untuk konsistensi konversi.
5. Semua animasi harus respect prefers-reduced-motion.
6. Target utama: mobile users Indonesia (prioritaskan performa di 4G network).
