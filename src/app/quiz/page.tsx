import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuizFlow from "@/components/QuizFlow";

export const metadata: Metadata = {
  title: "Find Your Ninja Way — Johnson × Naruto Shippuden Quiz",
  description:
    "Jawab 3 pertanyaan. Temukan jalan ninjamu. Naruto, Sasuke, Sakura, Kakashi, atau Itachi?",
};

export default function QuizPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-bg-primary pt-24">
        <QuizFlow />
      </main>
      <Footer />
    </>
  );
}
