"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Picu entrance di frame berikutnya supaya transisi hidden -> visible jalan
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Staggered fade-up cepat: semua elemen tampil < 1 detik
  const reveal = (delay: number): CSSProperties => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? "translateY(0)" : "translateY(20px)",
    transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
    transitionDelay: `${delay}ms`,
  });

  return (
    <section className="relative h-screen flex flex-col items-center justify-center bg-bg-primary overflow-hidden">
      {/* Diagonal colored accents */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-[600px] h-[2px] bg-naruto rotate-[30deg] opacity-20" />
        <div className="absolute top-1/4 -right-20 w-[500px] h-[2px] bg-sasuke rotate-[-25deg] opacity-20" />
        <div className="absolute bottom-1/3 -left-10 w-[400px] h-[2px] bg-sakura rotate-[20deg] opacity-20" />
        <div className="absolute bottom-1/4 right-1/3 w-[420px] h-[2px] bg-kakashi rotate-[18deg] opacity-20" />
        <div className="absolute -bottom-10 right-1/4 w-[450px] h-[2px] bg-itachi rotate-[-15deg] opacity-20" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-3xl">
        {/* Logo lockup (tipografi — belum ada aset logo Naruto) */}
        <div className="mb-8" style={reveal(0)}>
          <h2 className="font-display text-3xl md:text-5xl text-text-primary tracking-[6px] leading-none">
            JOHNSON <span className="text-accent-red">×</span> NARUTO
          </h2>
          <p className="font-display text-base md:text-xl text-text-secondary tracking-[10px] mt-1">
            SHIPPUDEN
          </p>
          <p className="text-accent-red text-xs font-bold uppercase tracking-[4px] mt-4">
            OFFICIALLY LICENSED. OFFICIALLY RARE.
          </p>
        </div>

        {/* Opening text */}
        <p
          className="font-quote italic text-lg text-text-muted mb-8"
          style={reveal(120)}
        >
          Setiap langkah membawa tekad seorang shinobi.
        </p>

        {/* Tagline */}
        <h1
          className="font-display text-5xl md:text-7xl text-text-primary tracking-[4px] mb-4"
          style={reveal(240)}
        >
          5 SHINOBI. 1 NINJA WAY.
        </h1>

        {/* Subtitle + CTA */}
        <div style={reveal(360)}>
          <p className="text-accent-red text-sm uppercase tracking-[3px] mb-10">
            FIND YOUR NINJA WAY
          </p>
          <a
            href="#characters"
            className="inline-block bg-accent-red text-white px-10 py-4 rounded-lg font-semibold text-sm tracking-wide hover:brightness-110 transition-all"
          >
            EXPLORE COLLECTION
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-subtle">
        <ChevronDown size={24} className="text-text-muted" />
      </div>
    </section>
  );
}
