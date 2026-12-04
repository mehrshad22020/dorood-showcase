import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import { toast } from "sonner";
import { faDigits } from "../lib/jalaali";
import { mmss, Reveal, SectionHead, useTicker } from "./ui";

/**
 * Block 2 — a playable live room. LOCAL simulation only: no API, no real
 * rooms, no /api/rooms/live. Labelled as such on the page.
 * (ClassIn scroll-animated live-room mockup + vibefarsi playground.)
 */

const STUDENTS = ["معلم", "دانش‌آموز ۱", "دانش‌آموز ۲", "دانش‌آموز ۳", "دانش‌آموز ۴"];
const TILE_COLORS = [
  "bg-trust",
  "bg-gold text-on-gold",
  "bg-ink-deep",
  "bg-trust-dark",
  "bg-ink",
];

const SUMMARY_TEXT =
  "خلاصهٔ خودکار کلاس: خلاصهٔ درس، تکلیف و زمان رفع اشکال — نمونهٔ نمایشی، نه خلاصهٔ یک کلاس واقعی.";

function TypewriterSummary() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setN(SUMMARY_TEXT.length);
      return;
    }
    const t = window.setInterval(() => {
      setN((v) => {
        if (v >= SUMMARY_TEXT.length) {
          window.clearInterval(t);
          return v;
        }
        return v + 1;
      });
    }, 28);
    return () => window.clearInterval(t);
  }, [inView, reduce]);
  return (
    <div
      ref={ref}
      className="glass-gold rounded-2xl p-4"
      aria-live="polite"
    >
      <p className="text-sm font-extrabold text-ink">خلاصهٔ خودکار کلاس</p>
      <p className="mt-2 min-h-14 text-sm leading-7 text-muted">
        {SUMMARY_TEXT.slice(0, n)}
        {n < SUMMARY_TEXT.length ? (
          <span className="animate-pulse text-trust">▍</span>
        ) : null}
      </p>
      <p className="mt-1 text-xs text-faint">
        این خلاصه به‌صورت خودکار از کلاس ساخته می‌شود — نمونهٔ نمایشی.
      </p>
    </div>
  );
}

