import type { Metadata } from "next";
import { Bebas_Neue, Inter, Noto_Serif_JP } from "next/font/google";
import "./globals.css";
import MetaPixel from "@/components/MetaPixel";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const notoSerifJP = Noto_Serif_JP({
  weight: ["400", "700"],
  variable: "--font-noto-serif-jp",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Johnson × Naruto Shippuden — Shinobi Collection | Official Licensed Sneakers",
  description:
    "Koleksi sneakers resmi Johnson × Naruto Shippuden. 5 karakter: Naruto, Sasuke, Sakura, Kakashi, Itachi. Limited edition, official licensed.",
  keywords:
    "sepatu naruto, sneakers anime naruto, johnson naruto, sepatu sasuke, sepatu kakashi, sepatu itachi, sandal konoha, naruto shippuden shoes",
  openGraph: {
    title: "Johnson × Naruto Shippuden — Shinobi Collection",
    description:
      "5 Shinobi. 1 Way of the Ninja. Official Licensed Sneakers.",
    locale: "id_ID",
    type: "website",
  },
  // TODO: Isi kode verifikasi domain Naruto saat tersedia (jangan pakai kode Demon Slayer lama).
  // verification: {
  //   other: {
  //     "facebook-domain-verification": "GANTI_DENGAN_KODE_DOMAIN_NARUTO",
  //   },
  // },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${bebasNeue.variable} ${inter.variable} ${notoSerifJP.variable}`}
    >
      <body className="min-h-screen bg-bg-primary text-text-primary antialiased">
        <MetaPixel />
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
