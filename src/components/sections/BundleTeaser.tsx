import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import { formatPrice } from "@/lib/utils";

const featuredBundles = [
  {
    name: "TEAM 7",
    subtitle: "Naruto + Sasuke + Sakura + Kakashi",
    price: 1200000,
    savings: 396000,
    slugs: ["naruto", "sasuke", "sakura", "kakashi"],
    story: "Satu tim, satu ikatan.",
    highlight: "BEST VALUE",
  },
  {
    name: "RIVALS",
    subtitle: "Naruto + Sasuke",
    price: 700000,
    savings: 98000,
    slugs: ["naruto", "sasuke"],
    story: "Sahabat sekaligus rival abadi.",
    highlight: "HOT DEAL",
  },
  {
    name: "UCHIHA BROTHERS",
    subtitle: "Sasuke + Itachi",
    price: 700000,
    savings: 98000,
    slugs: ["sasuke", "itachi"],
    story: "Dua saudara, satu takdir.",
  },
];

export default function BundleTeaser() {
  return (
    <section className="bg-bg-primary py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="inline-block border border-accent-red text-accent-red text-xs font-bold uppercase tracking-[3px] px-4 py-1.5 rounded mb-4">
              EXCLUSIVE BUNDLES
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-text-primary tracking-[2px]">
              BUNDLE &amp; SAVE
            </h2>
            <p className="text-text-secondary mt-3 text-base">
              Hemat sampai Rp 396.000 dengan bundle eksklusif.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {featuredBundles.map((bundle, i) => (
            <ScrollReveal key={bundle.name} delay={i * 100}>
              <Link
                href="/bundles"
                className="block bg-bg-card rounded-xl border border-border p-6 hover:border-accent-red/30 transition-all group"
              >
                {bundle.highlight && (
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider bg-accent-red text-white px-2 py-0.5 rounded mb-3">
                    {bundle.highlight}
                  </span>
                )}
                <h3 className="font-display text-xl text-text-primary tracking-wider mb-1">
                  {bundle.name}
                </h3>
                <p className="text-text-muted text-xs mb-4">
                  {bundle.subtitle}
                </p>

                {/* Product images */}
                <div className="flex gap-2 mb-4">
                  {bundle.slugs.map((slug) => (
                    <div
                      key={slug}
                      className="w-16 h-16 rounded-lg overflow-hidden relative border border-border bg-bg-elevated"
                    >
                      <Image
                        src={`/images/onfeet/${slug}.webp`}
                        alt={slug}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>
                  ))}
                </div>

                <p className="text-text-secondary text-xs italic mb-4">
                  &ldquo;{bundle.story}&rdquo;
                </p>

                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold text-text-primary">
                    {formatPrice(bundle.price)}
                  </span>
                  <span className="text-accent-red text-xs font-bold">
                    Hemat {formatPrice(bundle.savings)}
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={300}>
          <div className="text-center">
            <Link
              href="/bundles"
              className="inline-block border-2 border-accent-red text-text-primary px-10 py-4 rounded-lg font-semibold text-sm tracking-wide hover:bg-accent-red transition-all duration-300"
            >
              LIHAT SEMUA BUNDLE
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
