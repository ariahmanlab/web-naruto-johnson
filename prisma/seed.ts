import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  // Clean existing data
  await prisma.review.deleteMany();
  await prisma.product.deleteMany();
  await prisma.bundle.deleteMany();
  await prisma.quizResult.deleteMany();
  await prisma.character.deleteMany();

  // Create Characters
  const tanjiro = await prisma.character.create({
    data: {
      slug: "tanjiro",
      name: "Kamado Tanjiro",
      breathing: "Sun Breathing",
      rank: "Lead Demon Slayer",
      tagline: "The flame that never dies.",
      quote: "Aku akan menjadi pelindung. Bukan dengan kebencian - dengan tekad.",
      buyerIdentity: "Untuk kamu yang carry weight tapi tidak pernah break.",
      designStory: "Pola Ichimatsu (checker) hijau-hitam diadaptasi langsung dari haori Tanjiro - pola tradisional Jepang yang menyimbolkan keberlanjutan dan harmoni. Aksen merah Hinokami (Sun Breathing) di insole - kekuatan dari warisan keluarga.",
      colorPrimary: "#1B7A4E",
      colorSecondary: "#1A1A1A",
      colorAccent: "#C41E3A",
      colorBg: "#0D3B25",
      particleEffect: "ember",
    },
  });

  const nezuko = await prisma.character.create({
    data: {
      slug: "nezuko",
      name: "Kamado Nezuko",
      breathing: "Demon Form",
      rank: "Princess of the Night",
      tagline: "Strong enough to protect. Gentle enough to love.",
      quote: "Aku akan tetap menjadi diriku - apapun yang dunia katakan tentangku.",
      buyerIdentity: "Untuk perempuan yang melawan label tanpa harus berteriak.",
      designStory: "Color palette dari kimono ikonik Nezuko - pink cherry blossom simbol kekuatan feminin yang bermekar di tengah penderitaan. Aksen hijau muda bambu - simbol kontrol diri.",
      colorPrimary: "#E8739A",
      colorSecondary: "#8FBC8F",
      colorAccent: "#FFF5E1",
      colorBg: "#4A1528",
      particleEffect: "petals",
    },
  });

  const inosuke = await prisma.character.create({
    data: {
      slug: "inosuke",
      name: "Hashibira Inosuke",
      breathing: "Beast Breathing",
      rank: "Wild Card",
      tagline: "Untamed. Unbroken. Unstoppable.",
      quote: "Aturan? Aku tidak tahu apa itu. Aku hanya tahu - bertarung sampai akhir.",
      buyerIdentity: "Untuk kamu yang rough around the edges dan bangga akan itu.",
      designStory: "Color palette dari langit bebas - biru muda kebebasan tanpa batas, putih naluri murni yang tidak terkontaminasi. Aksen coklat boar mask - identitas wild yang tidak dia tinggalkan.",
      colorPrimary: "#6CC3E0",
      colorSecondary: "#F5F5F5",
      colorAccent: "#8B6914",
      colorBg: "#0A1929",
      particleEffect: "wind",
    },
  });

  const zenitsu = await prisma.character.create({
    data: {
      slug: "zenitsu",
      name: "Agatsuma Zenitsu",
      breathing: "Thunder Breathing",
      rank: "Hidden Genius",
      tagline: "Quiet on the outside. Lightning within.",
      quote: "Aku takut. Tapi saat tiba waktunya - aku tidak akan mundur.",
      buyerIdentity: "Untuk kamu yang quiet di luar tapi kuat di dalam.",
      designStory: "Color palette dari Thunder Breathing - kuning lightning kecepatan murni, hitam lapisan luar yang tampak lemah. Pola zigzag petir di sol - jejak yang dia tinggalkan saat Godspeed aktif.",
      colorPrimary: "#F5C518",
      colorSecondary: "#0A0A0A",
      colorAccent: "#FFFFF0",
      colorBg: "#332B00",
      particleEffect: "lightning",
    },
  });

  // Create Sneakers
  const shopeeBase = "https://shopee.co.id/product/140948606";
  await prisma.product.createMany({
    data: [
      { name: "Sneakers Tanjiro", type: "sneaker", price: 499000, stock: 1399, rating: 5.0, reviewCount: 137, sold: 256, favoriteCount: 1100, shopeeLink: `${shopeeBase}/TANJIRO`, characterId: tanjiro.id },
      { name: "Sneakers Nezuko", type: "sneaker", price: 499000, stock: 1121, rating: 5.0, reviewCount: 38, sold: 102, favoriteCount: 1000, shopeeLink: `${shopeeBase}/NEZUKO`, characterId: nezuko.id },
      { name: "Sneakers Inosuke", type: "sneaker", price: 499000, stock: 418, rating: 5.0, reviewCount: 25, sold: 52, favoriteCount: 383, shopeeLink: `${shopeeBase}/INOSUKE`, characterId: inosuke.id },
      { name: "Sneakers Zenitsu", type: "sneaker", price: 499000, stock: 785, rating: 5.0, reviewCount: 17, sold: 27, favoriteCount: 320, shopeeLink: `${shopeeBase}/ZENITSU`, characterId: zenitsu.id },
    ],
  });

  // Create Sandals
  await prisma.product.createMany({
    data: [
      { name: "Sandal Tanjiro Black", type: "sandal", price: 199000, stock: 1227, shopeeLink: `${shopeeBase}/TANJIRO-SANDAL`, sandalCharId: tanjiro.id },
      { name: "Sandal Nezuko White", type: "sandal", price: 199000, stock: 1187, shopeeLink: `${shopeeBase}/NEZUKO-SANDAL`, sandalCharId: nezuko.id },
      { name: "Sandal Inosuke White", type: "sandal", price: 199000, stock: 594, shopeeLink: `${shopeeBase}/INOSUKE-SANDAL`, sandalCharId: inosuke.id },
      { name: "Sandal Zenitsu Black", type: "sandal", price: 199000, stock: 781, shopeeLink: `${shopeeBase}/ZENITSU-SANDAL`, sandalCharId: zenitsu.id },
    ],
  });

  // Create Bundles
  await prisma.bundle.createMany({
    data: [
      { name: "Brother & Sister", items: "Sneakers Tanjiro + Sneakers Nezuko", price: 879000, savings: 119000, story: "The bond that defies the demons" },
      { name: "Cosplay-Ready Tanjiro", items: "Sneakers Tanjiro + Sandal Tanjiro Black", price: 599000, savings: 100000, story: "Wear it to the convention" },
      { name: "Cosplay-Ready Nezuko", items: "Sneakers Nezuko + Sandal Nezuko White", price: 599000, savings: 100000, story: "Pink-coded power complete" },
      { name: "Slayer Squad", items: "4 Sneakers karakter", price: 1699000, savings: 297000, story: "Demon Slayer Corps united" },
      { name: "Hashira Complete", items: "4 Sneakers + 4 Sandal", price: 2799000, savings: 593000, story: "Ultimate collector edition" },
    ],
  });

  // Create Reviews
  await prisma.review.createMany({
    data: [
      { text: "Detail Hinokami di insole gila banget. Box-nya premium!", reviewer: "Rizky A.", rating: 5, characterId: tanjiro.id },
      { text: "Buat daily wear juga keren, ga cuma buat koleksi. Jahitannya rapi banget.", reviewer: "Fajar M.", rating: 5, characterId: tanjiro.id },
      { text: "Warna pink-nya cantik, gak girly norak. Packaging-nya worth it banget.", reviewer: "Sinta R.", rating: 5, characterId: nezuko.id },
      { text: "Beliin buat adek, dia sampe nangis seneng. Best gift ever!", reviewer: "Dina K.", rating: 5, characterId: nezuko.id },
      { text: "Warna birunya fresh banget, beda dari collab lain. Outsole-nya grip banget.", reviewer: "Andi P.", rating: 5, characterId: inosuke.id },
      { text: "Inosuke emang paling underrated, tapi sepatunya paling standout!", reviewer: "Budi S.", rating: 5, characterId: inosuke.id },
      { text: "Warna kuningnya bold banget! Zenitsu underrated tapi sepatunya juara.", reviewer: "Hendra W.", rating: 5, characterId: zenitsu.id },
      { text: "Pola petir di sol keren parah. Detail-nya niat banget.", reviewer: "Yoga T.", rating: 5, characterId: zenitsu.id },
    ],
  });

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
