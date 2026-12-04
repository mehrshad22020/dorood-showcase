import { useEffect, useState } from "react";
import { faDigits } from "../lib/jalaali";
import { Reveal, SectionHead } from "./ui";

/**
 * Block 5 — weak-internet simulator (invented for Dorood; source text is
 * FAQ answer 22, quoted verbatim below the simulator).
 * Drag the speed slider; the class adapts LIVE: video drops, audio stays,
 * board stays, reconnects by itself.
 */

type NetState = "good" | "medium" | "weak" | "reconnecting" | "reconnected";

function stateFor(mbps: number): NetState {
  if (mbps >= 5) return "good";
  if (mbps >= 2) return "medium";
  if (mbps >= 0.5) return "weak";
  return "reconnecting";
}

const STATE_COPY: Record<NetState, { label: string; detail: string; tone: string }> = {
  good: {
    label: "اینترنت خوب",
    detail: "تصویر با کیفیت بالا، صدا و تخته پایدار.",
    tone: "bg-ok/10 text-ok",
  },
  medium: {
    label: "اینترنت متوسط",
    detail: "کیفیت تصویر خودکار پایین آمد تا صدا و تخته پایدار بمانند.",
    tone: "bg-gold-tint text-gold-dark",
  },
  weak: {
    label: "اینترنت ضعیف",
    detail: "تصویر خاموش شد؛ صدا و تخته همچنان پایدارند — کلاس ادامه دارد.",
    tone: "bg-gold-tint text-gold-dark",
  },
  reconnecting: {
    label: "در حال اتصال دوباره…",
    detail: "اتصال قطع شد؛ درود خودش دوباره وصل می‌شود.",
    tone: "bg-live/10 text-live",
  },
  reconnected: {
    label: "وصل شد — از همان‌جا",
    detail: "کلاس از همان‌جایی ادامه پیدا می‌کند که قطع شده بود.",
    tone: "bg-ok/10 text-ok",
  },
};

