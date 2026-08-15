import { characters, products, reviews } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/sections/HeroSection";
import CharacterSelect from "@/components/sections/CharacterSelect";
import ProductStrip from "@/components/sections/ProductStrip";
import SandalShowcase from "@/components/sections/SandalShowcase";
import PackageSection from "@/components/sections/PackageSection";
import SocialProof from "@/components/sections/SocialProof";
import UrgencyCounter from "@/components/sections/UrgencyCounter";
import BundleTeaser from "@/components/sections/BundleTeaser";
import SizeChartSection from "@/components/sections/SizeChartSection";
import FAQSection from "@/components/sections/FAQSection";
import QuizTeaser from "@/components/sections/QuizTeaser";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <CharacterSelect characters={characters} />
        <ProductStrip products={products} />
        <SandalShowcase />
        <PackageSection />
        <SocialProof reviews={reviews} />
        <SizeChartSection />
        <BundleTeaser />
        <UrgencyCounter />
        <FAQSection />
        <QuizTeaser />
      </main>
      <Footer />
    </>
  );
}
