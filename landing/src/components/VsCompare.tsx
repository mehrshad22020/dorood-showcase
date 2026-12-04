import { useRef, useState } from "react";
import { VS_ROWS } from "../data/content";
import { faDigits } from "../lib/jalaali";
import { Reveal, SectionHead } from "./ui";

/**
 * Block 8 — old-vs-new VS grid with a draggable divider
 * (pentai P6 + vibefarsi compare-slider). Drag the handle (mouse or touch);
 * arrow keys move it too. The «بعد» side is revealed as you drag.
 */

function Rows({ tone }: { tone: "before" | "after" }) {
  return (
    <ul className="space-y-3 p-5 sm:p-6">
      {VS_ROWS.map((r) => (
        <li
          key={r.before}
          className={`flex items-start gap-3 rounded-2xl p-3.5 text-sm leading-7 ${
            tone === "before"
              ? "glass text-muted"
              : "glass-blue text-white"
          }`}
        >
          <span
            aria-hidden
            className={`mt-1.5 flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-black ${
              tone === "before" ? "bg-surface text-faint" : "bg-gold text-on-gold"
            }`}
          >
            {tone === "before" ? "✕" : "✓"}
          </span>
          {tone === "before" ? r.before : r.after}
        </li>
      ))}
    </ul>
  );
}

export default function VsCompare() {
  // pct = how much of the container (from the right, RTL start) shows «قبل».
  const [pct, setPct] = useState(50);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  function setFromClientX(clientX: number) {
    const el = trackRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const fromRight = ((r.right - clientX) / r.width) * 100;
    setPct(Math.min(92, Math.max(8, Math.round(fromRight))));
  }

  return (
    <section id="compare" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24">
      <SectionHead
        kicker="قبل و بعد"
        title="یک روز مدرسه، قبل و بعد از درود"
        lead="خط وسط را بگیرید و به چپ و راست بکشید — «قبل» جایش را به «بعد» می‌دهد."
      />
      <Reveal className="mt-10">
        <div
          ref={trackRef}
          data-testid="vs-track"
          className="relative select-none overflow-hidden rounded-[20px] border border-line shadow-[0_20px_50px_-20px_rgb(11_27_58/0.25)]"
          onPointerDown={(e) => {
            dragging.current = true;
            (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
            setFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (dragging.current) setFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            dragging.current = false;
          }}
          onPointerCancel={() => {
            dragging.current = false;
          }}
        >
          {/* bottom layer: «بعد» (full) */}
          <div className="bg-[linear-gradient(145deg,#12275c_0%,#1d4ed8_100%)]">
            <div className="flex items-center justify-between px-5 pt-5 sm:px-6">
              <span className="rounded-full bg-gold px-4 py-1.5 text-sm font-extrabold text-on-gold">
                بعد — با درود
              </span>
              <span className="tnum text-sm font-bold text-white/80">
                {faDigits(100 - pct)}٪ بعد
              </span>
            </div>
            <Rows tone="after" />
          </div>
          {/* top layer: «قبل», clipped from the left so «بعد» shows through */}
          <div
            aria-hidden={false}
            className="absolute inset-0 bg-paper"
            style={{ clipPath: `inset(0 0 0 ${100 - pct}%)` }}
          >
            <div className="flex items-center justify-between px-5 pt-5 sm:px-6">
              <span className="rounded-full bg-surface px-4 py-1.5 text-sm font-extrabold text-ink ring-1 ring-line-dark">
                قبل — بدون درود
              </span>
              <span className="tnum text-sm font-bold text-faint">{faDigits(pct)}٪ قبل</span>
            </div>
            <Rows tone="before" />
          </div>
          {/* divider handle */}
          <div
            className="absolute inset-y-0 z-10"
            style={{ left: `${100 - pct}%` }}
            aria-hidden
          >
            <div className="absolute inset-y-0 -start-px w-0.5 bg-gold shadow-[0_0_0_1px_rgb(11_27_58/0.15)]" />
          </div>
          <button
            type="button"
            data-testid="vs-handle"
            role="slider"
            aria-label="خط مقایسهٔ قبل و بعد"
            aria-valuemin={8}
            aria-valuemax={92}
            aria-valuenow={Math.round(pct)}
            aria-valuetext={`${faDigits(Math.round(pct))} درصد قبل`}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") setPct((p) => Math.min(92, p + 5));
              if (e.key === "ArrowRight") setPct((p) => Math.max(8, p - 5));
            }}
            onPointerDown={(e) => {
              e.stopPropagation();
              dragging.current = true;
              (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (dragging.current) setFromClientX(e.clientX);
            }}
            onPointerUp={() => {
              dragging.current = false;
            }}
            className="vs-handle pressable absolute top-1/2 z-20 flex min-h-11 min-w-11 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink bg-gold text-lg font-black text-on-gold shadow-lg"
            style={{ left: `calc(${100 - pct}% - 22px)` }}
          >
            ↔
          </button>
        </div>
      </Reveal>
      <p className="mt-4 text-center text-sm text-faint">
        خط را بکشید — یا روی آن بایستید و با کلیدهای جهت‌دار حرکتش دهید.
      </p>
    </section>
  );
}
