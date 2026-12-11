import { CalendarClock, GraduationCap, ServerCog, Archive } from "lucide-react";
import { CountUp, Reveal, SectionHead } from "./ui";

const items = [
  { icon: GraduationCap, to: 270, prefix: "≈ ", suffix: "", label: "دانش‌آموز", sub: "در حال استفاده روزانه" },
  { icon: CalendarClock, to: 9, prefix: "", suffix: " ماه", label: "قرارداد با یک هنرستان", sub: "همکاری ۹ ماهه، نه فقط یک دمو" },
  { icon: ServerCog, to: 99, prefix: "", suffix: "٪", label: "دسترس‌پذیری", sub: "اتاق زنده روی LiveKit SFU" },
  { icon: Archive, to: 40, prefix: "", suffix: " روز", label: "آرشیو ضبط", sub: "با هشدار ۳ روز قبل از حذف" },
];

export function Stats() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 lg:py-20">
      <SectionHead
        kicker="اعداد واقعی"
        title="به‌جای نقل‌قول، عدد می‌گذاریم"
        desc="درود تازه‌نفس است و نمی‌خواهیم با تعریف ساختگی از خودمان وانمود کنیم چیزی هستیم که نیستیم. این‌ها اعداد واقعی ما هستند."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <Reveal key={it.label} delay={i * 90}>
            <div className="card group relative h-full overflow-hidden p-6 transition-transform hover:-translate-y-1">
              <div
                className="pointer-events-none absolute -end-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity group-hover:opacity-30"
                style={{ background: "var(--blue)" }}
              />
              <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-[10px] bg-tint text-blue-text">
                <it.icon size={22} />
              </span>
              <div className="font-display text-5xl leading-tight text-ink">
                <CountUp to={it.to} prefix={it.prefix} suffix={it.suffix} />
              </div>
              <div className="mt-1 font-bold">{it.label}</div>
              <div className="mt-1 text-sm text-soft">{it.sub}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
