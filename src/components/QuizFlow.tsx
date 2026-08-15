"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { getWhatsAppOrder } from "@/lib/utils";

type CharKey = "naruto" | "sasuke" | "sakura" | "kakashi" | "itachi";

interface QuizOption {
  text: string;
  character: CharKey;
  color?: string;
}

interface QuizQuestion {
  question: string;
  type: "text" | "color";
  options: QuizOption[];
}

const questions: QuizQuestion[] = [
  {
    question: "Saat menghadapi masalah, kamu...",
    type: "text",
    options: [
      { text: "Terjang langsung — pantang menyerah sampai berhasil", character: "naruto" },
      { text: "Hadapi sendiri, dengan tenang dan fokus", character: "sasuke" },
      { text: "Pikirkan matang, lalu bertindak presisi", character: "sakura" },
      { text: "Tetap tenang, lindungi tim di atas segalanya", character: "kakashi" },
      { text: "Ambil bebannya diam-diam demi orang lain", character: "itachi" },
    ],
  },
  {
    question: "Warna yang paling menggambarkan kamu...",
    type: "color",
    options: [
      { text: "Oranye", character: "naruto", color: "#F5751E" },
      { text: "Biru", character: "sasuke", color: "#3B4CCA" },
      { text: "Pink", character: "sakura", color: "#F06292" },
      { text: "Silver", character: "kakashi", color: "#B8C0CC" },
      { text: "Merah", character: "itachi", color: "#C0392B" },
    ],
  },
  {
    question: "Yang paling penting dalam hidup...",
    type: "text",
    options: [
      { text: "Diakui dan selalu menepati janji", character: "naruto" },
      { text: "Mencapai tujuan, apa pun caranya", character: "sasuke" },
      { text: "Tumbuh kuat dan melindungi yang kusayang", character: "sakura" },
      { text: "Teman — tak ada satu pun yang ditinggalkan", character: "kakashi" },
      { text: "Damai, walau harus berkorban dalam diam", character: "itachi" },
    ],
  },
];

const characterData: Record<
  CharKey,
  {
    name: string;
    breathing: string;
    tagline: string;
    color: string;
    sneakerName: string;
  }
> = {
  naruto: {
    name: "Uzumaki Naruto",
    breathing: "Rasengan",
    tagline: "Tidak pernah menyerah. Itu jalan ninjaku.",
    color: "#F5751E",
    sneakerName: "Sneakers Naruto",
  },
  sasuke: {
    name: "Uchiha Sasuke",
    breathing: "Chidori",
    tagline: "Kekuatan lahir dari kesendirian.",
    color: "#3B4CCA",
    sneakerName: "Sneakers Sasuke",
  },
  sakura: {
    name: "Haruno Sakura",
    breathing: "Medical Ninjutsu",
    tagline: "Tumbuh kuat — bukan untuk dilindungi.",
    color: "#F06292",
    sneakerName: "Sneakers Sakura",
  },
  kakashi: {
    name: "Hatake Kakashi",
    breathing: "Raikiri",
    tagline: "Teman, di atas segala aturan.",
    color: "#B8C0CC",
    sneakerName: "Sneakers Kakashi",
  },
  itachi: {
    name: "Uchiha Itachi",
    breathing: "Amaterasu",
    tagline: "Damai yang ditebus dengan pengorbanan diam.",
    color: "#C0392B",
    sneakerName: "Sneakers Itachi",
  },
};

