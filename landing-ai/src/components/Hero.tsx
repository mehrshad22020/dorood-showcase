import { useEffect, useState } from "react";
import {
  Archive,
  DoorOpen,
  Hand,
  MessageSquare,
  Mic,
  MicOff,
  MonitorUp,
  PenLine,
  PhoneOff,
  ShieldCheck,
  Video,
  Wifi,
} from "lucide-react";
import { Avatar, Btn } from "./ui";
import { fa, mmss } from "../lib/fa";

const msgs = [
  { n: "سارا", t: "استاد، مرحلهٔ دوم رو دوباره توضیح می‌دید؟", h: 330 },
  { n: "معلم", t: "حتماً؛ همین‌جا روی برد می‌نویسم ✍️", h: 220 },
  { n: "امیر", t: "عالی شد، متوجه شدم. ممنون!", h: 160 },
  { n: "نگار", t: "فایل PDF تمرین‌ها رو هم می‌ذارید؟", h: 20 },
];

function LiveClassMock() {
  const [sec, setSec] = useState(754);
  const [shown, setShown] = useState(2);
  useEffect(() => {
    const t = setInterval(() => setSec((s) => s + 1), 1000);
    const m = setInterval(() => setShown((s) => (s >= msgs.length ? 1 : s + 1)), 2800);
    return () => {
      clearInterval(t);
      clearInterval(m);
    };
  }, []);

  const tiles = [
    { n: "معلم", hue: 220, speaking: true, muted: false },
    { n: "سارا", hue: 330, hand: true, muted: false },
    { n: "امیر", hue: 160, muted: false },
    { n: "نگار", hue: 20, muted: true },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      {/* floating chips */}
      <div className="card animate-float absolute -top-5 end-2 z-20 hidden items-center gap-2 px-3.5 py-2 text-xs font-bold sm:flex" style={{ borderRadius: 14 }}>
        <DoorOpen size={16} className="text-blue-text" />
        اتاق انتظار · {fa(3)} نفر در صف
      </div>
      <div className="card animate-float-slow absolute -bottom-5 start-0 z-20 hidden items-center gap-2 px-3.5 py-2 text-xs font-bold sm:flex sm:-start-6" style={{ borderRadius: 14 }}>
        <Wifi size={16} className="text-emerald-500" />
        گزارش شبکه: عالی
      </div>
      <div className="card animate-float absolute -bottom-6 end-6 z-20 hidden items-center gap-2 px-3.5 py-2 text-xs font-bold sm:flex" style={{ borderRadius: 14, animationDelay: "-2s" }}>
        <Archive size={16} className="text-blue-text" />
        آرشیو ضبط {fa(40)} روزه
      </div>

      <div className="card-lg overflow-hidden" style={{ boxShadow: "var(--shadow-lg)" }}>
        {/* title bar */}
        <div className="flex items-center justify-between border-b border-line bg-tint/60 px-4 py-2.5">
          <div className="flex items-center gap-1.5" dir="ltr">
            <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="text-[13px] font-bold">ریاضی · دهم الف</div>
          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="flex items-center gap-1 text-red-500">
              <span className="animate-rec h-2 w-2 rounded-full bg-red-500" />
              ضبط
            </span>
            <span className="tabular-nums text-soft">{mmss(sec)}</span>
          </div>
        </div>

        <div className="grid grid-cols-[1fr_88px] gap-2.5 p-3 sm:grid-cols-[1fr_104px]">
          {/* whiteboard */}
          <div className="relative overflow-hidden rounded-xl border border-line bg-bg">
            <div className="absolute start-2.5 top-2 z-10 flex items-center gap-1 rounded-lg bg-surface px-2 py-1 text-[11px] font-bold text-soft shadow-sm">
              <PenLine size={12} /> وایت‌برد مشترک
            </div>
            <svg viewBox="0 0 320 200" className="block w-full" aria-hidden>
              <defs>
                <pattern id="hg" width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="1" cy="1" r="1" fill="var(--line)" />
                </pattern>
              </defs>
              <rect width="320" height="200" fill="url(#hg)" />
              <g stroke="var(--soft)" strokeWidth="1.5" fill="none" strokeLinecap="round">
                <path d="M30 160 H292" />
                <path d="M160 30 V176" />
                <path d="M286 155 L294 160 L286 165" />
                <path d="M155 38 L160 30 L165 38" />
              </g>
              <path
                id="parab"
                d="M92 44 Q160 276 228 44"
                pathLength="1"
                fill="none"
                stroke="var(--blue-text)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="1 1"
              >
                <animate attributeName="stroke-dashoffset" values="1;0;0" keyTimes="0;0.7;1" dur="5s" repeatCount="indefinite" />
              </path>
              <circle r="6" fill="var(--blue-text)" opacity=".9">
                <animateMotion dur="5s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.7;1" calcMode="linear" path="M92 44 Q160 276 228 44" />
              </circle>
              <text x="204" y="78" fill="var(--ink)" fontSize="19" fontWeight="700" fontFamily="Vazirmatn" direction="ltr">
                y = x²
              </text>
              <path d="M50 52 l22 0 l-11 -20 z" fill="none" stroke="var(--soft)" strokeWidth="2" strokeLinejoin="round" opacity=".6" />
            </svg>
          </div>

          {/* tiles */}
          <div className="grid grid-rows-4 gap-2">
            {tiles.map((t) => (
              <div
                key={t.n}
                className={`relative flex items-center justify-center overflow-hidden rounded-xl border bg-tint ${
                  t.speaking ? "speaking border-blue" : "border-line"
                }`}
              >
                <Avatar name={t.n} hue={t.hue} size={34} />
                <span className="absolute bottom-1 start-1.5 text-[10px] font-bold text-soft">{t.n}</span>
                <span className="absolute end-1 top-1">
                  {t.muted ? <MicOff size={11} className="text-red-500" /> : <Mic size={11} className="text-blue-text" />}
                </span>
                {t.hand && <Hand size={14} className="animate-wave absolute start-1 top-1 text-amber-500" />}
              </div>
            ))}
          </div>
        </div>

        {/* chat */}
        <div className="mx-3 mb-3 min-h-[92px] space-y-1.5 overflow-hidden rounded-xl border border-line bg-bg p-2.5">
          {msgs.slice(Math.max(0, shown - 2), shown).map((m, i) => (
            <div key={`${m.n}-${shown}-${i}`} className="animate-pop flex items-start gap-2 text-[12.5px]">
              <Avatar name={m.n} hue={m.h} size={22} />
              <span>
                <b className="text-blue-text">{m.n}: </b>
                {m.t}
              </span>
            </div>
          ))}
        </div>

        {/* controls */}
        <div className="flex items-center justify-center gap-2 border-t border-line bg-tint/40 px-3 py-3">
          <button className="btn-icon" aria-pressed="true" aria-label="میکروفون"><Mic size={17} /></button>
          <button className="btn-icon" aria-pressed="true" aria-label="دوربین"><Video size={17} /></button>
          <button className="btn-icon" aria-label="اشتراک صفحه"><MonitorUp size={17} /></button>
          <button className="btn-icon" aria-label="دست بلند کردن"><Hand size={17} /></button>
          <button className="btn-icon" aria-label="چت"><MessageSquare size={17} /></button>
          <button className="btn-end ms-2" aria-label="پایان تماس"><PhoneOff size={19} /></button>
        </div>
      </div>
    </div>
  );
}

