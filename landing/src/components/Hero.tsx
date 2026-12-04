import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { toast } from "sonner";
import {
  faDigits,
  JALALI_MONTHS,
  jalaliMonthDays,
  jalaliWeekdayIndex,
  toJalaali,
} from "../lib/jalaali";
import { CountUp, mmss, useTicker } from "./ui";

/* ---------- scroll-fill headline (vibefarsi scroll-fill-text) ---------- */

function FillWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {word}
    </motion.span>
  );
}

function ScrollFillHeadline() {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    // Fully lit at page load (h1 top ≈ 0.3 of the viewport); the fill
    // replays reversibly only when the headline re-enters from below.
    offset: ["start 0.95", "start 0.45"],
  });
  const words = "کلاس آنلاینی که هوش مصنوعی در دلش نفس می‌کشد".split(" ");
  if (reduce) {
    return (
      <h1
        ref={ref}
        className="text-4xl font-black leading-[1.35] tracking-[-0.01em] text-white sm:text-5xl lg:text-6xl"
      >
        کلاس آنلاینی که{" "}
        <span className="text-gold">هوش مصنوعی</span> در دلش نفس می‌کشد
      </h1>
    );
  }
  return (
    <h1
      ref={ref}
      className="text-4xl font-black leading-[1.5] tracking-[-0.01em] text-white sm:text-5xl lg:text-6xl lg:leading-[1.45]"
    >
      {words.map((w, i) => (
        <span key={i} className={`inline-block ${w === "هوش" || w === "مصنوعی" ? "text-gold" : ""}`}>
          <FillWord
            word={w}
            progress={scrollYProgress}
            range={[i / words.length, (i + 1) / words.length]}
          />
          {"\u00A0"}
        </span>
      ))}
    </h1>
  );
}

/* ---------- magnetic CTA (vibefarsi magnetic-button) ---------- */

