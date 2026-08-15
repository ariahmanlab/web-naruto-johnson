"use client";

import { useState } from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { BUNDLES, getBundleItemName, type BundleData } from "@/lib/bundles";
import ScrollReveal from "@/components/ScrollReveal";
import BundleOrderFormModal from "@/components/BundleOrderFormModal";

// Hanya bundle yang harganya sudah pasti (hidden = belum ditentukan → disembunyikan).
const VISIBLE_BUNDLES = BUNDLES.filter((b) => !b.hidden);

// Tab filter hanya untuk tier yang punya bundle tampil.
const TIER_FILTERS = [
  { label: "Semua", value: 0 },
  { label: "Narrative", value: 1 },
  { label: "Combo", value: 3 },
  { label: "Freedom Pick", value: 4 },
];

const PICK_ANY_IDS = ["pick-any-2"];

function getItemImage(slug: string, type: "sneaker" | "sandal"): string {
  if (type === "sandal") return `/images/sandals/${slug}.webp`;
  return `/images/onfeet/${slug}.webp`;
}

function BundleCard({ bundle, index }: { bundle: BundleData; index: number }) {
  const [formOpen, setFormOpen] = useState(false);

  const displayItems =
    PICK_ANY_IDS.includes(bundle.id)
      ? bundle.items
      : bundle.items.filter(
          (item, i, arr) =>
            arr.findIndex(
              (a) => a.slug === item.slug && a.type === item.type
            ) === i
        );

  const isFeatured =
    bundle.id === "team-7" || bundle.id === "all-5-shinobi";

  return (
    <>
      <ScrollReveal delay={index * 80}>
        <div
          className={`bg-bg-card rounded-xl border overflow-hidden transition-all duration-300 hover:border-accent-red/30 ${
            isFeatured ? "border-accent-red/20" : "border-border"
          }`}
        >
          {/* Header */}
          <div className="p-6 pb-0">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-[2px] text-text-muted">
                {bundle.tierLabel}
              </span>
              {bundle.highlight && (
                <span className="text-[10px] font-bold uppercase tracking-wider bg-accent-red text-white px-2 py-0.5 rounded">
                  {bundle.highlight}
                </span>
              )}
            </div>
            <h3 className="font-display text-2xl md:text-3xl text-text-primary tracking-wider">
              {bundle.name}
            </h3>
            <p className="text-text-muted text-sm mt-1">{bundle.subtitle}</p>
          </div>

          {/* Product images row */}
          <div className="p-6">
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {displayItems.map((item, i) => {
                const itemName = getBundleItemName(item);
                return (
                  <div key={`${item.slug}-${item.type}-${i}`} className="shrink-0">
                    <div className="w-[120px] h-[120px] md:w-[140px] md:h-[140px] rounded-lg overflow-hidden relative border border-border bg-bg-elevated">
                      <Image
                        src={getItemImage(item.slug, item.type)}
                        alt={itemName}
                        fill
                        className="object-cover"
                        sizes="140px"
                      />
                    </div>
                    <p className="text-text-muted text-[10px] text-center mt-2 leading-tight">
                      {itemName}
                    </p>
                  </div>
                );
              })}
            </div>
            {PICK_ANY_IDS.includes(bundle.id) && (
              <p className="text-accent-red text-xs font-medium mt-2 text-center">
                Pilih 2 dari 5 karakter di atas
              </p>
            )}
          </div>

          {/* Story */}
          <div className="px-6 pb-4">
            <p className="text-text-secondary text-sm italic leading-relaxed border-l-2 border-gold pl-4">
              {bundle.story}
            </p>
          </div>

          {/* Price + CTA */}
          <div className="p-6 pt-4 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-bold text-text-primary">
                  {formatPrice(bundle.price)}
                </span>
                <span className="text-text-muted text-sm line-through">
                  {formatPrice(bundle.originalPrice)}
                </span>
              </div>
              <p className="text-accent-red text-xs font-bold mt-1">
                Hemat {formatPrice(bundle.savings)} ({bundle.discount})
              </p>
            </div>

            <button
              onClick={() => setFormOpen(true)}
              className="flex items-center gap-2 bg-[#25D366] text-white px-8 py-3 rounded-lg font-bold text-sm tracking-wide hover:brightness-110 transition-all hover:shadow-[0_0_20px_rgba(37,211,102,0.3)] shrink-0"
            >
              <MessageCircle size={18} />
              ORDER BUNDLE
            </button>
          </div>
        </div>
      </ScrollReveal>

      <BundleOrderFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        bundle={bundle}
      />
    </>
  );
}

export default function BundleList() {
  const [activeFilter, setActiveFilter] = useState(0);

  const filtered =
    activeFilter === 0
      ? VISIBLE_BUNDLES
      : VISIBLE_BUNDLES.filter((b) => b.tier === activeFilter);

  return (
    <div>
      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 justify-center mb-12">
        {TIER_FILTERS.map((filter) => (
          <button
            key={filter.value}
            onClick={() => setActiveFilter(filter.value)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
              activeFilter === filter.value
                ? "bg-accent-red text-white"
                : "bg-bg-elevated text-text-secondary border border-border hover:text-text-primary"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Bundle cards */}
      <div className="grid gap-6">
        {filtered.map((bundle, i) => (
          <BundleCard key={bundle.id} bundle={bundle} index={i} />
        ))}
      </div>
    </div>
  );
}
