"use client";

import { useState } from "react";
import type { Review, Character } from "@/lib/data";
import ScrollReveal from "@/components/ScrollReveal";

interface SocialProofProps {
  reviews: (Review & { character: Character })[];
}

export default function SocialProof({ reviews }: SocialProofProps) {
  const [showAll, setShowAll] = useState(false);
  const displayed = showAll ? reviews : reviews.slice(0, 8);

  return (
    <section className="bg-bg-primary py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <h2 className="font-display text-4xl md:text-5xl text-text-primary text-center tracking-[2px] mb-4">
            TRUSTED BY SHINOBI FANS
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="flex justify-center gap-8 mb-16">
            <div className="text-center">
              <div className="font-display text-3xl md:text-4xl text-text-primary">
                4.9
              </div>
              <p className="text-text-muted text-xs mt-1 uppercase tracking-wider">
                Rating
              </p>
            </div>
            <div className="text-center">
              <div className="font-display text-3xl md:text-4xl text-text-primary">
                {reviews.length}+
              </div>
              <p className="text-text-muted text-xs mt-1 uppercase tracking-wider">
                Reviews
              </p>
            </div>
            <div className="text-center">
              <div className="font-display text-3xl md:text-4xl text-text-primary">
                ORI
              </div>
              <p className="text-text-muted text-xs mt-1 uppercase tracking-wider">
                Official Licensed
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Review cards */}
        <div className="grid md:grid-cols-2 gap-4">
          {displayed.map((review, i) => (
            <ScrollReveal key={review.id} delay={i < 8 ? i * 80 : 0}>
              <div
                className="bg-bg-card p-6 rounded-lg h-full"
                style={{
                  borderLeft: `3px solid ${review.character.colorPrimary}`,
                }}
              >
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <span key={j} className="text-gold text-sm">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-text-secondary text-sm italic leading-relaxed">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-text-muted text-xs">
                    {review.reviewer}
                  </span>
                  <span
                    className="text-xs"
                    style={{ color: review.character.colorPrimary }}
                  >
                    {review.character.name.split(" ").pop()}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Show more / less */}
        {reviews.length > 8 && (
          <ScrollReveal delay={200}>
            <div className="text-center mt-8">
              <button
                onClick={() => setShowAll(!showAll)}
                className="border border-border text-text-secondary px-8 py-3 rounded-lg text-sm hover:text-text-primary hover:border-accent-red/30 transition-all"
              >
                {showAll
                  ? "TAMPILKAN LEBIH SEDIKIT"
                  : `LIHAT SEMUA ${reviews.length} REVIEW`}
              </button>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
