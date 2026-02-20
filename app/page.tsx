import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/features/Hero";
import { Outcomes } from "@/components/features/Outcomes";
import { CourseTimeline } from "@/components/features/CourseTimeline";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Outcomes />
        <CourseTimeline />
      </main>
      <Footer />
    </div>
  );
}
