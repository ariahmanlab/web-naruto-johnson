"use client";

import { useState } from "react";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import PackageChecklist from "@/components/PackageChecklist";

const characters = [
  { slug: "naruto", name: "Naruto", color: "#F5751E" },
  { slug: "sasuke", name: "Sasuke", color: "#3B4CCA" },
  { slug: "sakura", name: "Sakura", color: "#F06292" },
  { slug: "kakashi", name: "Kakashi", color: "#B8C0CC" },
  { slug: "itachi", name: "Itachi", color: "#C0392B" },
];

export default function PackageSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-bg-primary py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <h2 className="font-display text-4xl md:text-5xl text-text-primary text-center tracking-[2px] mb-16">
            MORE THAN JUST SHOES
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Fullpack image */}
          <ScrollReveal>
            <div>
              {/* Character selector dots */}
              <div className="flex items-center justify-center gap-3 mb-6">
                {characters.map((char, i) => (
                  <button
                    key={char.slug}
                    onClick={() => setActive(i)}
                    className="group relative"
                    aria-label={`View ${char.name} fullpack`}
                  >
                    <div
                      className="w-4 h-4 rounded-full transition-all duration-200"
                      style={{
                        backgroundColor: char.color,
                        opacity: active === i ? 1 : 0.3,
                        transform: active === i ? "scale(1.3)" : "scale(1)",
                      }}
                    />
                    <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] text-text-muted opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {char.name}
                    </span>
                  </button>
                ))}
              </div>

              {/* Image with 4:5 ratio */}
              <div className="aspect-[4/5] bg-bg-card rounded-xl border border-border overflow-hidden relative">
                {characters.map((char, i) => (
                  <div
                    key={char.slug}
                    className="absolute inset-0 transition-opacity duration-500"
                    style={{ opacity: active === i ? 1 : 0 }}
                  >
                    <Image
                      src={`/images/fullpack/${char.slug}.webp`}
                      alt={`${char.name} Premium Fullpack`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      priority={i === 0}
                    />
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Checklist */}
          <ScrollReveal delay={200}>
            <div className="space-y-8">
              <PackageChecklist />
              <p className="text-accent-red text-sm font-medium">
                Total value Rp 750.000+ — semua dalam satu pembelian
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