export default function LiveRoom() {
  const [handRaised, setHandRaised] = useState(false);
  const [present, setPresent] = useState(24);
  const [recording, setRecording] = useState(true);
  const elapsed = useTicker(recording, 14 * 60 + 32);
  const [chat, setChat] = useState<{ who: string; text: string }[]>([
    { who: "معلم", text: "سلام؛ به کلاس نمونه خوش آمدید." },
    { who: "دانش‌آموز ۲", text: "سؤال‌ها را در Q&A بنویسید؛ چت برای گفت‌وگوست." },
  ]);
  const [draft, setDraft] = useState("");
  const [chatParent] = useAutoAnimate<HTMLDivElement>();

  // Attendance ticks up on its own (ClassIn device) until the room is full.
  useEffect(() => {
    const t = window.setInterval(
      () => setPresent((p) => (p >= 30 ? 30 : p + 1)),
      5000,
    );
    return () => window.clearInterval(t);
  }, []);

  function raiseHand() {
    setHandRaised((h) => {
      if (!h) {
        toast.success("دست شما بالا رفت — معلم شما را می‌بیند.");
      }
      return !h;
    });
  }

  function sendChat(e: React.FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setChat((c) => [...c, { who: "شما", text }]);
    setDraft("");
  }

  async function copyLink() {
    const link = "https://doroodapp.ir/class/demo";
    try {
      await navigator.clipboard.writeText(link);
      toast.success("لینک کلاس کپی شد.");
    } catch {
      toast.success(`لینک کلاس: ${link}`);
    }
  }

  return (
    <section id="live-room" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24">
      <SectionHead
        kicker="کلاس زنده — نمونهٔ نمایشی"
        title="کلاس زنده را امتحان کنید"
        lead="این یک کلاس واقعی نیست؛ یک شبیه‌سازی است که روی همین صفحه کار می‌کند. دستتان را بالا بگیرید، حضور را ببینید که بالا می‌رود، یک خط در چت بنویسید."
      />
      <Reveal className="mt-10">
        <div className="glass overflow-hidden rounded-[24px]">
          {/* room chrome */}
          <div className="flex flex-wrap items-center gap-3 border-b border-line bg-surface px-4 py-3 sm:px-5">
            <span className="flex items-center gap-2 rounded-full bg-live/10 px-3 py-1 text-xs font-extrabold text-live">
              <span className="pulse-dot inline-block size-2 rounded-full bg-live" aria-hidden />
              زنده
            </span>
            <span className="text-sm font-extrabold text-ink">
              کلاس نمونه · شبیه‌سازی
            </span>
            <span className="tnum ms-auto text-sm font-bold text-muted">
              {mmss(elapsed)}
            </span>
            <button
              type="button"
              onClick={() => {
                setRecording((r) => !r);
                toast(recording ? "ضبط متوقف شد." : "ضبط شروع شد.");
              }}
              data-testid="live-rec-toggle"
              className="pressable min-h-11 rounded-full border border-line bg-card px-4 text-sm font-bold text-ink"
            >
              {recording ? "توقف ضبط" : "شروع ضبط"}
            </button>
            <span className="rounded-full bg-trust-tint px-3 py-1 text-xs font-bold text-trust">
              شبیه‌سازی — دادهٔ نمایشی
            </span>
          </div>

          <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[1fr_320px]">
            {/* stage */}
            <div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {STUDENTS.map((s, i) => (
                  <div
                    key={s}
                    className={`relative flex min-h-28 flex-col items-center justify-center rounded-2xl p-3 text-white ${
                      TILE_COLORS[i]
                    } ${i === 0 ? "col-span-2 sm:col-span-1" : ""}`}
                  >
                    <span className="flex size-11 items-center justify-center rounded-full bg-white/25 text-lg font-black">
                      {s === "معلم" ? "م" : faDigits(i)}
                    </span>
                    <span className="mt-2 text-sm font-bold">{s}</span>
                    <span className="text-xs text-white/75">
                      {i === 0 ? "در حال صحبت" : "در کلاس"}
                    </span>
                    {i === 4 && handRaised ? (
                      <span
                        data-testid="live-hand-badge"
                        className="absolute -top-2 start-2 rounded-full bg-gold px-2.5 py-1 text-xs font-extrabold text-on-gold shadow"
                      >
                        دست بالا
                      </span>
                    ) : null}
                  </div>
                ))}
                {/* you */}
                <div
                  className={`relative flex min-h-28 flex-col items-center justify-center rounded-2xl border-2 border-dashed p-3 ${
                    handRaised ? "border-gold bg-gold-tint" : "border-line-dark bg-surface"
                  }`}
                >
                  <span className="flex size-11 items-center justify-center rounded-full bg-gold text-lg font-black text-on-gold">
                    ش
                  </span>
                  <span className="mt-2 text-sm font-bold text-ink">شما</span>
                  <span className="text-xs text-muted">
                    {handRaised ? "دست شما بالاست" : "میهمان کلاس"}
                  </span>
                  {handRaised ? (
                    <span className="absolute -top-2 start-2 rounded-full bg-gold px-2.5 py-1 text-xs font-extrabold text-on-gold shadow">
                      دست بالا
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  data-testid="live-raise-hand"
                  onClick={raiseHand}
                  aria-pressed={handRaised}
                  className={`pressable min-h-12 rounded-full px-6 text-base font-extrabold ${
                    handRaised
                      ? "bg-gold text-on-gold"
                      : "bg-trust text-white"
                  }`}
                >
                  {handRaised ? "دست را پایین بیاور" : "دستم را بالا می‌گیرم"}
                </button>
                <button
                  type="button"
                  data-testid="live-copy-link"
                  onClick={copyLink}
                  className="pressable min-h-12 rounded-full border-2 border-line-dark bg-card px-5 text-base font-bold text-ink"
                >
                  کپی لینک کلاس
                </button>
                <span className="ms-auto flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-bold text-ink">
                  حضور:
                  <span data-testid="live-attendance" className="tnum text-trust">
                    {faDigits(present)} از ۳۰
                  </span>
                </span>
              </div>

              <div className="mt-5">
                <TypewriterSummary />
              </div>
            </div>

            {/* chat */}
            <div className="flex flex-col rounded-2xl border border-line bg-surface">
              <p className="border-b border-line px-4 py-3 text-sm font-extrabold text-ink">
                چت کلاس
              </p>
              <div
                ref={chatParent}
                className="flex min-h-56 flex-1 flex-col gap-2 overflow-y-auto p-4"
                aria-live="polite"
              >
                <AnimatePresence initial={false}>
                  {chat.map((m, i) => (
                    <motion.div
                      key={`${m.who}-${i}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-7 ${
                        m.who === "شما"
                          ? "self-start rounded-ss-sm bg-trust text-white"
                          : "self-start rounded-ss-sm bg-card text-ink shadow-sm"
                      }`}
                    >
                      <span className="block text-xs font-bold opacity-75">{m.who}</span>
                      {m.text}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
              <form onSubmit={sendChat} className="flex gap-2 border-t border-line p-3">
                <label htmlFor="live-chat-input" className="sr-only">
                  پیام در چت کلاس
                </label>
                <input
                  id="live-chat-input"
                  data-testid="live-chat-input"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="یک خط بنویسید…"
                  className="min-h-11 flex-1 rounded-full border border-line-dark bg-card px-4 text-base text-ink placeholder:text-faint"
                />
                <button
                  type="submit"
                  data-testid="live-chat-send"
                  className="pressable min-h-11 min-w-11 rounded-full bg-trust px-4 text-sm font-extrabold text-white"
                >
                  ارسال
                </button>
              </form>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
