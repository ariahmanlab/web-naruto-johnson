import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

export default function QuizTeaser() {
  return (
    <section className="bg-bg-card py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <ScrollReveal>
          <h2 className="font-display text-4xl md:text-5xl text-text-primary tracking-[2px] mb-4">
            FIND YOUR NINJA WAY
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <p className="text-text-secondary text-base mb-10">
            Jawab 3 pertanyaan. Temukan identitasmu.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <Link
            href="/quiz"
            className="inline-block border-2 border-accent-red text-text-primary px-10 py-4 rounded-lg font-semibold text-sm tracking-wide hover:bg-accent-red transition-all duration-300"
          >
            MULAI QUIZ
          </Link>
        </ScrollReveal>

        {/* 5 ninja dots */}
        <ScrollReveal delay={300}>
          <div className="flex items-center justify-center gap-4 mt-10">
            <div className="w-3 h-3 rounded-full bg-naruto" />
            <div className="w-3 h-3 rounded-full bg-sasuke" />
            <div className="w-3 h-3 rounded-full bg-sakura" />
            <div className="w-3 h-3 rounded-full bg-kakashi" />
            <div className="w-3 h-3 rounded-full bg-itachi" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
