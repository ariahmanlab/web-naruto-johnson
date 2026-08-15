import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BundleList from "@/components/BundleList";

export const metadata: Metadata = {
  title: "Bundle Promo — Johnson × Naruto Shippuden | Hemat sampai 25%",
  description:
    "Promo bundle eksklusif Johnson × Naruto Shippuden. Team 7, Uchiha Brothers, Rivals, dan Buy Any 2 Shinobi. Hemat sampai Rp 396.000.",
};

export default function BundlesPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-bg-primary pt-24 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block border border-accent-red text-accent-red text-xs font-bold uppercase tracking-[3px] px-4 py-1.5 rounded mb-6">
              EXCLUSIVE BUNDLES
            </span>
            <h1 className="font-display text-4xl md:text-6xl text-text-primary tracking-[3px] mb-4">
              BUNDLE &amp; SAVE
            </h1>
            <p className="text-text-secondary text-base max-w-xl mx-auto">
              Pilih bundle yang sesuai dengan jalan ninjamu. Hemat lebih banyak, koleksi lebih lengkap.
            </p>
          </div>

          <BundleList />
        </div>
      </main>
      <Footer />
    </>
  );
}
