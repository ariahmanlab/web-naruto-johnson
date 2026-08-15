"use client";

import { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { SIZE_CHART_SNEAKER, SIZE_CHART_SANDAL } from "@/lib/utils";
import { trackEvent } from "@/lib/fbpixel";
import OrderFormModal from "@/components/OrderFormModal";

interface ProductOrderFlowProps {
  productName: string;
  productType: "sneaker" | "sandal";
  characterSlug: string;
  color: string;
  price: number;
}

export default function ProductOrderFlow({
  productName,
  productType,
  characterSlug,
  color,
  price,
}: ProductOrderFlowProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  const sizeChart = productType === "sneaker" ? SIZE_CHART_SNEAKER : SIZE_CHART_SANDAL;

  // Track saat produk dilihat (untuk retargeting Meta Ads)
  useEffect(() => {
    trackEvent("ViewContent", {
      content_name: productName,
      content_type: productType,
      value: price,
      currency: "IDR",
    });
  }, [productName, productType, price]);

  const handleOrder = () => {
    setFormOpen(true);
  };

  return (
    <>
      {/* Size selector */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
            Size
          </span>
          {selectedSize && (
            <span className="text-xs text-text-muted">
              {sizeChart.find((s) => s.size === selectedSize)?.cm} cm
            </span>
          )}
        </div>
        <div className="grid grid-cols-5 gap-2">
          {sizeChart.map(({ size }) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className="h-10 rounded text-sm font-medium transition-all duration-200 border"
              style={{
                backgroundColor: selectedSize === size ? color : "transparent",
                borderColor: selectedSize === size ? color : "#333",
                color: selectedSize === size ? "#000" : "#555",
              }}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* CTA button */}
      <button
        onClick={handleOrder}
        className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white text-center py-4 rounded-lg font-bold text-sm tracking-wide hover:brightness-110 transition-all hover:shadow-[0_0_20px_rgba(37,211,102,0.3)]"
      >
        <MessageCircle size={18} />
        ORDER VIA WHATSAPP
      </button>

      {/* Order form modal */}
      <OrderFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        productName={productName}
        productType={productType}
        characterSlug={characterSlug}
        selectedSize={selectedSize}
        price={price}
      />
    </>
  );
}
