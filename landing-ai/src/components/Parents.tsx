import { useState } from "react";
import { Check, FileDown, FileSpreadsheet, MessageCircle, Receipt, ScrollText, ShieldCheck, Smartphone, Upload, Wallet } from "lucide-react";
import { Avatar, Btn, Reveal, SectionHead } from "./ui";
import { fa, faNum } from "../lib/fa";

type Pay = "none" | "pending" | "ok" | "rejected";

function PhoneFlow() {
  const [step, setStep] = useState(0);
  const [pay, setPay] = useState<Pay>("none");

  const steps = [
    { t: "ورود با کد پیامکی", d: "اولیا با شمارهٔ موبایل و کد تأیید وارد می‌شوند؛ بدون رمز سخت." },
    { t: "نمای کلی فرزند", d: "نمای کلی فرزند، کارنامهٔ تجمیعی (دوسویه) و فایل‌های دفتر." },
    { t: "شهریه و اعلام پرداخت", d: "پرداخت را با رسید اعلام می‌کنند؛ مدرسه تأیید یا رد می‌کند. درگاه پرداخت آنلاین ندارد." },
  ];

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1fr_340px_1fr]">
      <ol className="space-y-3 lg:order-1">
        {steps.map((s, i) => (
          <li key={s.t}>
            <button
              onClick={() => setStep(i)}
              aria-current={step === i}
              className={`w-full rounded-[16px] border-2 p-4 text-start transition-all hover:-translate-y-0.5 active:scale-[.98] ${step === i ? "border-blue bg-surface shadow-lg" : "border-line bg-surface/60"}`}
            >
              <div className="flex items-center gap-3">
                <span className={`flex h-8 w-8 flex-none items-center justify-center rounded-[9px] text-sm font-bold ${step >= i ? "bg-blue text-white" : "bg-tint text-soft"}`}>
                  {step > i ? <Check size={16} /> : fa(i + 1)}
                </span>
                <span className="font-bold">{s.t}</span>
              </div>
              <p className="mt-1.5 ps-11 text-sm leading-7 text-soft">{s.d}</p>
            </button>
          </li>
        ))}
      </ol>

      {/* phone */}
      <div className="relative mx-auto w-[300px] lg:order-2">
        <div className="rounded-[40px] border-[7px] border-ink/90 bg-surface p-3 shadow-2xl" style={{ boxShadow: "var(--shadow-lg)" }}>
          <div className="mx-auto mb-3 h-1.5 w-16 rounded bg-line" />
          <div className="h-[430px] overflow-hidden rounded-[24px] bg-bg p-4">
            <div key={step} className="animate-pop h-full">
              {step === 0 && (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <Smartphone className="mb-3 text-blue-text" size={34} />
                  <div className="font-display text-2xl">پرتال اولیا</div>
                  <p className="mb-4 text-xs text-soft">کد تأیید پیامک‌شده را وارد کنید</p>
                  <div className="mb-4 flex gap-2" dir="ltr">
                    {["۴", "۸", "۱", "۷"].map((d, i) => (
                      <span key={i} className="flex h-12 w-11 items-center justify-center rounded-[12px] border-2 border-blue bg-surface text-xl font-bold">{d}</span>
                    ))}
                  </div>
                  <Btn size="sm" variant="blue" className="w-full" onClick={() => setStep(1)}>ورود</Btn>
                </div>
              )}
              {step === 1 && (
                <div>
                  <div className="mb-3 flex items-center gap-2.5">
                    <Avatar name="سارا" hue={330} size={40} />
                    <div>
                      <div className="text-sm font-bold">سارا محمدی</div>
                      <div className="text-[11px] text-soft">دهم الف · فرزند شما</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-center">
                    {[["حضور", fa(94) + "٪"], ["مطالعه", fa(12) + " ساعت"], ["آزمون اخیر", fa(18) + " از " + fa(20)], ["تذکر", fa(0)]].map(([k, v]) => (
                      <div key={k} className="rounded-[12px] bg-surface p-2.5">
                        <div className="text-[11px] text-soft">{k}</div>
                        <div className="font-bold">{v}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 rounded-[12px] bg-surface p-3 text-xs">
                    <div className="mb-1 flex items-center gap-1 font-bold"><ScrollText size={13} className="text-blue-text" /> کارنامهٔ تجمیعی</div>
                    <div className="h-2 rounded bg-tint"><div className="h-2 w-[78%] rounded bg-blue" style={{ marginInlineStart: 0 }} /></div>
                  </div>
                  <Btn size="sm" className="mt-3 w-full" onClick={() => setStep(2)}>مشاهدهٔ شهریه</Btn>
                </div>
              )}
              {step === 2 && (
                <div className="flex h-full flex-col">
                  <div className="mb-2 flex items-center gap-2 text-sm font-bold"><Wallet size={16} className="text-blue-text" /> شهریهٔ آذر</div>
                  <div className="rounded-[12px] bg-surface p-3 text-xs leading-7">
                    <div className="flex justify-between"><span className="text-soft">مبلغ</span><b>{faNum(3500000)} تومان</b></div>
                    <div className="flex justify-between"><span className="text-soft">سررسید</span><b>{fa("۳۰ آذر")}</b></div>
                    <div className="flex justify-between"><span className="text-soft">وضعیت</span>
                      <b className={pay === "ok" ? "text-emerald-500" : pay === "pending" ? "text-orange-500" : pay === "rejected" ? "text-red-500" : ""}>
                        {pay === "none" && "پرداخت‌نشده"}{pay === "pending" && "در انتظار بررسی مدرسه"}{pay === "ok" && "پرداخت‌شده"}{pay === "rejected" && "رد شد؛ رسید جدید بفرستید"}
                      </b>
                    </div>
                    {pay === "ok" && <div className="flex justify-between"><span className="text-soft">شمارهٔ رسید</span><b>{fa("۱۰۲۴")}</b></div>}
                  </div>
                  <div className="mt-auto">
                    {(pay === "none" || pay === "rejected") && (
                      <Btn size="sm" variant="blue" className="w-full" onClick={() => setPay("pending")}><Upload size={14} /> اعلام پرداخت با رسید</Btn>
                    )}
                    {pay === "pending" && <p className="rounded-[10px] bg-orange-500/10 p-2.5 text-center text-xs text-orange-600">رسید ارسال شد. منتظر بررسی مدرسه…</p>}
                    {pay === "ok" && <p className="flex items-center justify-center gap-1 rounded-[10px] bg-emerald-500/10 p-2.5 text-xs text-emerald-600"><Check size={14} /> مدرسه پرداخت را تأیید کرد</p>}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* school side */}
      <div className="lg:order-3">
        <div className="card-lg p-5">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold"><ShieldCheck size={17} className="text-blue-text" /> نمای مدرسه</div>
          <p className="text-sm leading-7 text-soft">
            {pay === "pending" ? "یک اعلام پرداخت با رسید رسیده است. بررسی کن:" : step < 2 ? "در مرحلهٔ ۳، پرداخت را اعلام کن تا اینجا ظاهر شود." : pay === "ok" ? "پرداخت تأیید شد و روی ردیف شهریه ثبت شد." : pay === "rejected" ? "پرداخت رد شد؛ اولیا باید رسید جدید بفرستند." : "هنوز اعلام پرداختی نرسیده."}
          </p>
          {pay === "pending" && (
            <div className="animate-pop mt-4 flex gap-2">
              <Btn size="sm" variant="blue" className="flex-1" onClick={() => setPay("ok")}>تأیید</Btn>
              <Btn size="sm" className="flex-1" onClick={() => setPay("rejected")}>رد</Btn>
            </div>
          )}
          {(pay === "ok" || pay === "rejected") && <button className="mt-3 text-xs font-bold text-blue-text underline" onClick={() => setPay("none")}>از اول</button>}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {["گواهی تحصیلی", "گواهی غیبت", "صندوق پیام", "اعلان‌های اولیا"].map((c) => <span key={c} className="chip">{c}</span>)}
        </div>
        <p className="mt-3 text-xs leading-6 text-soft">اولیا گواهی تحصیلی و گواهی غیبت را درخواست می‌دهند؛ مدرسه صادر می‌کند و چاپ می‌شود. پیام به معلم و مدرسه هم از همین پرتال است.</p>
      </div>
    </div>
  );
}

function SmsCalc() {
  const [n, setN] = useState(400);
  const [gift, setGift] = useState(500);
  const total = n * 500;
  const covered = Math.min(n, gift) * 500;
  const pay = total - covered;
  return (
    <div className="card-lg grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr]">
      <div>
        <span className="chip mb-3"><MessageCircle size={13} /> پیامک</span>
        <h3 className="text-3xl">کیف پول پیامک برای هر مدرسه</h3>
        <p className="mt-2 text-sm leading-7 text-soft">
          هر مدرسه کیف پول پیامک دارد: موجودی هدیه و موجودی تومانی، سقف ماهانه و آستانهٔ هشدار. هزینهٔ هر پیامک {faNum(500)} تومان است و هدیهٔ ماهانهٔ هر پلن از {faNum(200)} تا {faNum(1500)} پیامک متغیر است.
        </p>
        <div className="mt-6 space-y-5">
          <div>
            <div className="mb-2 flex justify-between text-sm font-bold"><span>تعداد پیامک ماهانه</span><span className="chip">{faNum(n)}</span></div>
            <input type="range" min={0} max={3000} step={50} value={n} onChange={(e) => setN(+e.target.value)} className="range" style={{ "--p": `${(n / 3000) * 100}%` } as React.CSSProperties} aria-label="تعداد پیامک" />
          </div>
          <div>
            <div className="mb-2 flex justify-between text-sm font-bold"><span>هدیهٔ ماهانهٔ پلن</span><span className="chip">{faNum(gift)} پیامک</span></div>
            <input type="range" min={200} max={1500} step={100} value={gift} onChange={(e) => setGift(+e.target.value)} className="range" style={{ "--p": `${((gift - 200) / 1300) * 100}%` } as React.CSSProperties} aria-label="هدیهٔ ماهانه" />
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {["انتخاب گیرنده", "برآورد هزینه", "مشاهدهٔ پیام‌ها و خروجی", "فراز", "کاوه‌نگار", "وب‌هوک گزارش تحویل", "شارژ توسط ادمین", "دفتر کل پیامک"].map((c) => <span key={c} className="chip chip-line">{c}</span>)}
        </div>
      </div>
      <div className="rounded-[16px] border border-line bg-bg p-5">
        <div className="text-xs font-bold text-soft">برآورد هزینه (فقط تخمین)</div>
        <div className="mt-3 space-y-2.5 text-sm">
          <div className="flex justify-between"><span className="text-soft">هزینهٔ کل پیامک‌ها</span><b className="tabular-nums">{faNum(total)} تومان</b></div>
          <div className="flex justify-between"><span className="text-soft">پوشش با هدیه</span><b className="tabular-nums text-emerald-500">− {faNum(covered)} تومان</b></div>
          <div className="h-px bg-line" />
          <div className="flex items-end justify-between"><span className="font-bold">از موجودی تومانی</span>
            <span className="font-display text-4xl leading-none text-blue-text tabular-nums">{faNum(pay)}</span></div>
        </div>
        <div className="mt-5 h-3 overflow-hidden rounded-md bg-tint">
          <div className="h-full bg-emerald-500 transition-all" style={{ width: `${total ? (covered / total) * 100 : 0}%` }} />
        </div>
        <p className="mt-2 text-xs text-soft">بخش سبز، سهم پوشش‌داده‌شده با هدیهٔ ماهانه است.</p>
      </div>
    </div>
  );
}

function Tuition() {
  const rows = [
    { n: "سارا محمدی", amt: 3500000, paid: 3500000, due: "۳۰ آذر", st: "پرداخت‌شده", no: "۱۰۲۴" },
    { n: "امیر حسینی", amt: 3500000, paid: 1500000, due: "۳۰ آذر", st: "جزئی", no: "۱۰۲۵" },
    { n: "نگار رضایی", amt: 3500000, paid: 0, due: "۳۰ آذر", st: "پرداخت‌نشده", no: "—" },
  ];
  const col: Record<string, string> = { "پرداخت‌شده": "!bg-emerald-500/15 !text-emerald-600", "جزئی": "!bg-orange-500/15 !text-orange-600", "پرداخت‌نشده": "!bg-red-500/10 !text-red-500" };
  return (
    <div className="card-lg mt-6 p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-3xl">شهریه، بدون درگاه پرداخت</h3>
          <p className="mt-1 text-sm text-soft">مبلغ، پرداخت‌شده، سررسید، وضعیت و شمارهٔ رسید برای هر دانش‌آموز؛ با ثبت پرداخت دستی و اتصال به پروندهٔ دانش‌آموز.</p>
        </div>
        <div className="flex gap-2">
          <Btn size="sm"><FileSpreadsheet size={14} /> CSV</Btn>
          <Btn size="sm"><FileDown size={14} /> PDF</Btn>
        </div>
      </div>
      <div className="scrollbar-none mt-5 overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="text-xs text-soft">
              {["دانش‌آموز", "مبلغ", "پرداخت‌شده", "سررسید", "وضعیت", "شمارهٔ رسید"].map((h) => <th key={h} className="border-b border-line p-3 text-start font-semibold">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.n} className="transition-colors hover:bg-tint/50">
                <td className="border-b border-line p-3 font-bold"><span className="flex items-center gap-2"><Avatar name={r.n} size={26} hue={r.n.length * 40} />{r.n}</span></td>
                <td className="border-b border-line p-3 tabular-nums">{faNum(r.amt)}</td>
                <td className="border-b border-line p-3 tabular-nums">{faNum(r.paid)}</td>
                <td className="border-b border-line p-3">{fa(r.due)}</td>
                <td className="border-b border-line p-3"><span className={`chip ${col[r.st]}`}>{r.st}</span></td>
                <td className="border-b border-line p-3 tabular-nums">{r.no === "—" ? "—" : fa(r.no)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 flex items-center gap-2 text-xs text-soft"><Receipt size={13} /> نمونهٔ ساختگی برای نمایش؛ پرداخت آنلاین ندارد و ثبت پرداخت دستی انجام می‌شود.</p>
    </div>
  );
}

export function Parents() {
  return (
    <section id="parents" className="mx-auto max-w-7xl px-5 py-16 lg:py-20">
      <SectionHead
        kicker="اولیا، شهریه و پیامک"
        title={<>اولیا هم <span className="text-grad">بیرون گود</span> نمی‌مانند</>}
        desc="پرتال اولیا با ورود پیامکی، شهریه با اعلام پرداخت و رسید، و پیامک مدرسه با کیف پول جداگانه. هر دو سمت ماجرا را امتحان کن."
      />
      <Reveal><PhoneFlow /></Reveal>
      <Reveal><Tuition /></Reveal>
      <Reveal><div className="mt-6"><SmsCalc /></div></Reveal>
    </section>
  );
}
