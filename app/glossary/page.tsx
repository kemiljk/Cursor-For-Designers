import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GlossaryContent } from "@/components/features/GlossaryContent";

export const metadata: Metadata = {
  title: "Glossary | Cursor for Designers",
  description:
    "Designer-friendly definitions for all the technical terms you'll encounter on your coding journey.",
};

export default function GlossaryPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-bg-secondary border-b border-text-muted/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
            <h1 className="text-4xl sm:text-5xl font-bold text-text-primary mb-4">
              Glossary
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl">
              Designer-friendly definitions for all the technical terms you&apos;ll 
              encounter on your coding journey.
            </p>
          </div>
        </section>

        <GlossaryContent />
      </main>

      <Footer />
    </div>
  );
}
