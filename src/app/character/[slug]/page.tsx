import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";
import { characters, getCharacter, getSneaker, getCatalogImages } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";
import BreathingParticles from "@/components/BreathingParticles";
import ProductOrderFlow from "@/components/ProductOrderFlow";
import ProductGallery from "@/components/ProductGallery";
import QuoteBlock from "@/components/QuoteBlock";
import GuaranteeBadges from "@/components/GuaranteeBadges";
import PackageChecklist from "@/components/PackageChecklist";
import SizeChart from "@/components/SizeChart";
import ScrollReveal from "@/components/ScrollReveal";

export function generateStaticParams() {
  return characters.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const character = getCharacter(slug);
  if (!character) return {};
  return {
    title: `${character.name} — ${character.breathing} | Johnson × Naruto Shippuden`,
    description: `${character.tagline}. ${character.buyerIdentity}`,
  };
}

export default async function CharacterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const character = getCharacter(slug);
  if (!character) notFound();

  const sneaker = getSneaker(slug);
  const otherCharacters = characters.filter((c) => c.slug !== slug);

  return (
    <>
      <Navbar />
      <main>
        {/* SECTION 1: Character Splash */}
        <section
          className="relative h-screen flex items-center overflow-hidden"
          style={{
            background: `linear-gradient(135deg, #FFFFFF 0%, ${character.colorPrimary}14 55%, ${character.colorPrimary}26 100%)`,
          }}
        >
          <BreathingParticles
            type={character.particleEffect as "ember" | "petals" | "wind" | "lightning"}
            color={character.colorPrimary}
          />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex items-center">
            {/* Left: Text content */}
            <div className="max-w-xl md:w-1/2">
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-text-primary tracking-[3px] mb-3">
                {character.name}
              </h1>
              <p className="text-sm uppercase tracking-[3px] mb-8">
                <span className="text-text-muted">SIGNATURE JUTSU · </span>
                <span style={{ color: character.colorPrimary }}>
                  {character.breathing}
                </span>
              </p>
              <QuoteBlock quote={character.quote} color="#FFD700" />
              <p className="text-text-muted text-sm mt-8 italic">
                {character.buyerIdentity}
              </p>

              {/* Cover image (product shot) */}
              <div className="mt-10 relative w-[280px] h-[280px] md:w-[320px] md:h-[320px]">
                <Image
                  src={`/images/covers/${slug}.webp`}
                  alt={`${character.name} Sneaker`}
                  fill
                  priority
                  className="object-contain rounded-xl"
                  sizes="(max-width: 768px) 280px, 320px"
                />
              </div>
            </div>

            {/* Right: Character illustration with float animation */}
            <div className="hidden md:block absolute right-6 lg:right-12 bottom-0 w-[380px] h-[560px] lg:w-[440px] lg:h-[640px] animate-float">
              <Image
                src={`/images/characters/${slug}.webp`}
                alt={character.name}
                fill
                priority
                className="object-contain object-bottom drop-shadow-[0_0_60px_rgba(0,0,0,0.7)]"
                sizes="(max-width: 1024px) 380px, 440px"
              />
              {/* Glow effect behind character */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] h-[100px] rounded-full blur-3xl opacity-30"
                style={{ backgroundColor: character.colorPrimary }}
              />
            </div>

            {/* Mobile: character as large background watermark */}
            <div className="md:hidden absolute right-[-60px] -bottom-[80px] w-[420px] h-[650px] opacity-15 pointer-events-none">
              <Image
                src={`/images/characters/${slug}.webp`}
                alt=""
                fill
                className="object-contain object-bottom"
                sizes="420px"
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

        {/* SECTION 2: Design Story */}
        <section className="bg-bg-primary py-20 px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <ProductGallery
                images={getCatalogImages(slug)}
                alt={sneaker?.name || character.name}
                color={character.colorPrimary}
              />
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div>
                <p className="text-accent-red text-xs font-bold uppercase tracking-[3px] mb-4">
                  DESIGN STORY
                </p>
                <p className="text-text-secondary text-base leading-relaxed mb-8">
                  {character.designStory}
                </p>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-text-muted">Upper</span>
                    <span className="text-text-secondary">
                      Premium synthetic leather
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-text-muted">Insole</span>
                    <span className="text-text-secondary">
                      Johnson Comfort Foam
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-text-muted">Outsole</span>
                    <span className="text-text-secondary">
                      Rubber vulcanized
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-text-muted">Stitching</span>
                    <span className="text-text-secondary">
                      Triple stitched, jahit 3 lapis
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* SECTION 3: Product Cards */}
        <section className="bg-bg-primary py-20 px-6">
          <div className="max-w-6xl mx-auto space-y-8">
            {/* === SNEAKER — Main Product (2-column layout) === */}
            {sneaker && (
              <ScrollReveal>
                <div className="bg-bg-primary rounded-xl border border-border overflow-hidden">
                  <div className="grid md:grid-cols-2">
                    {/* Left: Image */}
                    <div className="p-8 flex flex-col">
                      <div className="flex items-center gap-2 mb-6">
                        <span className="text-accent-red text-[10px] font-bold uppercase tracking-wider border border-accent-red/30 px-2 py-1 rounded">
                          OFFICIAL LICENSED
                        </span>
                        <span className="text-text-muted text-[10px] uppercase tracking-wider border border-border px-2 py-1 rounded">
                          OFFICIALLY LICENSED. OFFICIALLY RARE.
                        </span>
                      </div>
                      <div
                        className="aspect-square bg-bg-elevated rounded-lg border border-border overflow-hidden flex-1 relative"
                        style={{ borderColor: `${character.colorPrimary}30` }}
                      >
                        <Image
                          src={`/images/onfeet/${slug}.webp`}
                          alt={sneaker.name}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                    </div>

                    {/* Right: Info */}
                    <div className="p-8 md:border-l border-border flex flex-col justify-between">
                      <div>
                        <h3 className="font-display text-3xl text-text-primary tracking-wider mb-1">
                          {sneaker.name}
                        </h3>
                        <p
                          className="text-xs uppercase tracking-[2px] mb-6"
                          style={{ color: character.colorPrimary }}
                        >
                          {character.breathing}
                        </p>

                        {/* Price */}
                        <div className="flex items-baseline gap-3 mb-2">
                          <span className="text-3xl font-bold text-text-primary">
                            {formatPrice(sneaker.price)}
                          </span>
                          <span className="text-text-muted text-sm line-through">
                            {formatPrice(sneaker.originalPrice)}
                          </span>
                          <span className="text-accent-red text-xs font-bold">
                            -{Math.round((1 - sneaker.price / sneaker.originalPrice) * 100)}%
                          </span>
                        </div>

                        {/* Size selector + Order flow */}
                        <ProductOrderFlow
                          productName={sneaker.name}
                          productType="sneaker"
                          characterSlug={slug}
                          color={character.colorPrimary}
                          price={sneaker.price}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Size Chart */}
                  <div className="border-t border-border p-8">
                    <SizeChart />
                  </div>

                  {/* Bottom strip: Package + Guarantee */}
                  <div className="border-t border-border grid md:grid-cols-2">
                    <div className="p-8 md:border-r border-border">
                      <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-4">
                        Package Include
                      </p>
                      <PackageChecklist />
                    </div>
                    <div className="p-8">
                      <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-4">
                        Guarantee
                      </p>
                      <GuaranteeBadges />
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            )}

            {/* === SANDAL — Generic CTA (sandal Naruto tidak terikat karakter) === */}
            <ScrollReveal delay={200}>
              <div
                className="bg-bg-primary rounded-xl border border-border overflow-hidden p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
                style={{ borderColor: `${character.colorPrimary}20` }}
              >
                <div className="flex-1">
                  <p
                    className="text-[10px] uppercase tracking-[2px] mb-1"
                    style={{ color: character.colorPrimary }}
                  >
                    COMPLETE YOUR NINJA SET
                  </p>
                  <h3 className="font-display text-2xl text-text-primary tracking-wider mb-1">
                    Lengkapi dengan Sandal Shinobi
                  </h3>
                  <p className="text-text-muted text-sm">
                    Sandal Konohagakure &amp; Sandal Logo Naruto — mulai Rp 199.000, pas untuk harian.
                  </p>
                </div>
                <Link
                  href="/#sandals"
                  className="shrink-0 inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg font-bold text-sm tracking-wide border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-text-primary transition-all"
                >
                  LIHAT SANDAL
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* SECTION 4: Cross Navigation */}
        <section className="bg-bg-primary py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <h2 className="font-display text-3xl md:text-4xl text-text-primary text-center tracking-[2px] mb-12">
                EXPLORE OTHER SHINOBI
              </h2>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-4">
              {otherCharacters.map((other, i) => (
                <ScrollReveal key={other.slug} delay={i * 100}>
                  <Link
                    href={`/character/${other.slug}`}
                    className="block bg-bg-card rounded-lg p-6 hover:bg-bg-elevated transition-all duration-300 group"
                    style={{
                      borderLeft: `3px solid ${other.colorPrimary}`,
                    }}
                  >
                    <h3 className="font-display text-xl text-text-primary tracking-wider group-hover:translate-x-1 transition-transform">
                      {other.name}
                    </h3>
                    <p
                      className="text-xs uppercase tracking-[2px] mt-1"
                      style={{ color: other.colorPrimary }}
                    >
                      {other.breathing}
                    </p>
                    <p className="text-text-muted text-sm italic mt-3">
                      {other.tagline}
                    </p>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      {sneaker && (
        <MobileCTA
          price={sneaker.price}
          productName={sneaker.name}
          characterSlug={slug}
        />
      )}
    </>
  );
}
