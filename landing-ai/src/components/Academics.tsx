import { useState } from "react";
import { BookOpen, ClipboardCheck, FileSpreadsheet, Library, NotebookPen, Sparkles, Timer } from "lucide-react";
import { Btn, Reveal, SectionHead } from "./ui";
import { fa } from "../lib/fa";

function ExamCard() {
  const [pick, setPick] = useState<number | null>(null);
  const opts = ["۴", "۶", "۸", "۱۶"];
  const right = 2;
  return (
    <div className="card-lg flex h-full flex-col p-6 sm:p-7">
      <div className="mb-1 flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-bold text-blue-text"><ClipboardCheck size={18} /> آزمون و بانک سؤال</span>
        <span className="chip chip-line">فقط دو نوع سؤال</span>
      </div>
      <h3 className="mt-2 text-3xl">تستی و تشریحی؛ ساده و روشن</h3>
      <p className="mt-2 text-sm leading-7 text-soft">بانک سؤال بساز (یا با CSV ایمپورت کن)، آزمون را بساز و منتشر کن. نمرهٔ سؤال‌های تستی خودکار حساب می‌شود و نمرهٔ کل ثبت می‌شود.</p>

      <div className="mt-5 rounded-[14px] border border-line bg-bg p-4">
        <div className="mb-3 flex items-center gap-2 text-xs font-bold text-soft"><span className="chip">تستی</span> حاصل ۲³ چند است؟</div>
        <div className="grid grid-cols-4 gap-2">
          {opts.map((o, i) => {
            const state = pick === null ? "" : i === right ? "ok" : pick === i ? "bad" : "";
            return (
              <button
                key={o}
                onClick={() => setPick(i)}
                className={`rounded-[10px] border-2 py-2.5 text-lg font-bold transition-all active:scale-95 ${
                  state === "ok" ? "border-emerald-500 bg-emerald-500/15 text-emerald-600" : state === "bad" ? "border-red-400 bg-red-500/10 text-red-500" : "border-line bg-surface hover:border-blue"
                }`}
              >
                {o}
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="text-soft" aria-live="polite">{pick === null ? "یک گزینه را انتخاب کن" : pick === right ? "درست! نمره: ۲ از ۲ (خودکار)" : "نادرست؛ نمره: ۰ از ۲ (خودکار)"}</span>
          {pick !== null && <button className="text-xs font-bold text-blue-text underline" onClick={() => setPick(null)}>دوباره</button>}
        </div>
        <div className="mt-4 border-t border-line pt-3 text-xs font-bold text-soft"><span className="chip me-2">تشریحی</span> نمره‌دهی را معلم انجام می‌دهد.</div>
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {["ساخت", "انتشار", "بستن", "حذف", "نتایج و تلاش‌ها"].map((c) => <span key={c} className="chip">{c}</span>)}
      </div>
    </div>
  );
}

function Assignments() {
  const [items, setItems] = useState([
    { t: "تمرین فصل ۳ ریاضی", due: "۳ روز دیگر", req: true, p: 72 },
    { t: "گزارش آزمایش فیزیک", due: "۶ روز دیگر", req: true, p: 35 },
    { t: "مطالعهٔ آزاد ادبیات", due: "بدون مهلت سخت", req: false, p: 10 },
  ]);
  return (
    <div className="card-lg h-full p-6 sm:p-7">
      <span className="flex items-center gap-2 text-sm font-bold text-blue-text"><NotebookPen size={18} /> تکلیف و مطالعه</span>
      <h3 className="mt-2 text-3xl">تکلیف برای کلاس یا یک نفر</h3>
      <p className="mt-2 text-sm leading-7 text-soft">مهلت بگذار، اجباری یا اختیاری کن و پیشرفت را ببین. برنامهٔ مطالعاتی و ثبت مطالعه هم هست.</p>
      <ul className="mt-5 space-y-3">
        {items.map((x, i) => (
          <li key={x.t} className="rounded-[14px] border border-line bg-bg p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-bold">{x.t}</span>
              <button onClick={() => setItems((s) => s.map((y, j) => (j === i ? { ...y, req: !y.req } : y)))} className={`chip transition-colors ${x.req ? "" : "chip-line"}`} title="تغییر اجباری/اختیاری">
                {x.req ? "اجباری" : "اختیاری"}
              </button>
            </div>
            <div className="mt-2 flex items-center gap-3">
              <div className="h-2 flex-1 overflow-hidden rounded-md bg-tint">
                <div className="h-full bg-blue transition-all duration-700" style={{ width: `${x.p}%`, marginInlineStart: 0 }} />
              </div>
              <span className="text-xs tabular-nums text-soft">{fa(x.p)}٪</span>
            </div>
            <div className="mt-1.5 flex items-center gap-1 text-xs text-soft"><Timer size={12} /> {x.due}</div>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-soft">روی نشان اجباری/اختیاری بزن تا عوض شود.</p>
    </div>
  );
}

function LessonPlan() {
  const rows = [
    { t: "مقدمه و مرور", plan: 10, real: 12 },
    { t: "تدریس مفهوم اصلی", plan: 25, real: 22 },
    { t: "حل مثال و تمرین", plan: 15, real: 18 },
  ];
  return (
    <div className="card-lg h-full p-6 sm:p-7">
      <span className="flex items-center gap-2 text-sm font-bold text-blue-text"><BookOpen size={18} /> طرح درس</span>
      <h3 className="mt-2 text-3xl">برنامه در برابر واقعیت</h3>
      <p className="mt-2 text-sm leading-7 text-soft">طرح درس بساز و منتشر کن، دقایق واقعی را ثبت و ارزیابی کن و گزارش انطباق را با CSV بگیر. طرح درس روی آرشیو مهر زمانی می‌خورد.</p>
      <div className="mt-5 space-y-3">
        {rows.map((r) => (
          <div key={r.t}>
            <div className="mb-1 flex justify-between text-xs"><b>{r.t}</b><span className="text-soft">{fa(r.real)} از {fa(r.plan)} دقیقه</span></div>
            <div className="relative h-3 overflow-hidden rounded-md bg-tint">
              <div className="absolute inset-y-0 end-0 bg-blue/35" style={{ width: `${(r.plan / 30) * 100}%` }} />
              <div className="absolute inset-y-0 end-0 bg-blue" style={{ width: `${(Math.min(r.real, 30) / 30) * 100}%`, height: 6, top: 3 }} />
            </div>
          </div>
        ))}
      </div>
      <Btn size="sm" className="mt-5"><FileSpreadsheet size={14} /> گزارش انطباق (CSV)</Btn>
    </div>
  );
}

function LibraryCard() {
  const files = [
    ["جزوهٔ فصل ۳.pdf", "PDF"],
    ["آزمایش‌های فیزیک.mp4", "ویدیو"],
    ["تمرین‌های اضافه.pdf", "PDF"],
  ];
  const [on, setOn] = useState(false);
  return (
    <div className="card-lg h-full p-6 sm:p-7">
      <span className="flex items-center gap-2 text-sm font-bold text-blue-text"><Library size={18} /> کتابخانهٔ محتوا</span>
      <h3 className="mt-2 text-3xl">آپلود کن، در اتاق پخش کن</h3>
      <p className="mt-2 text-sm leading-7 text-soft">فایل و دارایی‌های آموزشی را آپلود کن، ببین، حذف کن یا مستقیم داخل اتاق زنده پخش کن.</p>
      <ul className="mt-5 space-y-2">
        {files.map(([n, t]) => (
          <li key={n} className="flex items-center gap-3 rounded-[12px] border border-line bg-bg px-3 py-2.5 text-sm">
            <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-tint text-[10px] font-bold text-blue-text">{t}</span>
            <span className="flex-1 truncate font-semibold">{n}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 rounded-[12px] border border-dashed border-line p-3">
        <div className="flex items-center justify-between gap-3">
          <div className="text-sm font-bold">جزوهٔ خودکار با تبدیل گفتار به متن</div>
          <button role="switch" aria-checked={on} onClick={() => setOn((o) => !o)} className="switch" aria-label="جزوهٔ خودکار" />
        </div>
        <p className="mt-1 text-xs leading-6 text-soft">
          {on ? <><Sparkles size={12} className="me-1 inline text-blue-text" />خروجی نمایشی: «در این جلسه تابع درجه دوم و رأس سهمی بررسی شد…»؛ این پاسخ نمایشی است.</> : "زیرساخت واقعی هست، اما پیش‌فرض خاموش و نمایشی است."}
        </p>
      </div>
    </div>
  );
}

export function Academics() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 lg:py-20">
      <SectionHead
        kicker="آموزش کنار جلسه"
        title={<>فقط جلسه نیست؛ <span className="text-grad">آموزش هم هست</span></>}
        desc="آزمون، تکلیف، برنامهٔ مطالعاتی، طرح درس و کتابخانه؛ کنار کلاس زنده و بدون جابه‌جایی بین ابزارهای جدا."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal><ExamCard /></Reveal>
        <Reveal delay={100}><Assignments /></Reveal>
        <Reveal><LessonPlan /></Reveal>
        <Reveal delay={100}><LibraryCard /></Reveal>
      </div>
    </section>
  );
}
