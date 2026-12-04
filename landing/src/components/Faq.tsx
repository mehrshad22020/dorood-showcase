import { useMemo, useState } from "react";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import faqData from "../data/faq.json";
import { faDigits } from "../lib/jalaali";
import { Reveal, SectionHead } from "./ui";

/**
 * Block 9 — live-filter FAQ (hamishe H6: native <details>, long specific
 * answers). All 31 answers verbatim from web/src/lib/faqData.ts.
 * The 5 school questions come first when nothing is filtered.
 */

interface FaqItem {
  id: number;
  category: string;
  q: string;
  a: string;
}

const FAQ = (faqData as unknown as { faq: FaqItem[] }).faq;
const SCHOOL = FAQ.filter((f) => f.category === "پرسش‌های مدارس");
const REST = FAQ.filter((f) => f.category !== "پرسش‌های مدارس");
const ORDERED = [...SCHOOL, ...REST];
const CATEGORIES = [...new Set(FAQ.map((f) => f.category))];

export default function Faq() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("همه");
  const [listParent] = useAutoAnimate<HTMLDivElement>();

  const results = useMemo(() => {
    const q = query.trim();
    if (q) {
      return FAQ.filter((f) => f.q.includes(q) || f.a.includes(q));
    }
    if (category !== "همه") {
      return FAQ.filter((f) => f.category === category);
    }
    return ORDERED;
  }, [query, category]);

  return (
    <section id="faq" className="mx-auto max-w-4xl scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24">
      <SectionHead
        kicker="پرسش‌های واقعی"
        title="قبل از شروع، همین‌ها را بپرسید"
        lead="۳۱ پرسش و پاسخ از فایل مشترک پرسش‌های درود؛ در صفحهٔ اصلی درود ۱۲ پرسش نمایش داده می‌شود و بقیه در صفحهٔ پرسش‌ها. اول پنج پرسش مدارس، بعد بقیه. بنویسید تا فیلتر شود."
      />
      <Reveal className="mt-8">
        <label htmlFor="faq-search" className="sr-only">
          جست‌وجو در پرسش‌ها
        </label>
        <input
          id="faq-search"
          data-testid="faq-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="مثلاً: اینترنت ضعیف…"
          className="min-h-12 w-full rounded-full border-2 border-line-dark bg-card px-5 text-base text-ink placeholder:text-faint"
        />
      </Reveal>
      <Reveal className="mt-4 flex flex-wrap justify-center gap-2" delay={0.05}>
        {["همه", ...CATEGORIES].map((c) => (
          <button
            key={c}
            type="button"
            data-testid={`faq-cat-${c}`}
            onClick={() => {
              setCategory(c);
              setQuery("");
            }}
            aria-pressed={category === c && !query}
            className={`pressable min-h-11 rounded-full px-4 text-sm font-extrabold ${
              category === c && !query
                ? "bg-trust text-white"
                : "border border-line-dark bg-card text-ink"
            }`}
          >
            {c}
          </button>
        ))}
      </Reveal>

      <p className="mt-6 text-sm font-bold text-muted" aria-live="polite">
        {query || category !== "همه"
          ? `${faDigits(results.length)} پرسش پیدا شد`
          : `${faDigits(FAQ.length)} پرسش — پنج پرسش مدارس اول است`}
      </p>

      <div ref={listParent} className="mt-3 space-y-3">
        {results.map((f) => (
          <details
            key={f.id}
            data-testid={`faq-item-${f.id}`}
            className="faq-item glass group rounded-[20px]"
          >
            <summary className="flex min-h-14 items-center gap-3 px-5 py-4">
              <span className="flex-1 text-base font-extrabold leading-7 text-ink">
                {f.q}
              </span>
              <span className="faq-chevron shrink-0 text-lg font-black text-trust" aria-hidden>
                ⌄
              </span>
            </summary>
            <p className="border-t border-line px-5 py-4 text-sm leading-8 text-muted">
              {f.a}
            </p>
          </details>
        ))}
        {results.length === 0 ? (
          <p className="rounded-[16px] border border-dashed border-line-dark bg-card p-6 text-center text-sm leading-7 text-muted">
            پرسشی با این عبارت پیدا نشد. عبارت دیگری بنویسید، یا با پشتیبانی
            تماس بگیرید: ۰۲۱-۹۱۰۰-۰۰۰۰ (شنبه تا پنجشنبه ۹ تا ۱۸).
          </p>
        ) : null}
      </div>
    </section>
  );
}