export default function QuizFlow() {
  const [step, setStep] = useState<"welcome" | number | "result">("welcome");
  const [scores, setScores] = useState<Record<CharKey, number>>({
    naruto: 0,
    sasuke: 0,
    sakura: 0,
    kakashi: 0,
    itachi: 0,
  });
  const [showReveal, setShowReveal] = useState(false);

  const handleAnswer = (character: CharKey) => {
    setScores((prev) => ({ ...prev, [character]: prev[character] + 1 }));
    const currentStep = step as number;
    if (currentStep < questions.length - 1) {
      setStep(currentStep + 1);
    } else {
      setShowReveal(true);
      setTimeout(() => {
        setStep("result");
        setShowReveal(false);
      }, 1000);
    }
  };

  const getResult = (): CharKey => {
    return Object.entries(scores).reduce((a, b) =>
      b[1] > a[1] ? b : a
    )[0] as CharKey;
  };

  const resetQuiz = () => {
    setScores({ naruto: 0, sasuke: 0, sakura: 0, kakashi: 0, itachi: 0 });
    setStep("welcome");
  };

  // Reveal flash
  if (showReveal) {
    const result = getResult();
    return (
      <div
        className="min-h-[80vh] flex items-center justify-center animate-fade-in"
        style={{ backgroundColor: characterData[result].color }}
      >
        <div className="text-center">
          <div className="w-16 h-16 bg-white/20 rounded-full mx-auto animate-pulse" />
        </div>
      </div>
    );
  }

  // Welcome
  if (step === "welcome") {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center">
        <h1 className="font-display text-4xl md:text-6xl text-text-primary tracking-[3px] mb-4">
          FIND YOUR NINJA WAY
        </h1>
        <p className="text-text-secondary text-base mb-12">
          Jawab 3 pertanyaan. Temukan jalan ninjamu.
        </p>
        <button
          onClick={() => setStep(0)}
          className="bg-accent-red text-white px-12 py-4 rounded-lg font-bold text-sm tracking-wide hover:brightness-110 transition-all"
        >
          MULAI
        </button>
      </div>
    );
  }

  // Result
  if (step === "result") {
    const resultKey = getResult();
    const result = characterData[resultKey];

    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center animate-fade-in">
        <p
          className="text-xs uppercase tracking-[4px] mb-4"
          style={{ color: result.color }}
        >
          YOUR NINJA WAY
        </p>
        <h1 className="font-display text-4xl md:text-6xl text-text-primary tracking-[3px] mb-3">
          {result.name}
        </h1>
        <p
          className="text-sm uppercase tracking-[3px] mb-4"
          style={{ color: result.color }}
        >
          {result.breathing}
        </p>
        <p className="text-text-secondary text-lg italic mb-12 max-w-md">
          &ldquo;{result.tagline}&rdquo;
        </p>

        {/* Character image */}
        <div className="relative w-[200px] h-[300px] mb-10">
          <Image
            src={`/images/characters/${resultKey}.webp`}
            alt={result.name}
            fill
            className="object-contain drop-shadow-[0_0_30px_rgba(0,0,0,0.5)]"
            sizes="200px"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href={getWhatsAppOrder(result.sneakerName, resultKey)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#25D366] text-white px-10 py-4 rounded-lg font-bold text-sm tracking-wide hover:brightness-110 transition-all"
          >
            <MessageCircle size={18} />
            ORDER VIA WHATSAPP
          </a>
          <Link
            href={`/character/${resultKey}`}
            className="border border-border text-text-primary px-10 py-4 rounded-lg text-sm hover:bg-bg-elevated transition-all"
          >
            VIEW CHARACTER
          </Link>
        </div>

        <div className="flex gap-4 mt-8">
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: `My Ninja Way: ${result.name}`,
                  text: `I'm ${result.name} (${result.breathing})! Find your ninja way too!`,
                  url: window.location.href,
                });
              } else {
                navigator.clipboard.writeText(window.location.href);
              }
            }}
            className="text-text-secondary text-sm hover:text-text-primary transition-colors"
          >
            SHARE RESULT
          </button>
          <button
            onClick={resetQuiz}
            className="text-text-secondary text-sm hover:text-text-primary transition-colors"
          >
            TRY AGAIN
          </button>
        </div>
      </div>
    );
  }

  // Questions
  const q = questions[step as number];
  const questionNum = (step as number) + 1;

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center animate-fade-in">
      {/* Progress */}
      <div className="flex items-center gap-2 mb-12">
        {questions.map((_, i) => (
          <div
            key={i}
            className={`w-8 h-1 rounded-full transition-all ${
              i <= (step as number) ? "bg-accent-red" : "bg-border"
            }`}
          />
        ))}
      </div>

      <p className="text-text-muted text-xs uppercase tracking-wider mb-4">
        PERTANYAAN {questionNum} / {questions.length}
      </p>

      <h2 className="font-display text-2xl md:text-4xl text-text-primary tracking-[2px] mb-12 max-w-lg">
        {q.question}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl w-full">
        {q.options.map((option) => (
          <button
            key={option.character}
            onClick={() => handleAnswer(option.character)}
            className="group relative bg-bg-card border border-border rounded-xl p-6 text-left hover:border-accent-red/50 hover:bg-bg-elevated transition-all duration-300"
          >
            {q.type === "color" && (
              <div
                className="w-10 h-10 rounded-full mb-4 mx-auto transition-transform group-hover:scale-110"
                style={{ backgroundColor: option.color }}
              />
            )}
            <p className="text-text-primary text-sm text-center">{option.text}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
