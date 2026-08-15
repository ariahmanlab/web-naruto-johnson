export function formatPrice(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function getCharacterColor(slug: string): string {
  const colors: Record<string, string> = {
    naruto: "#F5751E",
    sasuke: "#3B4CCA",
    sakura: "#F06292",
    kakashi: "#B8C0CC",
    itachi: "#C0392B",
  };
  return colors[slug] || "#FFFFFF";
}

export function getCharacterBg(slug: string): string {
  const bgs: Record<string, string> = {
    naruto: "#2A1605",
    sasuke: "#0A0A1A",
    sakura: "#3A0A1E",
    kakashi: "#1A1F2B",
    itachi: "#1A0505",
  };
  return bgs[slug] || "#0A0A0A";
}

export interface SizeRow {
  size: string;
  cm: string;
}

export const SIZE_CHART_SNEAKER: SizeRow[] = [
  { size: "36", cm: "24" },
  { size: "37", cm: "24,2" },
  { size: "38", cm: "24,5" },
  { size: "39", cm: "25" },
  { size: "40S", cm: "26" },
  { size: "40L", cm: "27,5" },
  { size: "41", cm: "28" },
  { size: "42", cm: "28,5" },
  { size: "43", cm: "29" },
  { size: "44", cm: "29,5" },
  { size: "45", cm: "30" },
];

export const SIZE_CHART_SANDAL: SizeRow[] = [
  { size: "37", cm: "24" },
  { size: "38", cm: "24,5" },
  { size: "39", cm: "25" },
  { size: "40", cm: "26" },
  { size: "41", cm: "27" },
  { size: "42", cm: "27,5" },
  { size: "43", cm: "28" },
  { size: "44", cm: "28,5" },
];

// Keep backward compat alias
export const SIZE_CHART = SIZE_CHART_SNEAKER;

export const WHATSAPP_NUMBER = "6285797977721";
export const WHATSAPP_LINK = "https://wa.me/6285797977721";

export function getWhatsAppOrder(productName: string, characterSlug: string): string {
  const messages: Record<string, string> = {
    naruto: `Halo kak, saya mau order *${productName}* 🍥\n\nSaya pilih Naruto karena tekad pantang menyerahnya — itu jalan ninjaku!\n\nMohon info ketersediaan size & cara pembayarannya ya kak 🙏`,
    sasuke: `Halo kak, saya mau order *${productName}* ⚡\n\nSaya pilih Sasuke karena kekuatan dan ketenangannya!\n\nMohon info ketersediaan size & cara pembayarannya ya kak 🙏`,
    sakura: `Halo kak, saya mau order *${productName}* 🌸\n\nSaya pilih Sakura karena kekuatannya yang terus tumbuh!\n\nMohon info ketersediaan size & cara pembayarannya ya kak 🙏`,
    kakashi: `Halo kak, saya mau order *${productName}* 🐺\n\nSaya pilih Kakashi karena setia kawan di atas segala aturan!\n\nMohon info ketersediaan size & cara pembayarannya ya kak 🙏`,
    itachi: `Halo kak, saya mau order *${productName}* 🔥\n\nSaya pilih Itachi karena pengorbanan diam-diamnya demi damai!\n\nMohon info ketersediaan size & cara pembayarannya ya kak 🙏`,
  };
  return `${WHATSAPP_LINK}?text=${encodeURIComponent(messages[characterSlug] || messages.naruto)}`;
}