const marquee = [
  "کلاس زنده روی LiveKit SFU",
  "وایت‌برد مشترک",
  "حضور و غیاب با قانون ۱۰ دقیقه",
  "تقویم هفتگی جلالی",
  "ضبط و آرشیو ۴۰ روزه",
  "آزمون و بانک سؤال",
  "پرتال اولیا",
  "شهریه و پیامک",
  "طرح درس",
  "پروندهٔ دانش‌آموزی",
  "تیکت پشتیبانی",
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-10 pt-32 lg:pt-40">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-70" />
      <div
        className="pointer-events-none absolute -top-48 end-[-10%] h-[620px] w-[620px] rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--blue) 0%, transparent 65%)" }}
      />
      <div
        className="pointer-events-none absolute start-[-15%] top-60 h-[480px] w-[480px] rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #7c3aed 0%, transparent 65%)" }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-[1.02fr_1fr]">
        <div>
          <div className="animate-pop chip chip-line mb-6 !bg-surface !py-1.5 !text-[13px]">
            <ShieldCheck size={15} className="text-blue-text" />
            ثبت‌نام عمومی بسته است؛ ورود فقط با دعوت و دمو
          </div>
          <h1 className="animate-pop text-[2.9rem] leading-[1.25] sm:text-6xl lg:text-[4.4rem]" style={{ animationDelay: "80ms" }}>
            کلاس آنلاین مدرسه‌ات را <span className="text-grad">بی‌دغدغه</span> برگزار کن
          </h1>
          <p className="animate-pop mt-6 max-w-xl text-lg leading-9 text-soft" style={{ animationDelay: "160ms" }}>
            درود پلتفرم برگزاری کلاس آنلاین و جلسه برای مدارس و آموزشگاه‌هاست. کلاس زنده، حضور و غیاب دقیق، ضبط و آرشیو، تقویم جلالی، آزمون و دفتر مدرسه، همه کنار هم؛ آموزش کنار جلسه.
          </p>
          <div className="animate-pop mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: "240ms" }}>
            <Btn href="#demo" variant="primary" size="lg">
              درخواست دمو
            </Btn>
            <Btn href="#features" variant="outline" size="lg">
              امکانات را امتحان کن
            </Btn>
          </div>
          <div className="animate-pop mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6" style={{ animationDelay: "320ms" }}>
            {[
              ["≈ " + fa(270), "دانش‌آموز"],
              [fa(99) + "٪", "دسترس‌پذیری"],
              [fa(40) + " روز", "آرشیو ضبط"],
            ].map(([a, b]) => (
              <div key={b}>
                <div className="font-display text-3xl leading-tight text-ink">{a}</div>
                <div className="text-[13px] text-soft">{b}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 -z-10 rounded-[40px] bg-gradient-to-br from-blue/15 to-transparent blur-2xl" />
          <LiveClassMock />
        </div>
      </div>

      <div className="relative mt-20 overflow-hidden border-y border-line bg-surface/60 py-4 backdrop-blur">
        <div className="animate-marquee flex w-max gap-10">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap text-sm font-semibold text-soft">
              {m}
              <i className="h-1.5 w-1.5 rounded-full bg-blue/50" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
