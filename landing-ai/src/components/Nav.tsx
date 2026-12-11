import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Btn } from "./ui";

const links = [
  ["امکانات", "features"],
  ["حضور و غیاب", "attendance"],
  ["تقویم", "calendar"],
  ["ضبط و آرشیو", "recording"],
  ["مدرسه", "school"],
  ["اولیا", "parents"],
  ["تعرفه‌ها", "pricing"],
  ["سؤالات", "faq"],
] as const;

export function Logo({ size = 40 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className="font-display inline-flex items-center justify-center text-white"
        style={{
          width: size,
          height: size,
          borderRadius: 12,
          fontSize: size * 0.7,
          lineHeight: 1,
          background: "linear-gradient(145deg, var(--blue), var(--blue-dk))",
          boxShadow: "0 8px 20px -8px var(--blue), inset 0 1px 0 rgba(255,255,255,.25)",
          paddingTop: size * 0.1,
        }}
      >
        د
      </span>
      <span className="font-display text-[1.7rem] leading-none text-ink" style={{ paddingTop: 4 }}>
        درود
      </span>
    </span>
  );
}

export function Nav() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("doroud-theme", dark ? "dark" : "light");
    } catch {
      /* ignore */
    }
  }, [dark]);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      setScrolled(h.scrollTop > 12);
      setProgress(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" }
    );
    links.forEach(([, id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-line bg-bg/80 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div
        className="absolute bottom-0 end-0 start-0 h-[2px] origin-right bg-blue"
        style={{ transform: `scaleX(${progress})` }}
      />
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5">
        <a href="#top" aria-label="درود">
          <Logo />
        </a>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="ناوبری اصلی">
          {links.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={`rounded-[10px] px-3 py-2 text-sm font-semibold transition-colors hover:bg-tint hover:text-blue-text ${
                active === id ? "bg-tint text-blue-text" : "text-soft"
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            className="btn-icon"
            onClick={() => setDark((d) => !d)}
            aria-label={dark ? "حالت روشن" : "حالت تیره"}
            title={dark ? "حالت روشن" : "حالت تیره"}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Btn href="#demo" variant="outline" size="sm" className="nav-cta hidden sm:inline-flex">
            ورود به دمو
          </Btn>
          <Btn href="#demo" variant="primary" size="sm" className="nav-cta hidden sm:inline-flex">
            درخواست دمو
          </Btn>
          <button
            className="btn-icon xl:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="منو"
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="animate-pop border-t border-line bg-bg/95 px-5 pb-5 pt-3 backdrop-blur-xl xl:hidden">
          <div className="mx-auto mb-3 max-w-7xl">
            <Btn href="#demo" variant="primary" size="md" className="w-full" onClick={() => setOpen(false)}>
              درخواست دمو
            </Btn>
          </div>
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-1 sm:grid-cols-4">
            {links.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="rounded-[10px] px-3 py-2.5 text-sm font-semibold text-ink hover:bg-tint"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
