"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const faqs = [
  {
    question: "Apakah ini benar-benar Official Licensed?",
    answer:
      "Ya. Johnson Indonesia adalah partner official untuk distribusi footwear Naruto Shippuden di Indonesia. Certificate of authenticity included di setiap order.",
  },
  {
    question: "Kalau size salah, bisa ditukar?",
    answer:
      "Bisa. Free size exchange 1x dalam 7 hari. Syarat: sepatu belum dipakai, packaging lengkap.",
  },
  {
    question: "Metode pembayaran apa saja?",
    answer:
      "Transfer Bank (BCA/Mandiri/BRI/BNI), QRIS, GoPay, OVO, Dana, atau COD seluruh Indonesia.",
  },
  {
    question: "Berapa lama sampai?",
    answer:
      "Jawa 2-4 hari, luar Jawa 4-7 hari (JNE/J&T reguler). Express shipping tersedia untuk Jabodetabek.",
  },
];

function FAQItem({
  question,
  answer,
  index,
}: {
  question: string;
  answer: string;
  index: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <ScrollReveal delay={index * 80}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left bg-bg-card border border-border rounded-xl p-6 hover:border-accent-red/20 transition-all"
      >
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-text-primary font-semibold text-sm md:text-base">
            {question}
          </h3>
          <ChevronDown
            size={20}
            className={`text-text-muted shrink-0 transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
          />
        </div>
        <div
          className={`overflow-hidden transition-all duration-300 ${
            open ? "max-h-40 mt-4" : "max-h-0"
          }`}
        >
          <p className="text-text-secondary text-sm leading-relaxed">
            {answer}
          </p>
        </div>
      </button>
    </ScrollReveal>
  );
}

export default function FAQSection() {
  return (
    <section className="bg-bg-primary py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl md:text-5xl text-text-primary tracking-[2px]">
              QUESTIONS FROM OUR SHINOBI
            </h2>
          </div>
        </ScrollReveal>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              question={faq.question}
              answer={faq.answer}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
