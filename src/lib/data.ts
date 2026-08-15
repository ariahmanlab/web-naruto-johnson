export interface Character {
  slug: string;
  name: string;
  // Catatan: field tetap bernama `breathing` (agar perubahan di banyak file minimal),
  // tapi isinya = SIGNATURE JUTSU / teknik andalan karakter. Label di UI = "SIGNATURE JUTSU".
  breathing: string;
  rank: string;
  tagline: string;
  quote: string;
  buyerIdentity: string;
  designStory: string;
  colorPrimary: string;
  colorSecondary: string;
  colorAccent: string;
  colorBg: string;
  particleEffect: string;
}

export interface Product {
  id: string;
  name: string;
  type: "sneaker" | "sandal";
  price: number;
  originalPrice: number;
  stock: number;
  rating: number;
  reviewCount: number;
  sold: number;
  favoriteCount: number;
  // Untuk sneaker = slug karakter. Untuk sandal generic Naruto = "" (tidak terikat karakter).
  characterSlug: string;
}

export interface Review {
  id: string;
  text: string;
  reviewer: string;
  rating: number;
  characterSlug: string;
}

export const characters: Character[] = [
  {
    slug: "naruto",
    name: "Uzumaki Naruto",
    breathing: "Rasengan",
    rank: "Seventh Hokage",
    tagline: "Tidak pernah menyerah. Itu jalan ninjaku.",
    quote: "Aku tidak akan pernah menarik kata-kataku. Itulah jalan ninjaku.",
    buyerIdentity: "Untuk kamu yang jatuh berkali-kali, tapi selalu bangkit lagi.",
    designStory:
      "Oranye ikonik jumpsuit Naruto jadi nyawa desain — warna yang berani tampil dan pantang menyerah. Pusaran Uzumaki tercetak di lidah sepatu, aksen merah-emas Kurama (Kyuubi) menyala di insole sebagai simbol kekuatan dari dalam.",
    colorPrimary: "#F5751E",
    colorSecondary: "#1B3A6B",
    colorAccent: "#FFC107",
    colorBg: "#2A1605",
    particleEffect: "ember",
  },
  {
    slug: "sasuke",
    name: "Uchiha Sasuke",
    breathing: "Chidori",
    rank: "Last of the Uchiha",
    tagline: "Kekuatan lahir dari kesendirian.",
    quote: "Aku punya tujuan yang harus kucapai. Untuk itu, aku rela menjadi apa pun.",
    buyerIdentity: "Untuk kamu yang berjalan sendiri demi tujuan yang lebih besar.",
    designStory:
      "Biru tua dan hitam khas Uchiha membentuk siluet yang dingin dan tegas. Lambang kipas Uchiha tersemat di heel, aksen putih-biru Chidori menyalur di sepanjang sol — listrik yang menunggu untuk dilepaskan.",
    colorPrimary: "#3B4CCA",
    colorSecondary: "#2C2C54",
    colorAccent: "#6CC3E0",
    colorBg: "#0A0A1A",
    particleEffect: "lightning",
  },
  {
    slug: "sakura",
    name: "Haruno Sakura",
    breathing: "Medical Ninjutsu",
    rank: "Medical Kunoichi",
    tagline: "Tumbuh kuat — bukan untuk dilindungi.",
    quote: "Aku bukan lagi gadis yang hanya bisa menunggu di belakang punggung mereka.",
    buyerIdentity: "Untuk kamu yang berhenti menunggu dan mulai melindungi.",
    designStory:
      "Pink kelopak sakura yang lembut bertemu aksen hijau Byakugou (medical ninjutsu) — kekuatan yang tumbuh dari ketekunan. Lambang lingkaran Haruno menghiasi lidah sepatu, simbol tekad yang mekar di tengah tekanan.",
    colorPrimary: "#F06292",
    colorSecondary: "#C2185B",
    colorAccent: "#4CAF50",
    colorBg: "#3A0A1E",
    particleEffect: "petals",
  },
  {
    slug: "kakashi",
    name: "Hatake Kakashi",
    breathing: "Raikiri (Lightning Blade)",
    rank: "Copy Ninja",
    tagline: "Teman, di atas segala aturan.",
    quote:
      "Mereka yang melanggar aturan memang sampah. Tapi mereka yang meninggalkan temannya lebih hina dari sampah.",
    buyerIdentity: "Untuk kamu yang tenang di luar, tapi tak pernah meninggalkan teman.",
    designStory:
      "Silver metalik rambut Kakashi memberi kesan kalem namun tajam. Tekstur masker terbaca di upper, aksen biru-putih Raikiri membelah sol — petir yang terkendali di tangan sang Copy Ninja.",
    colorPrimary: "#B8C0CC",
    colorSecondary: "#2C3E50",
    colorAccent: "#5DADE2",
    colorBg: "#1A1F2B",
    particleEffect: "lightning",
  },
  {
    slug: "itachi",
    name: "Uchiha Itachi",
    breathing: "Amaterasu",
    rank: "Akatsuki Prodigy",
    tagline: "Damai yang ditebus dengan pengorbanan diam.",
    quote: "Yang sejati bukan kekuatannya, melainkan apa yang kau lindungi dengan kekuatan itu.",
    buyerIdentity: "Untuk kamu yang berkorban dalam diam demi orang yang kamu cintai.",
    designStory:
      "Merah-hitam Sharingan menjadi karakter utama desain ini. Motif awan merah Akatsuki tersebar di upper, aksen api hitam Amaterasu membara di sol — keindahan yang lahir dari pengorbanan paling sunyi.",
    colorPrimary: "#C0392B",
    colorSecondary: "#0A0A0A",
    colorAccent: "#E53935",
    colorBg: "#1A0505",
    particleEffect: "ember",
  },
];

