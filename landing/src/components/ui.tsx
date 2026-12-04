import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  animate,
} from "motion/react";
import { faDigits } from "../lib/jalaali";

/** Reduced-motion-aware reveal: slides/scales become a plain render
    (opacity cross-fade at most) when the user prefers reduced motion,
    and content is never left at opacity 0. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.3, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({
  kicker,
  title,
  lead,
  id,
}: {
  kicker: string;
  title: string;
  lead?: string;
  id?: string;
}) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <p className="glass mb-3 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold text-trust">
        <span className="inline-block size-2 rounded-full bg-gold" aria-hidden />
        {kicker}
      </p>
      <h2
        id={id}
        className="text-3xl font-extrabold leading-[1.3] tracking-[-0.01em] text-ink sm:text-4xl"
      >
        {title}
      </h2>
      {lead ? (
        <p className="mt-3 text-base leading-8 text-muted">{lead}</p>
      ) : null}
    </Reveal>
  );
}

/** Count-up on view, Persian digits, tabular-nums. Real numbers only. */
export function CountUp({
  to,
  suffix = "",
  className,
}: {
  to: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setVal(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.2,
      ease: "easeOut",
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, reduce]);
  return (
    <span ref={ref} className={`tnum ${className ?? ""}`}>
      {faDigits(val)}
      {suffix}
    </span>
  );
}

/** Live ticking clock (mm:ss) for the class / recording timers. */
export function useTicker(running: boolean, startSeconds = 0): number {
  const [seconds, setSeconds] = useState(startSeconds);
  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [running]);
  return seconds;
}

export function mmss(total: number): string {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return faDigits(`${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`);
}
