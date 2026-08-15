import { existsSync } from "fs";
import { join } from "path";
import Image from "next/image";
import { getSandals } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import ScrollReveal from "@/components/ScrollReveal";
import SandalOrderButton from "@/components/SandalOrderButton";

// Metadata tampilan per sandal generic (tidak terikat karakter).
const SANDAL_META: Record<
  string,
  { imgSlug: string; subtitle: string; color: string }
> = {
  "sandal-konoha": {
    imgSlug: "konoha",
    subtitle: "Lambang Desa Daun — Konohagakure",
    color: "#5B8C3E",
  },
  "sandal-logo": {
    imgSlug: "logo",
    subtitle: "Pusaran Uzumaki — Logo Naruto",
    color: "#F5751E",
  },
};

export default function SandalShowcase() {
  const sandals = getSandals();

  return (
    <section id="sandals" className="bg-bg-card py-20 px-6 scroll-mt-24">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="inline-block border border-accent-red text-accent-red text-xs font-bold uppercase tracking-[3px] px-4 py-1.5 rounded mb-4">
              NINJA DAILY
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-text-primary tracking-[2px]">
              SANDAL SHINOBI
            </h2>
            <p className="text-text-secondary mt-3 text-base">
              Dua sandal ikonik untuk harianmu — lambang Konoha &amp; pusaran Uzumaki.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {sandals.map((sandal, i) => {
            const meta = SANDAL_META[sandal.id] ?? {
              imgSlug: "logo",
              subtitle: "Sandal Naruto",
              color: "#F5751E",
            };
            const imgPath = `/images/sandals/${meta.imgSlug}.webp`;
            const hasImage = existsSync(join(process.cwd(), "public", imgPath));
            return (
              <ScrollReveal key={sandal.id} delay={i * 120}>
                <div
                  className="bg-bg-primary rounded-xl border border-border overflow-hidden h-full flex flex-col"
                  style={{ borderColor: `${meta.color}25` }}
                >
                  <div
                    className="aspect-square relative"
                    style={{ background: `linear-gradient(135deg, ${meta.color}18, #F4F4F5)` }}
                  >
                    {hasImage ? (
                      <Image
                        src={imgPath}
                        alt={sandal.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, 50vw"
                      />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                        <span
                          className="font-display text-2xl md:text-3xl tracking-wider"
                          style={{ color: meta.color }}
                        >
                          {sandal.name}
                        </span>
                        <span className="text-text-muted text-[10px] mt-3 uppercase tracking-[2px]">
                          Foto segera hadir
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <p
                      className="text-[10px] uppercase tracking-[2px] mb-1"
                      style={{ color: meta.color }}
                    >
                      {meta.subtitle}
                    </p>
                    <h3 className="font-display text-2xl text-text-primary tracking-wider mb-2">
                      {sandal.name}
                    </h3>
                    <div className="flex items-baseline gap-2 mb-5">
                      <span className="text-2xl font-bold text-text-primary">
                        {formatPrice(sandal.price)}
                      </span>
                    </div>

                    <div className="mt-auto">
                      <SandalOrderButton
                        productName={sandal.name}
                        characterSlug=""
                        color={meta.color}
                        price={sandal.price}
                      />
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
