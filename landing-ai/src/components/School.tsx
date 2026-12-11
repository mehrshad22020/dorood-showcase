import { useState } from "react";
import {
  Bell,
  Bot,
  CalendarClock,
  ChartColumn,
  DoorOpen,
  Fingerprint,
  Gavel,
  Inbox,
  KeyRound,
  LayoutDashboard,
  LibraryBig,
  Settings,
  ShieldAlert,
  Users,
  Video,
  Wallet,
  Layers,
  UserCog,
  Building,
  ScrollText,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { Reveal, SectionHead } from "./ui";

const consoleTabs: { l: string; i: LucideIcon; d: string }[] = [
  { l: "نمای کلی", i: LayoutDashboard, d: "داشبورد مدرسه با خلاصهٔ فعالیت، حضور و مصرف." },
  { l: "کلاس‌ها", i: Layers, d: "مدیریت کلاس‌ها (گروه‌ها): ساخت، ویرایش، حذف و عضویت." },
  { l: "کاربران", i: Users, d: "ساخت و ویرایش کاربران مدرسه، ایمپورت گروهی و از روی CSV." },
  { l: "زمان‌بندی", i: CalendarClock, d: "زمان‌بندی کلاس‌ها در مدرسه روی تقویم جلالی." },
  { l: "اتاق‌ها", i: DoorOpen, d: "اتاق‌های کلاس، وبینار، جلسه و گفتگو؛ زمان‌بندی‌شده، زنده یا پایان‌یافته." },
  { l: "ضبط‌ها", i: Video, d: "ضبط‌های مدرسه، اشتراک‌گذاری و دانلود، با نگهداری ۴۰ روزه." },
  { l: "گزارش‌ها", i: ChartColumn, d: "گزارش حضور، مصرف، فعالیت و روند حضور؛ خروجی CSV و PDF." },
  { l: "اشتراک", i: KeyRound, d: "پلن فعلی، ظرفیت‌ها و مصرف؛ درخواست پلن، ارتقا و بسته." },
  { l: "تنظیمات", i: Settings, d: "تنظیمات مدرسه و سقف استراحت کلاس (۵ دقیقهٔ پیش‌فرض)." },
  { l: "طرح مطالعاتی", i: LibraryBig, d: "برنامهٔ مطالعاتی دانش‌آموزان و پیگیری آن." },
  { l: "انضباطی", i: Gavel, d: "ثبت، خلاصه و ویرایش انضباطیات و تذکرها." },
  { l: "صندوق اولیا", i: Inbox, d: "پیام‌های اولیا با معلم و مدرسه، در یک صندوق." },
  { l: "دستیار مدیر", i: Bot, d: "هوش مصنوعی نمایشی؛ زیرساخت واقعی دارد ولی پیش‌فرض خاموش است و پاسخ نمایشی می‌دهد." },
  { l: "شهریه", i: Wallet, d: "ردیف شهریهٔ دانش‌آموز، ثبت پرداخت دستی و خروجی CSV و PDF." },
];

const cols = ["مالک", "مدیر مدرسه", "معاون", "معلم", "دانش‌آموز", "اولیا"];
const rowsInit: [string, number[]][] = [
  ["حضور و غیاب", [2, 2, 2, 1, 1, 1]],
  ["تقویم و زمان‌بندی", [2, 2, 2, 1, 1, 0]],
  ["آزمون و تکلیف", [2, 2, 1, 1, 1, 0]],
  ["شهریه", [2, 2, 1, 0, 0, 1]],
  ["پروندهٔ دانش‌آموزی", [2, 2, 1, 1, 0, 1]],
  ["انضباطیات", [2, 2, 1, 1, 0, 1]],
  ["ضبط‌ها و آرشیو", [2, 2, 1, 1, 1, 0]],
  ["گزارش‌ها", [2, 2, 1, 1, 0, 1]],
];

const level = [
  { l: "ندارد", c: "border-line bg-bg text-soft", s: "○" },
  { l: "محدود", c: "border-blue/50 bg-tint text-blue-text", s: "◐" },
  { l: "کامل", c: "border-blue bg-blue text-white", s: "●" },
];

function Matrix() {
  const [rows, setRows] = useState(rowsInit);
  const cycle = (r: number, c: number) =>
    setRows((s) => s.map((row, i) => (i === r ? [row[0], row[1].map((v, j) => (j === c ? (v + 1) % 3 : v))] : row)));
  return (
    <div className="card-lg p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-3xl">تفویض شورا: ماتریس دسترسی</h3>
          <p className="mt-1 max-w-xl text-sm leading-7 text-soft">دسترسی هر بخش به هر نقش را در شورا تعیین می‌کنند. روی خانه‌ها بزن تا بین «ندارد»، «محدود» و «کامل» بچرخد. این یک نمونهٔ تعاملی است.</p>
        </div>
        <div className="flex gap-3 text-xs font-semibold text-soft">
          {level.map((x) => <span key={x.l}>{x.s} {x.l}</span>)}
        </div>
      </div>
      <div className="scrollbar-none mt-6 overflow-x-auto">
        <table className="w-full min-w-[640px] border-separate border-spacing-1.5 text-sm">
          <thead>
            <tr>
              <th className="p-2 text-start text-xs text-soft">بخش</th>
              {cols.map((c) => <th key={c} className="p-2 text-center text-xs font-bold">{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, v], r) => (
              <tr key={name}>
                <td className="whitespace-nowrap rounded-[10px] bg-bg px-3 py-2 font-bold">{name}</td>
                {v.map((x, c) => (
                  <td key={c} className="p-0">
                    <button
                      onClick={() => cycle(r, c)}
                      aria-label={`${name} برای ${cols[c]}: ${level[x].l}`}
                      className={`h-10 w-full rounded-[10px] border-2 text-sm font-bold transition-all active:scale-90 ${level[x].c}`}
                    >
                      {level[x].s}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-soft">
        معاون در پنج نوع:
        {["آموزشی", "اجرایی", "انضباطی", "پرورشی", "مالی"].map((x) => <span key={x} className="chip">{x}</span>)}
      </div>
    </div>
  );
}

export function School() {
  const [i, setI] = useState(0);
  const t = consoleTabs[i];
  return (
    <section id="school" className="relative bg-surface/50 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead
          kicker="مدیریت مدرسه"
          title={<>یک کنسول برای <span className="text-grad">کل مدرسه</span></>}
          desc="کنسول مدرسه چهارده تب دارد. هرکدام را انتخاب کن تا ببینی چه می‌کند؛ دسترسی‌ها هم با نقش و تفویض شورا تنظیم می‌شود."
        />
        <Reveal>
          <div className="card-lg overflow-hidden" style={{ boxShadow: "var(--shadow-lg)" }}>
            <div className="flex items-center gap-2 border-b border-line bg-tint/60 px-4 py-3 text-sm font-bold">
              <Building size={16} className="text-blue-text" /> کنسول مدرسه
            </div>
            <div className="scrollbar-none flex gap-2 overflow-x-auto border-b border-line p-3">
              {consoleTabs.map((x, k) => (
                <button
                  key={x.l}
                  onClick={() => setI(k)}
                  aria-pressed={i === k}
                  className={`chip !px-3.5 !py-1.5 !text-[13px] transition-all hover:-translate-y-0.5 active:scale-95 ${
                    i === k ? "!border-blue !bg-blue !text-white" : "!border-line !bg-bg !text-soft"
                  }`}
                >
                  <x.i size={14} /> {x.l}
                </button>
              ))}
            </div>
            <div key={i} className="animate-pop min-h-[132px] p-6 sm:p-8">
              <div className="flex items-center gap-5">
                <span className="flex h-16 w-16 flex-none items-center justify-center rounded-[16px] bg-tint text-blue-text">
                  <t.i size={30} />
                </span>
                <div>
                  <h3 className="text-3xl">{t.l}</h3>
                  <p className="mt-1 max-w-2xl text-soft">{t.d}</p>
                </div>
              </div>
              {i === 0 && (
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {[
                    ["۲۷۰", "دانش‌آموز"],
                    ["۹ ماه", "قرارداد با یک هنرستان"],
                    ["۹۹٪", "دسترس‌پذیری"],
                  ].map(([v, l]) => (
                    <div key={l} className="rounded-[12px] border border-line bg-bg px-4 py-3 text-center">
                      <div className="font-display text-3xl text-blue-text">{v}</div>
                      <div className="mt-1 text-xs font-semibold text-soft">{l}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-6">
            <Matrix />
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            { i: UserCog, t: "نقش‌ها", d: "مالک، مدیر مدرسه، معاون (در پنج نوع)، معلم، دانش‌آموز و اولیا." },
            { i: Fingerprint, t: "امنیت حساب", d: "ورود، بازیابی رمز، احراز دومرحله‌ای TOTP، مدیریت نشست‌ها و آواتار." },
            { i: ShieldAlert, t: "جعل هویت با حسابرسی", d: "ادمین می‌تواند جعل هویت کند و هر بار در لاگ حسابرسی ثبت می‌شود." },
            { i: Bell, t: "اعلان‌های درون‌برنامه‌ای", d: "اعلان‌ها با تنظیمات هر کاربر؛ مالک پلتفرم سازمان‌ها را چندمستأجری مدیریت می‌کند." },
          ].map((x, k) => (
            <Reveal key={x.t} delay={k * 80}>
              <div className="card h-full p-5 transition-transform hover:-translate-y-1">
                <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-[10px] bg-tint text-blue-text"><x.i size={19} /></span>
                <h3 className="text-xl">{x.t}</h3>
                <p className="mt-1 text-sm leading-7 text-soft">{x.d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="card-lg mt-6 grid gap-6 p-6 sm:p-8 lg:grid-cols-3">
            <div>
              <ScrollText className="mb-2 text-blue-text" />
              <h3 className="text-2xl">دفتر اجرایی</h3>
              <p className="mt-1 text-sm leading-7 text-soft">پوشه، فایل، وظایف با تأیید، ثبت نامه (دفتر ثبت) و گزارش روزانه.</p>
            </div>
            <div>
              <Gavel className="mb-2 text-blue-text" />
              <h3 className="text-2xl">شورا</h3>
              <p className="mt-1 text-sm leading-7 text-soft">ماتریس تفویض، نشست، میز کار و خروجی دانش‌آموزان و وظایف.</p>
            </div>
            <div>
              <Smartphone className="mb-2 text-blue-text" />
              <h3 className="text-2xl">پروندهٔ دانش‌آموزی</h3>
              <p className="mt-1 text-sm leading-7 text-soft">قالب پرونده، آیتم، بستن و بازبینی، فایل، فیلد سفارشی و اشتراک با اولیا. پروندهٔ تجمیعی نشست‌ها، مطالعه و انضباط را کنار هم می‌آورد (کارنامه و گواهی در وب «به‌زودی» است).</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
