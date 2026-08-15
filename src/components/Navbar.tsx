"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, MessageCircle } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/utils";
import AnnouncementBar from "@/components/AnnouncementBar";

const characters = [
  { slug: "naruto", name: "Naruto", color: "#F5751E" },
  { slug: "sasuke", name: "Sasuke", color: "#3B4CCA" },
  { slug: "sakura", name: "Sakura", color: "#F06292" },
  { slug: "kakashi", name: "Kakashi", color: "#B8C0CC" },
  { slug: "itachi", name: "Itachi", color: "#C0392B" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <AnnouncementBar />
      <nav
        className={`fixed top-8 left-0 right-0 z-50 h-16 flex items-center justify-between px-6 transition-all duration-300 ${
          scrolled ? "bg-white/85 backdrop-blur-md border-b border-border" : "bg-transparent"
        }`}
      >
        <Link href="/" className="font-bold text-sm tracking-wide text-text-primary">
          JOHNSON <span className="text-accent-red">x</span> NARUTO
        </Link>

        {/* Desktop: Character dots */}
        <div className="hidden md:flex items-center gap-4">
          {characters.map((c) => (
            <Link
              key={c.slug}
              href={`/character/${c.slug}`}
              className="group relative"
            >
              <div
                className="w-3 h-3 rounded-full transition-transform duration-200 group-hover:scale-150"
                style={{ backgroundColor: c.color }}
              />
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                {c.name}
              </span>
            </Link>
          ))}
        </div>

        {/* Desktop: WhatsApp CTA */}
        <div className="hidden md:block">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] text-white px-5 py-2 rounded text-sm font-semibold hover:brightness-110 transition-all flex items-center gap-2"
          >
            <MessageCircle size={16} />
            ORDER VIA WA
          </a>
        </div>

        {/* Mobile: Hamburger */}
        <button
          className="md:hidden text-text-primary"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
      </nav>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] bg-bg-primary flex flex-col items-center justify-center gap-8 animate-fade-in">
          <button
            className="absolute top-5 right-6 text-text-primary"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={28} />
          </button>

          {characters.map((c) => (
            <Link
              key={c.slug}
              href={`/character/${c.slug}`}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 text-lg text-text-primary"
            >
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: c.color }}
              />
              {c.name}
            </Link>
          ))}

          <Link
            href="/bundles"
            onClick={() => setMobileOpen(false)}
            className="text-lg text-text-secondary hover:text-text-primary transition-colors"
          >
            BUNDLES
          </Link>

          <Link
            href="/quiz"
            onClick={() => setMobileOpen(false)}
            className="text-lg text-text-secondary hover:text-text-primary transition-colors"
          >
            QUIZ
          </Link>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] text-white px-8 py-3 rounded text-sm font-semibold mt-4 flex items-center gap-2"
          >
            <MessageCircle size={18} />
            ORDER VIA WHATSAPP
          </a>
        </div>
      )}
    </>
  );
}
