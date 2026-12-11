import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { LiveExplorer } from "./components/LiveExplorer";
import { Infra } from "./components/Infra";
import { Attendance } from "./components/Attendance";
import { CalendarSection } from "./components/CalendarSection";
import { Recording } from "./components/Recording";
import { Academics } from "./components/Academics";
import { School } from "./components/School";
import { Parents } from "./components/Parents";
import { Pricing } from "./components/Pricing";
import { Honest } from "./components/Honest";
import { FAQ } from "./components/FAQ";
import { CTA, Footer } from "./components/CTA";

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Stats />
        <LiveExplorer />
        <Infra />
        <Attendance />
        <CalendarSection />
        <Recording />
        <Academics />
        <School />
        <Parents />
        <Pricing />
        <Honest />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
