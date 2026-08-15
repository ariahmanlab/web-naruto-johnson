import Link from "next/link";
import { WHATSAPP_LINK } from "@/lib/utils";

export default function Footer() {
  return (
    <footer className="bg-bg-primary border-t border-border py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <Link href="/" className="font-bold text-sm tracking-wide">
              JOHNSON <span className="text-accent-red">x</span> NARUTO
            </Link>
            <p className="text-text-muted text-xs mt-2">
              Shinobi Collection 2026
            </p>
          </div>

          <div className="flex items-center gap-6 text-sm text-text-secondary">
            <Link href="/bundles" className="hover:text-text-primary transition-colors">
              Bundles
            </Link>
            <Link href="/quiz" className="hover:text-text-primary transition-colors">
              Quiz
            </Link>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text-primary transition-colors"
            >
              WhatsApp Order
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border text-center">
          <p className="text-text-muted text-xs">
            &copy; Masashi Kishimoto / Shueisha, TV Tokyo, Pierrot — Official Licensed
          </p>
          <p className="text-text-muted text-[10px] mt-1">
            Johnson Indonesia x Naruto Shippuden
          </p>
        </div>
      </div>
    </footer>
  );
}
