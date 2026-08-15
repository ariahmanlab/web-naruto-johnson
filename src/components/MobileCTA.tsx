"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import OrderFormModal from "@/components/OrderFormModal";

interface MobileCTAProps {
  price?: number;
  productName?: string;
  characterSlug?: string;
  waLink?: string;
}

export default function MobileCTA({
  price = 399000,
  productName = "",
  characterSlug = "",
  waLink,
}: MobileCTAProps) {
  const [formOpen, setFormOpen] = useState(false);

  const handleClick = () => {
    if (productName && characterSlug) {
      setFormOpen(true);
    } else if (waLink) {
      window.open(waLink, "_blank");
    }
  };

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-bg-card/95 backdrop-blur-md border-t border-border h-[60px] flex items-center justify-between px-4">
        <span className="font-bold text-lg text-text-primary">
          {formatPrice(price)}
        </span>
        <button
          onClick={handleClick}
          className="bg-[#25D366] text-white px-6 py-2 rounded font-semibold text-sm hover:brightness-110 transition-all flex items-center gap-2"
        >
          <MessageCircle size={16} />
          ORDER VIA WA
        </button>
      </div>

      {productName && characterSlug && (
        <OrderFormModal
          open={formOpen}
          onClose={() => setFormOpen(false)}
          productName={productName}
          productType="sneaker"
          characterSlug={characterSlug}
          selectedSize={null}
          price={price}
        />
      )}
    </>
  );
}