function MagneticCta({ href, children }: { href: string; children: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const [shift, setShift] = useState({ x: 0, y: 0 });
  const sx = useSpring(0, { stiffness: 200, damping: 18, bounce: 0 });
  const sy = useSpring(0, { stiffness: 200, damping: 18, bounce: 0 });
  useEffect(() => {
    sx.set(shift.x);
    sy.set(shift.y);
  }, [shift, sx, sy]);
  return (
    <motion.a
      ref={ref}
      href={href}
      data-testid="hero-cta"
      style={reduce ? undefined : { x: sx, y: sy }}
      onMouseMove={(e) => {
        if (reduce) return;
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        setShift({
          x: (e.clientX - (r.left + r.width / 2)) * 0.25,
          y: (e.clientY - (r.top + r.height / 2)) * 0.35,
        });
      }}
      onMouseLeave={() => setShift({ x: 0, y: 0 })}
      className="pressable btn-lift inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold px-7 text-base font-extrabold text-on-gold shadow-[0_10px_30px_-8px_rgb(251_191_36/0.7)]"
    >
      {children}
    </motion.a>
  );
}

/* ---------- live widgets ---------- */

function ClassCard() {
  const elapsed = useTicker(true, 14 * 60 + 32);
  return (
    <button
      type="button"
      data-testid="hero-class-card"
      onClick={() => toast.success("این یک کلاس نمونه است؛ دادهٔ نمایشی.")}
      className="pressable glass-blue w-full rounded-2xl p-4 text-start text-white"
    >
      <span className="flex items-center gap-2 text-sm font-bold">
        <span className="pulse-dot inline-block size-2.5 rounded-full bg-gold" aria-hidden />
        کلاس نمونه در جریان است
        <span className="ms-auto rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-semibold">
          نمونه
        </span>
      </span>
      <span className="mt-2 block text-lg font-extrabold">کلاس نمونه</span>
      <span className="mt-1 flex items-center justify-between text-sm text-white/80">
        <span>تخته فعال · شبیه‌سازی</span>
        <span className="tnum font-bold text-white">{mmss(elapsed)}</span>
      </span>
    </button>
  );
}

function AttendanceCard() {
  const [present, setPresent] = useState(24);
  useEffect(() => {
    const t = window.setInterval(
      () => setPresent((p) => (p >= 30 ? 30 : p + 1)),
      3500,
    );
    return () => window.clearInterval(t);
  }, []);
  return (
    <button
      type="button"
      data-testid="hero-attendance-card"
      onClick={() => toast.success(`حضور نمونه: ${faDigits(present)} از ۳۰ — دادهٔ نمایشی، نه کلاس واقعی.`)}
      className="pressable glass-blue w-full rounded-2xl p-4 text-start text-white"
    >
      <span className="block text-sm font-bold text-white/85">حضور — نمونهٔ نمایشی</span>
      <span className="mt-1 flex items-baseline gap-1.5">
        <CountUp to={present} className="text-3xl font-black text-gold" />
        <span className="text-sm text-white/80">از ۳۰ دانش‌آموز</span>
      </span>
      <span
        className="mt-2 block h-2 overflow-hidden rounded-full bg-white/20"
        aria-hidden
      >
        <span
          className="block h-full rounded-full bg-gold transition-[width] duration-500"
          style={{ width: `${(present / 30) * 100}%` }}
        />
      </span>
    </button>
  );
}

function MiniCalendar() {
  const today = toJalaali(new Date());
  const [selected, setSelected] = useState<number | null>(null);
  const days = jalaliMonthDays(today.jy, today.jm);
  const firstWeekday = jalaliWeekdayIndex(
    new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() - (today.jd - 1)),
  );
  const cells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];
  return (
    <div className="glass-blue w-full rounded-2xl p-4 text-white">
      <p className="flex items-center justify-between text-sm font-bold">
        <span>
          {JALALI_MONTHS[today.jm - 1]} {faDigits(today.jy)}
        </span>
        <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-semibold">
          تقویم شمسی
        </span>
      </p>
      <div
        className="mt-3 grid grid-cols-7 gap-1 text-center text-xs"
        role="group"
        aria-label="تقویم شمسی این ماه"
      >
        {["ش", "ی", "د", "س", "چ", "پ", "ج"].map((d) => (
          <span key={d} className="py-1 font-bold text-white/60">
            {d}
          </span>
        ))}
        {cells.map((d, i) =>
          d === null ? (
            <span key={`e-${i}`} />
          ) : (
            <button
              key={d}
              type="button"
              data-testid={`hero-cal-day-${d}`}
              aria-label={`${faDigits(d)} ${JALALI_MONTHS[today.jm - 1]}`}
              onClick={() => {
                setSelected(d);
                toast.success(
                  d === today.jd
                    ? `امروز — ${faDigits(d)} ${JALALI_MONTHS[today.jm - 1]} ${faDigits(today.jy)}`
                    : `${faDigits(d)} ${JALALI_MONTHS[today.jm - 1]} ${faDigits(today.jy)} — روی این روز کلاس دارید.`,
                );
              }}
              className={`flex min-h-9 min-w-9 items-center justify-center rounded-lg font-bold transition-colors ${
                d === today.jd
                  ? "bg-gold text-on-gold"
                  : selected === d
                    ? "bg-white/25 text-white"
                    : "text-white/85 hover:bg-white/15"
              }`}
            >
              {faDigits(d)}
            </button>
          ),
        )}
      </div>
    </div>
  );
}

