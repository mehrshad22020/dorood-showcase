import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal, SectionHead } from "./ui";

const faqs = [
  ["چطور وارد درود شوم؟", "ثبت‌نام عمومی بسته است و ورود فقط با دعوت انجام می‌شود. اگر می‌خواهی از نزدیک ببینی، فرم درخواست دمو را پر کن یا وارد جلسهٔ دمو برای مهمان شو."],
  ["پرداخت آنلاین دارید؟", "نه. پرداخت آنلاین خاموش است. درخواست پلن، ارتقا و بسته‌ها دستی است و شهریه هم با ثبت پرداخت دستی یا اعلام پرداخت اولیا (با رسید و تأیید مدرسه) مدیریت می‌شود."],
  ["غیبت دانش‌آموز چطور محاسبه می‌شود؟", "با قانون ۱۰ دقیقه: مجموع حضور زیر ۱۰ دقیقه در یک جلسه یعنی غایب و دقیقاً ۱۰:۰۰ یعنی حاضر. نشست‌های جداگانهٔ هر کاربر در یک ردیف خلاصه جمع می‌شود."],
  ["ضبط‌ها تا کِی نگه داشته می‌شوند؟", "۴۰ روز. ضبط‌های منقضی خودکار حذف می‌شوند و ۳ روز قبل از آن هشدار با دکمهٔ دانلود می‌گیری. این با نگهداری ۱۴ روزهٔ فایل کاربر غیرفعال فرق می‌کند."],
  ["اپ موبایل دارید؟", "فعلاً نه. درود در مرورگر کار می‌کند."],
  ["هوش مصنوعی واقعاً کار می‌کند؟", "قابلیت‌های هوش مصنوعی (دستیار معلم، دستیار مدیر، بازی کلاسی و جزوهٔ خودکار) زیرساخت واقعی دارند ولی پیش‌فرض خاموش‌اند و پاسخ نمایشی می‌دهند."],
  ["API، دامنهٔ اختصاصی یا آی‌فریم دارید؟", "API عمومی، دامنهٔ اختصاصی و آی‌فریم عمومی فعلاً وجود ندارد. اتاق‌های جداگانه (Breakout) هم نداریم."],
  ["نوع سؤال‌های آزمون چیست؟", "دو نوع: تستی و تشریحی. نمرهٔ سؤال تستی خودکار حساب می‌شود و تشریحی را معلم نمره می‌دهد."],
  ["هزینهٔ پیامک چقدر است؟", "هر پیامک ۵۰۰ تومان است. هر پلن هدیهٔ ماهانه‌ای بین ۲۰۰ تا ۱٬۵۰۰ پیامک دارد. ارسال از طریق فراز یا کاوه‌نگار انجام می‌شود."],
  ["اتاق زنده روی چه فناوری‌ای است؟", "روی LiveKit SFU؛ نه WebRTC مش. یعنی هر نفر یک جریان آپلود می‌کند و سرور آن را پخش می‌کند."],
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto max-w-4xl px-5 py-16 lg:py-20">
      <SectionHead kicker="سؤالات متداول" title="هرچه می‌خواستی بپرسی" />
      <div className="space-y-3">
        {faqs.map(([q, a], i) => {
          const o = open === i;
          return (
            <Reveal key={q} delay={i * 30}>
              <div className={`card overflow-hidden transition-colors ${o ? "!border-blue" : ""}`}>
                <button
                  className="flex w-full items-center justify-between gap-4 p-4 text-start font-bold sm:p-5"
                  aria-expanded={o}
                  onClick={() => setOpen(o ? null : i)}
                >
                  {q}
                  <ChevronDown size={20} className={`flex-none text-blue-text transition-transform duration-300 ${o ? "rotate-180" : ""}`} />
                </button>
                <div className={`grid transition-all duration-300 ${o ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <p className="px-4 pb-5 text-soft sm:px-5">{a}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