export const products: Product[] = [
  // 5 sneakers — satu per karakter
  { id: "s-naruto", name: "Sneakers Naruto", type: "sneaker", price: 399000, originalPrice: 799000, stock: 1499, rating: 4.9, reviewCount: 142, sold: 268, favoriteCount: 1180, characterSlug: "naruto" },
  { id: "s-sasuke", name: "Sneakers Sasuke", type: "sneaker", price: 399000, originalPrice: 799000, stock: 1203, rating: 4.9, reviewCount: 118, sold: 214, favoriteCount: 1020, characterSlug: "sasuke" },
  { id: "s-sakura", name: "Sneakers Sakura", type: "sneaker", price: 399000, originalPrice: 799000, stock: 864, rating: 4.9, reviewCount: 54, sold: 96, favoriteCount: 540, characterSlug: "sakura" },
  { id: "s-kakashi", name: "Sneakers Kakashi", type: "sneaker", price: 399000, originalPrice: 799000, stock: 742, rating: 4.9, reviewCount: 61, sold: 103, favoriteCount: 612, characterSlug: "kakashi" },
  { id: "s-itachi", name: "Sneakers Itachi", type: "sneaker", price: 399000, originalPrice: 799000, stock: 689, rating: 4.9, reviewCount: 77, sold: 131, favoriteCount: 880, characterSlug: "itachi" },
  // 2 sandal generic (TIDAK terikat karakter) — characterSlug kosong, slug gambar: konoha / logo
  { id: "sandal-konoha", name: "Sandal Konohagakure", type: "sandal", price: 199000, originalPrice: 199000, stock: 1340, rating: 4.9, reviewCount: 0, sold: 0, favoriteCount: 0, characterSlug: "" },
  { id: "sandal-logo", name: "Sandal Logo Naruto", type: "sandal", price: 199000, originalPrice: 199000, stock: 1280, rating: 4.9, reviewCount: 0, sold: 0, favoriteCount: 0, characterSlug: "" },
];

