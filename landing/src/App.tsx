import { MotionConfig } from "motion/react";
import { Toaster } from "sonner";
import Hero from "./components/Hero";
import LiveRoom from "./components/LiveRoom";
import Roles from "./components/Roles";
import Journey from "./components/Journey";
import NetSim from "./components/NetSim";
import Timetable from "./components/Timetable";
import Pricing from "./components/Pricing";
import VsCompare from "./components/VsCompare";
import Faq from "./components/Faq";
import DemoForm from "./components/DemoForm";
import { Footer, Nav } from "./components/Chrome";
import { Reveal } from "./components/ui";

/**
 * Dorood landing — round 7: real copy (r7-real-copy.md) + glass surfaces.
 * Hero is the repo's own H1; every demo is labelled a sample.
 * Every block below the hero is something the visitor can DO.
 * No live-rooms section, no /api/rooms/live, no real product screenshots.
 * Prices from PLAN_SEEDS, FAQ answers verbatim, Vazirmatn only,
 * trust-blue + gold + ink + paper only.
 */
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-paper text-ink">
        <Nav />
        <main>
          <Hero />
          <LiveRoom />
          <Roles />
          <Journey />
          <NetSim />
          <Timetable />
          <Pricing />
          <VsCompare />
          <Faq />
          {/* closing band: the manifesto line returns, once */}
          <div className="glass-gold border-y border-gold/40">
            <Reveal className="mx-auto max-w-3xl px-4 py-12 text-center sm:px-6">
              <p className="text-2xl font-black leading-[1.6] text-ink sm:text-3xl">
                تصمیم را با دیدن کلاس خودتان بگیرید.
              </p>
              <p className="mt-3 text-base leading-8 text-muted">
                جلسهٔ دمو را با برنامهٔ واقعی مدرسهٔ خودتان تست کنید؛ بعد
                قرارداد امضا و راه‌اندازی آغاز می‌شود.
              </p>
            </Reveal>
          </div>
          <DemoForm />
        </main>
        <Footer />
        <Toaster
          dir="rtl"
          position="bottom-center"
          richColors
          closeButton
          toastOptions={{
            style: { fontFamily: "Vazirmatn, Tahoma, sans-serif", fontSize: "15px" },
          }}
        />
      </div>
    </MotionConfig>
  );
}
