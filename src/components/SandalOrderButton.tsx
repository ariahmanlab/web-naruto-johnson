"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { SIZE_CHART_SANDAL } from "@/lib/utils";
import OrderFormModal from "@/components/OrderFormModal";

interface SandalOrderButtonProps {
  productName: string;
  characterSlug: string;
  color: string;
  price: number;
}

export default function SandalOrderButton({
  productName,
  characterSlug,
  color,
  price,
}: SandalOrderButtonProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [showSizes, setShowSizes] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      {/* Size selector toggle */}
      <button
        onClick={() => setShowSizes(!showSizes)}
        className="text-xs text-text-secondary hover:text-text-primary transition-colors underline underline-offset-2"
      >
        {showSizes ? "Tutup pilihan size" : "Pilih size sandal"}
      </button>

      {showSizes && (
        <div className="grid grid-cols-4 gap-1.5">
          {SIZE_CHART_SANDAL.map(({ size }) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className="h-8 rounded text-xs font-medium transition-all duration-200 border"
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
      )}

      {/* Order button */}
      <button
        onClick={() => setFormOpen(true)}
        className="flex items-center justify-center gap-2 w-full text-center py-3 rounded-lg text-sm font-semibold border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-text-primary transition-all"
      >
        <MessageCircle size={16} />
        ORDER SANDAL VIA WA
      </button>

      <OrderFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        productName={productName}
        productType="sandal"
        characterSlug={characterSlug}
        selectedSize={selectedSize}
        price={price}
      />
    </div>
  );
}
