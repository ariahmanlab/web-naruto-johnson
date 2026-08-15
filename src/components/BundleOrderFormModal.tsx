"use client";

import { useState, useEffect } from "react";
import { X, MessageCircle } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/utils";
import { trackEvent } from "@/lib/fbpixel";
import { trackGA } from "@/lib/ga";
import { getBundleItemName, type BundleData } from "@/lib/bundles";

interface BundleOrderFormModalProps {
  open: boolean;
  onClose: () => void;
  bundle: BundleData;
}

export default function BundleOrderFormModal({
  open,
  onClose,
  bundle,
}: BundleOrderFormModalProps) {
  const [nama, setNama] = useState("");
  const [hp, setHp] = useState("");
  const [alamat, setAlamat] = useState("");
  const [catatan, setCatatan] = useState("");

  // Track saat form order bundle dibuka (intent checkout)
  useEffect(() => {
    if (open) {
      trackEvent("InitiateCheckout", {
        content_name: `Bundle ${bundle.name}`,
        value: bundle.price,
        currency: "IDR",
        num_items: bundle.items.length,
      });
    }
  }, [open, bundle]);

  if (!open) return null;

  const formatRp = (n: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(n);

  const itemList = bundle.items.map(getBundleItemName).join(", ");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const lines = [
      `Halo kak, saya mau order *Bundle ${bundle.name}*`,
      ``,
      `Detail Bundle:`,
      `- Bundle: ${bundle.name}`,
      `- Isi: ${itemList}`,
      `- Harga Bundle: ${formatRp(bundle.price)}`,
      `- Hemat: ${formatRp(bundle.savings)}`,
    ];

    if (catatan) {
      lines.push(`- Catatan Size: ${catatan}`);
    }

    lines.push(
      ``,
      `Data Pengiriman:`,
      `- Nama: ${nama}`,
      `- No HP: ${hp}`,
      `- Alamat: ${alamat}`,
      ``,
      `Mohon info ketersediaan size & cara pembayarannya ya kak. Terima kasih!`
    );

    trackEvent("Lead", {
      content_name: `Bundle ${bundle.name}`,
      value: bundle.price,
      currency: "IDR",
      num_items: bundle.items.length,
    });
    trackGA("generate_lead", {
      currency: "IDR",
      value: bundle.price,
      item_name: `Bundle ${bundle.name}`,
    });

    const message = lines.join("\n");
    const waUrl = `${WHATSAPP_LINK}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-bg-card border border-border rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h3 className="font-display text-xl text-text-primary tracking-wider">
              ORDER BUNDLE
            </h3>
            <p className="text-text-muted text-xs mt-1">{bundle.name}</p>
          </div>
          <button
            onClick={onClose}
            className="text-text-muted hover:text-text-primary transition-colors"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Bundle summary */}
        <div className="px-6 py-4 bg-bg-elevated/50 border-b border-border space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Bundle</span>
            <span className="text-text-primary font-medium">{bundle.name}</span>
          </div>
          <div className="text-sm">
            <span className="text-text-secondary">Isi: </span>
            <span className="text-text-secondary text-xs">{itemList}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Harga</span>
            <div className="text-right">
              <span className="text-text-primary font-bold">{formatRp(bundle.price)}</span>
              <span className="text-text-muted text-xs line-through ml-2">
                {formatRp(bundle.originalPrice)}
              </span>
            </div>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Hemat</span>
            <span className="text-accent-red font-bold">{formatRp(bundle.savings)}</span>
          </div>
          <div className="flex justify-between text-sm">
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

          <div>
            <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
              Catatan Size (opsional)
            </label>
            <input
              type="text"
              value={catatan}
              onChange={(e) => setCatatan(e.target.value)}
              placeholder="Contoh: Naruto 42, Sasuke 41"
              className="w-full bg-bg-elevated border border-border rounded-lg px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-[#25D366] transition-colors"
            />
          </div>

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
