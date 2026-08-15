import { MessageCircle } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { WHATSAPP_LINK } from "@/lib/utils";

export default function UrgencyCounter() {
  return (
    <section className="relative py-24 px-6 bg-gradient-to-b from-bg-primary to-[#FFF3E6]">
      <div className="max-w-4xl mx-auto text-center">
        <ScrollReveal>
          <span className="inline-block border border-accent-red text-text-primary text-xs font-bold uppercase tracking-[3px] px-6 py-2 rounded mb-6">
            OFFICIALLY LICENSED. OFFICIALLY RARE.
          </span>
          <p className="text-text-muted text-sm mb-10">
            Tidak Diproduksi Ulang Setelah Phase 1
          </p>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] text-white px-12 py-4 rounded-lg font-bold text-base tracking-wide hover:scale-105 hover:shadow-[0_0_30px_rgba(37,211,102,0.3)] transition-all duration-300"
          >
            <MessageCircle size={20} />
            ORDER SEKARANG VIA WHATSAPP
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