export default function NetSim() {
  const [mbps, setMbps] = useState(8);
  const [state, setState] = useState<NetState>("good");

  useEffect(() => {
    const s = stateFor(mbps);
    if (s === "reconnecting") {
      setState("reconnecting");
      const t = window.setTimeout(() => setState("reconnected"), 2500);
      return () => window.clearTimeout(t);
    }
    setState(s);
  }, [mbps]);

  const videoOn = state === "good" || state === "medium" || state === "reconnected";
  const videoLow = state === "medium";
  const copy = STATE_COPY[state];

  return (
    <section id="net" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24">
      <SectionHead
        kicker="وقتی اینترنت ضعیف است"
        title="اینترنت ضعیف است؛ کلاس به هم نمی‌ریزد"
        lead="نوار سرعت را پایین بکشید: تصویر می‌رود، صدا می‌ماند، تخته می‌ماند — و اگر قطع شد، خودش وصل می‌شود."
      />
      <Reveal className="mt-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          {/* controls */}
          <div className="glass rounded-[24px] p-6">
            <label htmlFor="net-speed" className="flex items-baseline justify-between">
              <span className="text-base font-extrabold text-ink">سرعت اینترنت مدرسه</span>
              <span className="tnum text-2xl font-black text-trust">
                {faDigits(mbps.toFixed(1))} <span className="text-sm font-bold">مگابیت</span>
              </span>
            </label>
            <input
              id="net-speed"
              data-testid="net-slider"
              type="range"
              min={0.2}
              max={10}
              step={0.1}
              value={mbps}
              onChange={(e) => setMbps(Number(e.target.value))}
              style={{ ["--fill" as string]: `${((mbps - 0.2) / 9.8) * 100}%` }}
              className="mt-4"
              aria-valuetext={`${faDigits(mbps.toFixed(1))} مگابیت بر ثانیه`}
            />
            <div className="mt-2 flex justify-between text-xs text-faint">
              <span>۰٫۲ — قطع و وصل</span>
              <span>۱۰ — عالی</span>
            </div>
            <div
              data-testid="net-state"
              className={`mt-6 rounded-2xl p-4 ${copy.tone}`}
              aria-live="polite"
            >
              <p className="text-base font-extrabold">{copy.label}</p>
              <p className="mt-1 text-sm leading-7">{copy.detail}</p>
            </div>
            <ul className="mt-5 space-y-2 text-sm leading-7 text-muted">
              <li className="flex gap-2">
                <span aria-hidden>{videoOn ? "✓" : "—"}</span>
                تصویر: {state === "good" ? "با کیفیت بالا" : videoLow ? "کیفیت پایین" : state === "reconnected" ? "برگشت" : "خاموش — صدا ادامه دارد"}
              </li>
              <li className="flex gap-2">
                <span aria-hidden>✓</span>
                صدا: پایدار
              </li>
              <li className="flex gap-2">
                <span aria-hidden>✓</span>
                تخته: پایدار
              </li>
            </ul>
          </div>

          {/* the class, adapting live */}
          <div className="glass overflow-hidden rounded-[24px]">
            <div className="flex items-center gap-2 border-b border-line bg-surface px-4 py-3">
              <span className="flex items-center gap-2 rounded-full bg-trust-tint px-3 py-1 text-xs font-extrabold text-trust">
                کلاس زنده — شبیه‌سازی
              </span>
              <span className="ms-auto text-xs font-bold text-muted">
                {state === "reconnecting" ? "در حال اتصال…" : "متصل"}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 p-4">
              <div
                className={`flex min-h-32 flex-col items-center justify-center rounded-2xl p-3 text-white transition-opacity ${
                  videoOn ? "bg-trust" : "bg-ink/40"
                }`}
                aria-label={videoOn ? "تصویر معلم روشن است" : "تصویر معلم خاموش است"}
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-white/25 text-base font-black">م</span>
                <span className="mt-2 text-sm font-bold">معلم</span>
                <span className="text-xs text-white/75">
                  {videoOn ? (videoLow ? "تصویر — کیفیت پایین" : "تصویر — روشن") : "تصویر خاموش"}
                </span>
              </div>
              <div className="flex min-h-32 flex-col rounded-2xl border border-line bg-surface p-3">
                <span className="text-sm font-extrabold text-ink">تخته</span>
                <span className="mt-2 text-sm font-bold text-trust">
                  تختهٔ سفید — نمونهٔ نمایشی
                </span>
                <span className="mt-1 text-xs leading-6 text-muted">
                  تخته همیشه می‌ماند؛ حتی وقتی تصویر رفت.
                </span>
              </div>
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className={`flex min-h-24 items-center justify-center gap-3 rounded-2xl p-3 ${
                    videoOn ? "bg-ink-deep text-white" : "bg-surface text-ink"
                  }`}
                >
                  <span className="flex size-9 items-center justify-center rounded-full bg-white/20 text-sm font-black">
                    {faDigits(i + 1)}
                  </span>
                  <span className="text-sm font-bold">دانش‌آموز {faDigits(i + 1)}</span>
                  <span className="flex items-end gap-0.5" aria-label="صدا فعال است">
                    {[6, 10, 4].map((h, j) => (
                      <span
                        key={j}
                        className="w-1 animate-pulse rounded-full bg-gold"
                        style={{ height: `${h + (videoOn ? 4 : 0)}px`, animationDelay: `${j * 0.2}s` }}
                      />
                    ))}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
      <Reveal className="mx-auto mt-8 max-w-3xl">
        <blockquote className="glass-gold rounded-[24px] p-5 text-center">
          <p className="text-base leading-8 text-ink">
            «درود برای همین موقعیت ساخته شده: کیفیت تصویر خودکار پایین می‌آید تا
            صدا و تخته پایدار بمانند؛ اگر اتصال قطع و وصل شود، خودکار دوباره
            وصل می‌شوید و کلاس از همان‌جا ادامه پیدا می‌کند.»
          </p>
          <footer className="mt-2 text-sm text-faint">
            — پاسخ پرسش «اینترنت مدرسه ضعیف است؛ کلاس به هم می‌ریزد؟»
          </footer>
        </blockquote>
      </Reveal>
    </section>
  );
}
