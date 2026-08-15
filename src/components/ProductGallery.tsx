"use client";

import { useState } from "react";
import Image from "next/image";

interface ProductGalleryProps {
  images: string[];
  alt: string;
  color: string;
}

export default function ProductGallery({ images, alt, color }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const main = images[active] ?? images[0];

  return (
    <div>
      {/* Foto utama */}
      <div
        className="aspect-square bg-bg-card rounded-xl border border-border overflow-hidden relative"
        style={{ borderColor: `${color}30` }}
      >
        <Image
          src={main}
          alt={alt}
          fill
          priority
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {/* Thumbnail */}
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-5 sm:grid-cols-6 gap-2">
          {images.map((img, i) => (
            <button
              key={img}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Lihat foto ${i + 1}`}
              aria-pressed={i === active}
              className="aspect-square rounded-lg overflow-hidden relative border-2 transition-all duration-200 hover:opacity-100"
              style={{
                borderColor: i === active ? color : "#222222",
                opacity: i === active ? 1 : 0.6,
              }}
            >
              <Image
                src={img}
                alt={`${alt} — foto ${i + 1}`}
                fill
                className="object-cover"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
