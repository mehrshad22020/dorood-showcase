import { useState } from "react";
import { Bot, Code2, CreditCard, GraduationCap, LockKeyhole, Smartphone, Split, X } from "lucide-react";
import { Reveal, SectionHead, Switch } from "./ui";

const nos = [
  { i: CreditCard, t: "پرداخت آنلاین ندارد", d: "درگاه پرداخت خاموش است. پلن، بسته و شهریه با ثبت دستی انجام می‌شود." },
  { i: Smartphone, t: "اپ موبایل ندارد", d: "درود را در مرورگر استفاده می‌کنی؛ اپ اختصاصی موبایل نداریم." },
  { i: Split, t: "اتاق جداگانه (Breakout) ندارد", d: "تقسیم کلاس به اتاق‌های کوچک‌تر، فعلاً در برنامه نیست." },
  { i: Code2, t: "API عمومی، دامنهٔ اختصاصی و آی‌فریم ندارد", d: "یکپارچه‌سازی عمومی با API یا جاسازی اتاق در سایت دیگر ممکن نیست." },
  { i: LockKeyhole, t: "ثبت‌نام عمومی بسته است", d: "ورود فقط با دعوت یا از مسیر جلسهٔ دمو ممکن است." },
  { i: GraduationCap, t: "کارنامه و گواهی در وب «به‌زودی» است", d: "پروندهٔ تجمیعی داریم؛ اما کارنامه و گواهی روی وب هنوز فعال نیست." },
];

const ai = ["دستیار آموزشی معلم", "دستیار مدیر مدرسه", "بازی کلاسی با هوش مصنوعی", "جزوهٔ خودکار"];

export function Honest() {
  const [on, setOn] = useState(false);
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 lg:py-20">
      <SectionHead
        kicker="صادقانه بگوییم"
        title={<>چیزی را نشان نمی‌دهیم که <span className="text-grad">نداریم</span></>}
        desc="قبل از اینکه وقتت را بگیریم، مرزهای درود را بدان تا مطمئن باشی با نیازت می‌خواند."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {nos.map((n, i) => (
          <Reveal key={n.t} delay={i * 60}>
            <div className="card group h-full p-5 transition-all hover:-translate-y-1 hover:border-blue/50">
              <div className="mb-3 flex items-center gap-3">
                <span className="relative flex h-10 w-10 items-center justify-center rounded-[10px] bg-bg text-soft transition-colors group-hover:bg-tint group-hover:text-blue-text">
                  <n.i size={19} />
                  <span className="absolute -bottom-1 -end-1 flex h-4 w-4 items-center justify-center rounded-md bg-red-500 text-white"><X size={10} strokeWidth={3.5} /></span>
                </span>
                <h3 className="text-lg leading-snug">{n.t}</h3>
              </div>
              <p className="text-sm leading-7 text-soft">{n.d}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="card-lg mt-6 grid gap-6 overflow-hidden p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <span className="chip mb-3"><Bot size={13} /> هوش مصنوعی</span>
            <h3 className="text-3xl">هوش مصنوعی: فقط نمایشی و پیش‌فرض خاموش</h3>
            <p className="mt-2 text-sm leading-7 text-soft">
              زیرساخت واقعی وجود دارد، اما هر چهار قابلیت زیر پیش‌فرض خاموش‌اند و وقتی روشن شوند پاسخ نمایشی می‌دهند. برای تصمیم‌گیری مدرسه روی آن‌ها حساب نکن.
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {ai.map((a) => (
                <li key={a} className="flex items-center gap-2 rounded-[12px] border border-line bg-bg px-3 py-2.5 text-sm font-semibold">
                  <span className={`h-2 w-2 rounded-full ${on ? "bg-emerald-500" : "bg-soft/50"}`} /> {a}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[16px] border border-line bg-bg p-5">
            <div className="flex items-center justify-between">
              <span className="font-bold">روشن‌کردن دستیار (نمایشی)</span>
              <Switch checked={on} onChange={setOn} label="روشن کردن دستیار" />
            </div>
            <div className="mt-4 min-h-[110px] rounded-[12px] bg-surface p-4 text-sm leading-7">
              {on ? (
                <div className="animate-pop">
                  <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-blue-text"><Bot size={14} /> پاسخ نمایشی</div>
                  «پیشنهاد طرح درس: ۱۰ دقیقه مرور، ۲۵ دقیقه تدریس، ۱۵ دقیقه تمرین.» 
                  <div className="mt-2 text-xs text-soft">این متن ثابت و نمایشی است، نه خروجی یک مدل واقعی.</div>
                </div>
              ) : (
                <span className="text-soft">دستیار خاموش است؛ همان حالت پیش‌فرض درود.</span>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
