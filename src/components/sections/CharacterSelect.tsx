"use client";

import Link from "next/link";
import Image from "next/image";
import type { Character } from "@/lib/data";
import ScrollReveal from "@/components/ScrollReveal";

interface CharacterSelectProps {
  characters: Character[];
}

export default function CharacterSelect({ characters }: CharacterSelectProps) {
  return (
    <section id="characters" className="bg-bg-primary py-20">
      <ScrollReveal className="text-center mb-12 px-6">
        <h2 className="font-display text-4xl md:text-5xl text-text-primary tracking-[2px]">
          CHOOSE YOUR SHINOBI
        </h2>
        <p className="text-text-secondary mt-3 text-base">
          Setiap shinobi punya jalan ninjanya. Pilih jalanmu.
        </p>
      </ScrollReveal>

      {/* Desktop: 4 columns */}
      <div className="hidden md:grid grid-cols-4 gap-0 max-w-7xl mx-auto">
        {characters.map((char, i) => (
          <Link
            key={char.slug}
            href={`/character/${char.slug}`}
            className="group relative h-[560px] flex flex-col justify-end p-8 transition-all duration-300 overflow-hidden"
            style={{
              background: `linear-gradient(to bottom, #FFFFFF 20%, ${char.colorPrimary}15)`,
            }}
          >
            {/* Hover glow */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                boxShadow: `inset 0 0 80px ${char.colorPrimary}20`,
              }}
            />

            {/* Character image */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 w-[220px] h-[340px] transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-105">
              <Image
                src={`/images/characters/${char.slug}.webp`}
                alt={char.name}
                fill
                className="object-contain drop-shadow-[0_0_30px_rgba(0,0,0,0.5)]"
                sizes="220px"
              />
            </div>

            <ScrollReveal delay={i * 100} className="relative z-10">
              <p
                className="text-xs uppercase tracking-[3px] mb-2"
                style={{ color: char.colorPrimary }}
              >
                {char.breathing}
              </p>
              <h3 className="font-display text-3xl text-text-primary tracking-wider">
                {char.name.split(" ").pop()}
              </h3>
              <p className="text-text-muted text-sm italic mt-2">
                {char.tagline}
              </p>
              <span
                className="inline-block mt-3 text-[10px] font-bold uppercase tracking-[2px] border px-3 py-1 rounded"
                style={{ borderColor: `${char.colorPrimary}60`, color: char.colorPrimary }}
              >
                OFFICIALLY LICENSED. OFFICIALLY RARE.
              </span>
            </ScrollReveal>
          </Link>
        ))}
      </div>

      {/* Mobile: horizontal scroll */}
      <div className="md:hidden flex gap-0 overflow-x-auto snap-x snap-mandatory px-4 pb-4 scrollbar-hide">
        {characters.map((char) => (
          <Link
            key={char.slug}
            href={`/character/${char.slug}`}
            className="snap-center shrink-0 w-[280px] h-[440px] flex flex-col justify-end p-6 relative overflow-hidden"
            style={{
              background: `linear-gradient(to bottom, #FFFFFF 20%, ${char.colorPrimary}20)`,
            }}
          >
            {/* Character image mobile */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[180px] h-[280px]">
              <Image
                src={`/images/characters/${char.slug}.webp`}
                alt={char.name}
                fill
                className="object-contain drop-shadow-[0_0_20px_rgba(0,0,0,0.5)]"
                sizes="180px"
              />
            </div>

            <div className="relative z-10">
              <p
                className="text-xs uppercase tracking-[3px] mb-2"
                style={{ color: char.colorPrimary }}
              >
                {char.breathing}
              </p>
              <h3 className="font-display text-2xl text-text-primary tracking-wider">
                {char.name.split(" ").pop()}
              </h3>
              <p className="text-text-muted text-sm italic mt-2">
                {char.tagline}
              </p>
              <span
                className="inline-block mt-3 text-[10px] font-bold uppercase tracking-[2px] border px-3 py-1 rounded"
                style={{ borderColor: `${char.colorPrimary}60`, color: char.colorPrimary }}
              >
                OFFICIALLY LICENSED. OFFICIALLY RARE.
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Gradient divider */}
      <div className="h-[2px] mt-12 mx-auto max-w-4xl bg-gradient-to-r from-naruto via-sasuke via-sakura to-itachi opacity-50" />
    </section>
  );
}
