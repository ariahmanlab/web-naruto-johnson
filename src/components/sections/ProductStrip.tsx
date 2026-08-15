import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

interface ProductStripProps {
  products: Product[];
}

// Slug gambar dari nama produk. Sneaker → slug karakter; sandal generic → konoha / logo.
function getProductSlug(product: Product): string {
  const name = product.name.toLowerCase();
  if (product.type === "sandal") {
    return name.includes("konoha") ? "konoha" : "logo";
  }
  if (name.includes("sasuke")) return "sasuke";
  if (name.includes("sakura")) return "sakura";
  if (name.includes("kakashi")) return "kakashi";
  if (name.includes("itachi")) return "itachi";
  return "naruto";
}

function getProductImage(product: Product): string {
  const slug = getProductSlug(product);
  if (product.type === "sandal") {
    return `/images/sandals/${slug}.webp`;
  }
  return `/images/onfeet/${slug}.webp`;
}

// Sneaker → halaman karakter; sandal generic → section sandal di homepage.
function getProductHref(product: Product): string {
  return product.type === "sandal"
    ? "/#sandals"
    : `/character/${getProductSlug(product)}`;
}

export default function ProductStrip({ products }: ProductStripProps) {
  const allItems = [...products, ...products];

  return (
    <section className="bg-bg-card py-12 overflow-hidden">
      <div className="flex animate-marquee hover:[animation-play-state:paused] w-max">
        {allItems.map((product, i) => (
          <Link
            key={`${product.id}-${i}`}
            href={getProductHref(product)}
            className="flex flex-col items-center mx-6 shrink-0"
          >
            <div className="w-[200px] h-[200px] bg-bg-elevated rounded-lg border border-border overflow-hidden mb-3 relative group hover:border-accent-red/30 transition-colors cursor-pointer">
              <Image
                src={getProductImage(product)}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="200px"
              />
            </div>
            <p className="text-text-primary text-sm font-medium">{product.name}</p>
            <p className="text-text-secondary text-xs mt-1">
              {formatPrice(product.price)}
            </p>
          </Link>
        ))}
        {/* Official Licensed badge repeated */}
        {[0, 1, 2, 3].map((i) => (
          <div
            key={`badge-${i}`}
            className="flex items-center mx-8 shrink-0"
          >
            <span className="text-accent-red text-xs font-bold uppercase tracking-[3px] border border-accent-red/30 px-4 py-2 rounded">
              OFFICIAL LICENSED
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