// PLACEHOLDER reviews bertema Naruto. Ganti dengan review asli konsumen saat tersedia.
// `characterSlug` wajib salah satu slug karakter Naruto. Rating tetap 5 (overall 4.9 di UI).
export const reviews: (Review & { character: Character })[] = [
  // Naruto
  { id: "r1", text: "Oranye-nya bold banget, persis jaket Naruto! Bahan dan jahitannya rapi, bangga ini produk lokal.", reviewer: "rizky_uzumaki", rating: 5, characterSlug: "naruto", character: characters[0] },
  { id: "r2", text: "Box premium, bonusnya banyak. Anak saya fans Naruto langsung happy banget pas dibuka.", reviewer: "d*****a", rating: 5, characterSlug: "naruto", character: characters[0] },
  { id: "r3", text: "Nyaman dipakai harian, detail pusaran Uzumaki-nya niat. Worth it banget!", reviewer: "fajar.m", rating: 5, characterSlug: "naruto", character: characters[0] },
  { id: "r4", text: "Dattebayo! Sepatunya kelas, sampai cepat dan packing aman. Recommended seller.", reviewer: "k*****o", rating: 5, characterSlug: "naruto", character: characters[0] },
  { id: "r5", text: "Udah langganan Johnson, kualitas selalu terbaik. Collab Naruto ini juara sih.", reviewer: "asangel13", rating: 5, characterSlug: "naruto", character: characters[0] },

  // Sasuke
  { id: "r6", text: "Biru-hitam Uchiha-nya elegan, cocok dipadu outfit apa aja. Premium feel.", reviewer: "andi_uchiha", rating: 5, characterSlug: "sasuke", character: characters[1] },
  { id: "r7", text: "Detail lambang kipas Uchiha keren parah. Sasuke fans wajib koleksi!", reviewer: "s*****r", rating: 5, characterSlug: "sasuke", character: characters[1] },
  { id: "r8", text: "Warna sesuai gambar, sol empuk dan ringan. Ga nyesel beli di sini.", reviewer: "bagas.p", rating: 5, characterSlug: "sasuke", character: characters[1] },
  { id: "r9", text: "Minimalis tapi gagah. Jahitan 3 lapisnya kerasa kuat banget.", reviewer: "y*****a", rating: 5, characterSlug: "sasuke", character: characters[1] },

  // Sakura
  { id: "r10", text: "Pink-nya cantik nggak norak, aksen hijaunya manis. Suka banget!", reviewer: "sinta.r", rating: 5, characterSlug: "sakura", character: characters[2] },
  { id: "r11", text: "Buat cewek yang suka tampil beda, ini pas. Nyaman dan ringan dipakai.", reviewer: "n*****a", rating: 5, characterSlug: "sakura", character: characters[2] },
  { id: "r12", text: "Packaging aman, sepatunya sesuai ekspektasi. Makasih seller!", reviewer: "dina.k", rating: 5, characterSlug: "sakura", character: characters[2] },
  { id: "r13", text: "Sakura makin keren di sepatu ini, kualitasnya oke punya.", reviewer: "p*****i", rating: 5, characterSlug: "sakura", character: characters[2] },

  // Kakashi
  { id: "r14", text: "Silver-nya clean dan premium. Berasa banget aura Kakashi-sensei.", reviewer: "hendra_w", rating: 5, characterSlug: "kakashi", character: characters[3] },
  { id: "r15", text: "Aksen petir Raikiri di sol detail banget. Mantap, sesuai harganya!", reviewer: "m*****2", rating: 5, characterSlug: "kakashi", character: characters[3] },
  { id: "r16", text: "Nyaman dipakai kerja seharian, awet. Best collab tahun ini.", reviewer: "erick.joe", rating: 5, characterSlug: "kakashi", character: characters[3] },
  { id: "r17", text: "Desain kalem tapi standout. Banyak yang nanya beli di mana.", reviewer: "w*****e", rating: 5, characterSlug: "kakashi", character: characters[3] },

  // Itachi
  { id: "r18", text: "Merah-hitam Sharingan-nya gagah, motif awan Akatsuki niat banget detailnya.", reviewer: "dandri.s", rating: 5, characterSlug: "itachi", character: characters[4] },
  { id: "r19", text: "Speechless, sebagus ini sepatunya. Itachi fans pasti langsung jatuh cinta.", reviewer: "a*****k", rating: 5, characterSlug: "itachi", character: characters[4] },
  { id: "r20", text: "Kualitas premium, sampai cepat, detailnya juara. Recommended banget!", reviewer: "umira.h", rating: 5, characterSlug: "itachi", character: characters[4] },
  { id: "r21", text: "Sepatu paling keren yang pernah aku punya. Worth every rupiah.", reviewer: "_*****k", rating: 5, characterSlug: "itachi", character: characters[4] },
];

export function getCharacter(slug: string): Character | undefined {
  return characters.find((c) => c.slug === slug);
}

export function getSneaker(slug: string): Product | undefined {
  return products.find((p) => p.type === "sneaker" && p.characterSlug === slug);
}

// Naruto tidak punya sandal per-karakter — kedua sandal bersifat generic.
export function getSandals(): Product[] {
  return products.filter((p) => p.type === "sandal");
}

export function getCharacterReviews(slug: string): (Review & { character: Character })[] {
  return reviews.filter((r) => r.characterSlug === slug);
}

// Jumlah foto DETAIL (selain cover) per karakter di /public/images/catalog/<slug>/.
// Sumber: folder cover/<slug>/ (cover + foto katalog satu/dua/tiga/...).
const CATALOG_DETAIL_COUNT: Record<string, number> = {
  naruto: 6,
  sasuke: 4,
  sakura: 5,
  kakashi: 5,
  itachi: 5,
};

/** Daftar foto katalog produk: [cover, 1, 2, ...] untuk galeri di halaman karakter. */
export function getCatalogImages(slug: string): string[] {
  const n = CATALOG_DETAIL_COUNT[slug] ?? 0;
  const imgs = [`/images/catalog/${slug}/cover.webp`];
  for (let i = 1; i <= n; i++) imgs.push(`/images/catalog/${slug}/${i}.webp`);
  return imgs;
}
