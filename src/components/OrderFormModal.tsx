"use client";

import { useState, useEffect } from "react";
import { X, MessageCircle } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/utils";
import { trackEvent } from "@/lib/fbpixel";
import { trackGA } from "@/lib/ga";

interface OrderFormModalProps {
  open: boolean;
  onClose: () => void;
  productName: string;
  productType: "sneaker" | "sandal";
  characterSlug: string;
  selectedSize: string | null;
  price: number;
}

export default function OrderFormModal({
  open,
  onClose,
  productName,
  productType,
  characterSlug,
  selectedSize,
  price,
}: OrderFormModalProps) {
  const [nama, setNama] = useState("");
  const [hp, setHp] = useState("");
  const [alamat, setAlamat] = useState("");

  // Track saat form order dibuka (intent checkout)
  useEffect(() => {
    if (open) {
      trackEvent("InitiateCheckout", {
        content_name: productName,
        content_type: productType,
        value: price,
        currency: "IDR",
      });
    }
  }, [open, productName, productType, price]);

  if (!open) return null;

  const formattedPrice = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const sizeText = selectedSize ? `Size: ${selectedSize}` : "Size: (belum dipilih)";
    const charName = characterSlug.charAt(0).toUpperCase() + characterSlug.slice(1);

    const message = [
      `Halo kak, saya mau order *${productName}*`,
      ``,
      `Detail Order:`,
      `- Produk: ${productName}`,
      `- Tipe: ${productType === "sneaker" ? "Sneakers" : "Sandal"}`,
      // Sandal generic Naruto tidak terikat karakter → baris "Karakter" disembunyikan.
      ...(characterSlug ? [`- Karakter: ${charName}`] : []),
      `- ${sizeText}`,
      `- Harga: ${formattedPrice}`,
      ``,
      `Data Pengiriman:`,
      `- Nama: ${nama}`,
      `- No HP: ${hp}`,
      `- Alamat: ${alamat}`,
      ``,
      `Mohon info ketersediaan & cara pembayarannya ya kak. Terima kasih!`,
    ].join("\n");

    trackEvent("Lead", {
      content_name: productName,
      content_type: productType,
      value: price,
      currency: "IDR",
    });
    trackGA("generate_lead", {
      currency: "IDR",
      value: price,
      item_name: productName,
    });

    const waUrl = `${WHATSAPP_LINK}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-bg-card border border-border rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h3 className="font-display text-xl text-text-primary tracking-wider">
              FORM ORDER
            </h3>
            <p className="text-text-muted text-xs mt-1">{productName}</p>
          </div>
          <button
            onClick={onClose}
            className="text-text-muted hover:text-text-primary transition-colors"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Order summary */}
        <div className="px-6 py-4 bg-bg-elevated/50 border-b border-border">
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Produk</span>
            <span className="text-text-primary font-medium">{productName}</span>
          </div>
          <div className="flex justify-between text-sm mt-2">
            <span className="text-text-secondary">Size</span>
            <span className="text-text-primary font-medium">
              {selectedSize || "Belum dipilih"}
            </span>
          </div>
          <div className="flex justify-between text-sm mt-2">
            <span className="text-text-secondary">Harga</span>
            <span className="text-text-primary font-bold">{formattedPrice}</span>
          </div>
          <div className="flex justify-between text-sm mt-2">
            <span className="text-text-secondary">Ongkir</span>
            <span className="text-[#25D366] font-bold">GRATIS se-Indonesia 🚚</span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
              Nama Lengkap *
            </label>
            <input
              type="text"
              required
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Nama penerima paket"
              className="w-full bg-bg-elevated border border-border rounded-lg px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-[#25D366] transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
              No HP / WhatsApp *
            </label>
            <input
              type="tel"
              required
              value={hp}
              onChange={(e) => setHp(e.target.value)}
              placeholder="08xxxxxxxxxx"
              className="w-full bg-bg-elevated border border-border rounded-lg px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-[#25D366] transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
              Alamat Lengkap *
            </label>
            <textarea
              required
              value={alamat}
              onChange={(e) => setAlamat(e.target.value)}
              placeholder="Jalan, RT/RW, Kelurahan, Kecamatan, Kota, Provinsi, Kode Pos"
              rows={3}
              className="w-full bg-bg-elevated border border-border rounded-lg px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-[#25D366] transition-colors resize-none"
            />
          </div>

          {!selectedSize && (
            <p className="text-accent-red text-xs">
              * Kamu belum pilih size. Silakan pilih size terlebih dahulu di halaman produk, atau sampaikan ke seller via chat.
            </p>
          )}

          <button
            type="submit"
            className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white py-4 rounded-lg font-bold text-sm tracking-wide hover:brightness-110 transition-all hover:shadow-[0_0_20px_rgba(37,211,102,0.3)]"
          >
            <MessageCircle size={18} />
            KIRIM ORDER VIA WHATSAPP
          </button>

          <p className="text-text-muted text-[10px] text-center">
            Data kamu akan dikirim langsung ke WhatsApp seller untuk diproses.
          </p>
        </form>
      </div>
    </div>
  );
}
