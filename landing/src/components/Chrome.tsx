import { motion, useScroll, useSpring } from "motion/react";

/** Sticky glass nav (pentai P1) + scroll progress bar (vibefarsi V3). */

const LINKS = [
  { href: "#live-room", label: "کلاس زنده" },
  { href: "#roles", label: "نقش‌ها" },
  { href: "#journey", label: "روز مدرسه" },
  { href: "#net", label: "اینترنت ضعیف" },
  { href: "#timetable", label: "تقویم" },
  { href: "#pricing", label: "قیمت‌ها" },
  { href: "#faq", label: "پرسش‌ها" },
];

export function Nav() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25, bounce: 0 });
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        <a href="#" className="flex items-center gap-2.5" aria-label="درود — بازگشت به بالای صفحه">
          <span className="flex size-10 items-center justify-center rounded-xl bg-trust text-xl font-black text-white">
            د
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-black text-ink">درود</span>
            <span className="block text-[11px] font-bold text-faint" dir="ltr">
              doroodapp.ir
            </span>
          </span>
        </a>
        <nav
          aria-label="بخش‌های صفحه"
          className="ms-auto flex items-center gap-1 overflow-x-auto"
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="pressable whitespace-nowrap rounded-full px-3 py-2 text-sm font-bold text-muted transition-colors hover:bg-trust-tint hover:text-trust"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#demo"
          className="pressable btn-lift hidden min-h-11 shrink-0 items-center rounded-full bg-gold px-5 text-sm font-extrabold text-on-gold sm:inline-flex"
        >
          درخواست دمو
        </a>
      </div>
      <motion.div
        aria-hidden
        style={{ scaleX: progress, transformOrigin: "right" }}
        className="h-0.5 bg-gold"
      />
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="flex items-center gap-2.5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-gold text-xl font-black text-on-gold">
                د
              </span>
              <span className="text-xl font-black">درود</span>
              <span className="text-sm text-white/60" dir="ltr">
                doroodapp.ir
              </span>
            </p>
            <p className="mt-4 max-w-md text-sm leading-8 text-white/75">
              کلاس زنده برای مدارس؛ با مرورگر، بدون نصب. با اینترنت ضعیف هم
              کلاس برگزار می‌شود و ضبط تا ۴۰ روز می‌ماند.
            </p>
            <p className="mt-4 text-sm leading-8 text-white/75">
              داده‌های مدرسه روی سرور داخل ایران نگهداری می‌شود.
            </p>
          </div>
          <nav aria-label="بخش‌های صفحه">
            <p className="text-sm font-extrabold text-gold">بخش‌ها</p>
            <ul className="mt-3 space-y-2 text-sm">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-white/75 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#demo" className="font-bold text-gold">
                  درخواست دمو
                </a>
              </li>
            </ul>
          </nav>
          <div>
            <p className="text-sm font-extrabold text-gold">پشتیبانی</p>
            <p className="mt-3 text-sm leading-8 text-white/75">
              شنبه تا پنجشنبه، ۹ تا ۱۸
              <br />
              <a href="tel:+982191000000" className="tnum text-base font-extrabold text-white" dir="ltr">
                ۰۲۱-۹۱۰۰-۰۰۰۰
              </a>
              <br />
              <a href="https://doroodapp.ir" className="text-white/75" dir="ltr">
                doroodapp.ir
              </a>
            </p>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/55">
          <p>© ۱۴۰۵ درود — کلاس زنده برای مدارس</p>
          <p>کلاس آنلاینِ فارسی برای مدارس — doroodapp.ir</p>
        </div>
      </div>
    </footer>
  );
}