/* ---------- hero ---------- */

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  function onMouseMove(e: React.MouseEvent) {
    if (reduce) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setMouse({
      x: (e.clientX - r.left) / r.width - 0.5,
      y: (e.clientY - r.top) / r.height - 0.5,
    });
  }

  // Mouse-depth parallax (vibefarsi hero-parallax, depth 28 default).
  // On touch there is no mouse — the widgets keep their gentle bob.
  const layer = (depth: number) =>
    reduce
      ? undefined
      : { transform: `translate3d(${mouse.x * depth}px, ${mouse.y * depth}px, 0)` };

  return (
    <section
      ref={ref}
      onMouseMove={onMouseMove}
      className="relative overflow-hidden bg-[linear-gradient(145deg,#12275c_0%,#1d4ed8_100%)]"
    >
      {/* glow orbs (pentai device, blue + gold) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 start-[-6rem] size-[26rem] rounded-full bg-[#60a5fa] opacity-30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 end-[-4rem] size-[22rem] rounded-full bg-gold opacity-25 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-14 lg:pb-24 lg:pt-20">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm font-bold text-white">
            <span className="pulse-dot inline-block size-2 rounded-full bg-gold" aria-hidden />
            کلاس آنلاینِ فارسی برای مدارس — doroodapp.ir
          </p>
          <ScrollFillHeadline />
          <p className="mt-5 max-w-xl text-lg leading-9 text-white/85">
            درود، کلاس آنلاینِ فارسی برای مدارس است؛ زنگ زنده و وایت‌برد،
            حضور و غیاب خودکار، تقویم هفتگی شمسی و آرشیو ضبط ۴۰ روزه — همه در
            یک سیستم، با سرور داخل ایران. و هوش مصنوعی هم در دل همین کلاس کار
            می‌کند.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticCta href="#demo">درخواست دمو</MagneticCta>
            <a
              href="#live-room"
              className="pressable btn-lift inline-flex min-h-12 items-center justify-center rounded-full border-2 border-white/50 px-6 text-base font-bold text-white"
            >
              اتاق زنده را امتحان کنید
            </a>
          </div>
          <p className="mt-4 text-sm text-white/70">
            ثبت‌نام عمومی بسته است؛ همکاری با فرم درخواست تماس و جلسهٔ دمو شروع می‌شود.
          </p>
          {/* real numbers only (r5-product-facts §4) */}
          <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { v: 500, s: "", label: "نفر هم‌زمان در پلن سازمانی" },
              { v: 40, s: "", label: "روز آرشیو ضبط" },
              { v: 31, s: "", label: "پرسش و پاسخ در فایل مشترک FAQ" },
              { v: 5, s: "", label: "پلن، فقط بر اساس ظرفیت" },
            ].map((s) => (
              <div
                key={s.label}
                className="glass-blue rounded-2xl px-3 py-3 text-white"
              >
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-2xl font-black text-gold">
                  <CountUp to={s.v} suffix={s.s} />
                </dd>
                <dd className="mt-0.5 text-xs leading-5 text-white/80">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* live widgets as parallax layers (vibefarsi V1/V2) */}
        <div className="relative mx-auto grid w-full max-w-md gap-4 lg:max-w-none">
          <div style={layer(-28)} className="bob">
            <ClassCard />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div style={layer(18)}>
              <AttendanceCard />
            </div>
            <div style={layer(28)}>
              <button
                type="button"
                data-testid="hero-toast-card"
                onClick={() => toast.success("اتاق دمو بدون حساب باز می‌شود — بخش «کلاس زنده» پایین همین صفحه.")}
                className="pressable glass-blue flex h-full w-full flex-col items-start justify-between rounded-2xl p-4 text-start text-white"
              >
                <span className="text-sm font-bold text-white/85">اتاق دمو</span>
                <span className="mt-2 text-base font-extrabold leading-7">
                  ورود مهمان، بدون حساب
                </span>
                <span className="text-xs text-white/70">
                  اتاق زندهٔ دمو را بدون حساب امتحان کنید
                </span>
              </button>
            </div>
          </div>
          <div style={layer(-14)}>
            <MiniCalendar />
          </div>
          <p className="text-center text-xs text-white/60">
            این کارت‌ها نمونهٔ نمایشی‌اند — روی هر کدام بزنید.
          </p>
        </div>
      </div>
    </section>
  );
}
