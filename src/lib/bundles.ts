export interface BundleItem {
  // Untuk sneaker: slug karakter (naruto/sasuke/sakura/kakashi/itachi).
  // Untuk sandal generic: "konoha" / "logo" (dipakai juga untuk path gambar /images/sandals/<slug>.webp).
  slug: string;
  type: "sneaker" | "sandal";
}

export interface BundleData {
  id: string;
  tier: number;
  tierLabel: string;
  name: string;
  subtitle: string;
  items: BundleItem[];
  originalPrice: number;
  price: number;
  savings: number;
  discount: string;
  story: string;
  highlight?: string;
  /** Sembunyikan bundle dari tampilan (harga belum ditentukan). Set false saat harga siap. */
  hidden?: boolean;
}

/** Nama tampilan item bundle (menangani sandal generic non-karakter). */
export function getBundleItemName(item: BundleItem): string {
  if (item.type === "sandal") {
    if (item.slug === "konoha") return "Sandal Konohagakure";
    if (item.slug === "logo") return "Sandal Logo Naruto";
    return `Sandal ${item.slug.charAt(0).toUpperCase() + item.slug.slice(1)}`;
  }
  return `Sneakers ${item.slug.charAt(0).toUpperCase() + item.slug.slice(1)}`;
}

export const BUNDLES: BundleData[] = [
  // TIER 1 — NARRATIVE-DRIVEN
  {
    id: "team-7",
    tier: 1,
    tierLabel: "NARRATIVE-DRIVEN",
    name: "TEAM 7",
    subtitle: "Naruto + Sasuke + Sakura + Kakashi",
    items: [
      { slug: "naruto", type: "sneaker" },
      { slug: "sasuke", type: "sneaker" },
      { slug: "sakura", type: "sneaker" },
      { slug: "kakashi", type: "sneaker" },
    ],
    originalPrice: 1596000,
    price: 1200000,
    savings: 396000,
    discount: "25%",
    story: "Satu tim, satu ikatan. Naruto, Sasuke, Sakura, dan Kakashi-sensei — empat shinobi yang tumbuh bersama. Untuk kolektor hardcore dan squad cosplay yang tampil kompak.",
    highlight: "BEST VALUE",
  },
  {
    id: "uchiha-brothers",
    tier: 1,
    tierLabel: "NARRATIVE-DRIVEN",
    name: "UCHIHA BROTHERS",
    subtitle: "Sasuke + Itachi",
    items: [
      { slug: "sasuke", type: "sneaker" },
      { slug: "itachi", type: "sneaker" },
    ],
    originalPrice: 798000,
    price: 700000,
    savings: 98000,
    discount: "12%",
    story: "Dua saudara, satu takdir. Kebencian yang berubah jadi pengertian. Duo Uchiha untuk kamu yang paham arti pengorbanan sejati.",
  },
  {
    id: "all-5-shinobi",
    tier: 1,
    tierLabel: "NARRATIVE-DRIVEN",
    name: "ALL 5 SHINOBI",
    subtitle: "Kelima Sneakers",
    items: [
      { slug: "naruto", type: "sneaker" },
      { slug: "sasuke", type: "sneaker" },
      { slug: "sakura", type: "sneaker" },
      { slug: "kakashi", type: "sneaker" },
      { slug: "itachi", type: "sneaker" },
    ],
    originalPrice: 1995000, // 5 × Rp399.000
    // HIDDEN: harga 5 sepatu belum ditentukan user → bundle disembunyikan.
    // Saat harga siap: set price/savings/discount lalu hidden: false.
    price: 1995000,
    savings: 0,
    discount: "0%",
    story: "Lengkap! Kelima shinobi legendaris dalam satu koleksi. Naruto, Sasuke, Sakura, Kakashi, dan Itachi — the ultimate ninja rack.",
    highlight: "ULTIMATE",
    hidden: true,
  },

  // TIER 2 — NINJA STARTER (sneaker + sandal)
  {
    id: "ninja-starter",
    tier: 2,
    tierLabel: "NINJA STARTER",
    name: "NINJA STARTER",
    subtitle: "Sneakers Naruto + Sandal Konohagakure",
    items: [
      { slug: "naruto", type: "sneaker" },
      { slug: "konoha", type: "sandal" },
    ],
    originalPrice: 598000, // Rp399.000 + Rp199.000
    // HIDDEN: harga belum ditentukan user (saran: Rp549.000). Set hidden: false saat siap.
    price: 598000,
    savings: 0,
    discount: "0%",
    story: "Mulai perjalanan ninjamu. Sneakers untuk tampil, sandal Konoha untuk harian — satu paket, dua mood. Convention-ready dari pagi sampai malam.",
    hidden: true,
  },

  // TIER 3 — EXCLUSIVE COMBO
  {
    id: "rivals",
    tier: 3,
    tierLabel: "EXCLUSIVE COMBO",
    name: "RIVALS",
    subtitle: "Naruto + Sasuke",
    items: [
      { slug: "naruto", type: "sneaker" },
      { slug: "sasuke", type: "sneaker" },
    ],
    originalPrice: 798000,
    price: 700000,
    savings: 98000,
    discount: "12%",
    story: "Sahabat sekaligus rival abadi. Tekad bertemu ambisi. Dua sisi yang saling mendorong jadi lebih kuat — kombinasi paling ikonik di dunia shinobi.",
    highlight: "HOT DEAL",
  },

  // TIER 4 — FREEDOM PICK (pilih bebas 2 sneaker)
  {
    id: "pick-any-2",
    tier: 4,
    tierLabel: "FREEDOM PICK",
    name: "BUY ANY 2 SHINOBI",
    subtitle: "Pilih sendiri 2 karakter favoritmu",
    items: [
      { slug: "naruto", type: "sneaker" },
      { slug: "sasuke", type: "sneaker" },
      { slug: "sakura", type: "sneaker" },
      { slug: "kakashi", type: "sneaker" },
      { slug: "itachi", type: "sneaker" },
    ],
    originalPrice: 798000,
    price: 700000,
    savings: 98000,
    discount: "12%",
    story: "Kamu yang pilih, kamu yang tentukan jalan ninjamu. Kombinasi apa saja — 2 karakter, 1 harga spesial.",
    highlight: "SAVE 12%",
  },

  // TIER 5 — SANDAL PACK
  {
    id: "sandal-pack",
    tier: 5,
    tierLabel: "SANDAL PACK",
    name: "SANDAL PACK",
    subtitle: "Konohagakure + Logo Naruto",
    items: [
      { slug: "konoha", type: "sandal" },
      { slug: "logo", type: "sandal" },
    ],
    originalPrice: 398000, // 2 × Rp199.000
    // HIDDEN: harga belum ditentukan user (saran: Rp350.000). Set hidden: false saat siap.
    price: 398000,
    savings: 0,
    discount: "0%",
    story: "Dua sandal ikonik untuk harianmu. Lambang Desa Daun dan pusaran Uzumaki — pakai gantian dari pagi sampai malam.",
    highlight: "SAVE 20%",
    hidden: true,
  },
];

export function getBundleWaMessage(bundle: BundleData): string {
  const itemList = bundle.items.map(getBundleItemName).join(" + ");

  return `Halo kak, saya mau order *Bundle ${bundle.name}* 🍥\n\nIsi: ${itemList}\nHarga bundle: Rp ${bundle.price.toLocaleString("id-ID")}\n(hemat Rp ${bundle.savings.toLocaleString("id-ID")})\n\nMohon info ketersediaan size & cara pembayarannya ya kak 🙏`;
}
