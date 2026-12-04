import { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { JOURNEY_BEATS } from "../data/content";
import { Reveal, SectionHead } from "./ui";

/**
 * Block 4 — scroll journey 07:45 → 20:00.
 * Travelling-dash flow diagram (hamishe H1 + pentai P3/P4): a gold progress
 * line draws down the day as you scroll; each beat expands on click.
 * The auto-rotating stack is used for school-day beats (no invented quotes).
 */

const FLOW_PILLS = [
  "ثبت‌نام",
  "ورود به کلاس زنده",
  "حضور",
  "تمرین",
  "بازخورد",
  "گزارش",
];

export default function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.6"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25, bounce: 0 });
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="journey" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24">
      <SectionHead
        kicker="یک روز مدرسه"
        title="یک روز مدرسه، از ۰۷:۴۵ تا ۲۰:۰۰"
        lead="روز مدرسه یک توالی است: حضور، کلاس زنده، آزمون، تکلیف، گزارش. با اسکرول، خط روز جلو می‌رود؛ روی هر لحظه بزنید تا باز شود."
      />

      {/* flow pills (pentai P4) */}
      <Reveal className="mt-10">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {FLOW_PILLS.map((p, i) => (
            <span key={p} className="flex items-center gap-2">
              <span
                className={`rounded-full px-4 py-2 text-sm font-extrabold ${
                  i === 1
                    ? "bg-trust text-white"
                    : "border border-line-dark bg-card text-ink"
                }`}
              >
                {p}
              </span>
              {i < FLOW_PILLS.length - 1 ? (
                <span className="text-gold-dark" aria-hidden>
                  ←
                </span>
              ) : null}
            </span>
          ))}
        </div>
      </Reveal>

      <div ref={ref} className="relative mx-auto mt-12 max-w-3xl">
        {/* the day line: dashed track + travelling gold fill */}
        <div
          aria-hidden
          className="absolute bottom-6 start-[19px] top-6 w-px bg-line-dark sm:start-[27px]"
        />
        <svg
          aria-hidden
          className="absolute bottom-6 start-[18px] top-6 h-[calc(100%-3rem)] w-[3px] sm:start-[26px]"
          preserveAspectRatio="none"
          viewBox="0 0 3 100"
        >
          <line
            x1="1.5"
            y1="0"
            x2="1.5"
            y2="100"
            stroke="#1D4ED8"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            className="dash-flow"
          />
        </svg>
        <motion.div
          aria-hidden
          style={{ scaleY: progress }}
          className="absolute bottom-6 start-[19px] top-6 w-[3px] origin-top rounded-full bg-gold sm:start-[27px]"
        />
        <ol className="space-y-4">
          {JOURNEY_BEATS.map((b, i) => {
            const isOpen = open === i;
            return (
              <li key={b.time} className="relative ps-14 sm:ps-20">
                <Reveal delay={i * 0.05}>
                  <span
                    aria-hidden
                    className={`absolute start-0 top-5 flex size-10 items-center justify-center rounded-full border-2 text-sm font-black sm:size-14 sm:text-base ${
                      isOpen
                        ? "border-gold bg-gold text-on-gold"
                        : "border-line-dark bg-card text-trust"
                    }`}
                  >
                    {["۰۱", "۰۲", "۰۳", "۰۴", "۰۵", "۰۶"][i]}
                  </span>
                  <button
                    type="button"
                    data-testid={`journey-beat-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className={`pressable lift w-full rounded-[24px] p-5 text-start ${
                      isOpen ? "glass-gold" : "glass"
                    }`}
                  >
                    <span className="flex flex-wrap items-baseline gap-x-3">
                      <span className="tnum text-lg font-black text-trust">{b.time}</span>
                      <span className="text-lg font-extrabold text-ink">{b.title}</span>
                      <span className="faq-chevron ms-auto text-muted" aria-hidden>
                        ⌄
                      </span>
                    </span>
                    <span className="mt-2 block text-sm leading-7 text-muted">{b.detail}</span>
                    {isOpen ? (
                      <span className="mt-3 flex flex-wrap gap-2">
                        {b.facts.map((f) => (
                          <span
                            key={f}
                            className="rounded-full bg-card px-3 py-1 text-xs font-bold text-trust ring-1 ring-line"
                          >
                            {f}
                          </span>
                        ))}
                      </span>
                    ) : null}
                  </button>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="mt-8 text-center text-sm text-faint">
        لحظه‌های یک روز نمونهٔ مدرسه — همان‌طور که در درود می‌گذرد.
      </p>
    </section>
  );
}
