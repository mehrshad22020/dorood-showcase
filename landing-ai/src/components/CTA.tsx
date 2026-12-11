import { useState } from "react";
import { CheckCircle2, LifeBuoy, PlayCircle, Star, Ticket } from "lucide-react";
import { Btn, Reveal } from "./ui";
import { Logo } from "./Nav";

export function CTA() {
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({ name: "", school: "", phone: "", role: "مدیر مدرسه", size: "", note: "" });
  const [err, setErr] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.name.trim() || !f.school.trim()) return setErr("نام و نام مدرسه را وارد کن.");
    if (!/^(\+98|0098|0)?9[\d۰-۹]{9}$/.test(f.phone.replace(/\s|-/g, ""))) return setErr("شمارهٔ موبایل معتبر نیست (مثل ۰۹۱۲۳۴۵۶۷۸۹).");
    setErr("");
    // TODO: اتصال به سرویس ثبت درخواست دمو
    setSent(true);
  };

  return (
    <section id="demo" className="relative overflow-hidden bg-tint/60 py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1fr_1.05fr] lg:items-center">
        <Reveal>
          <div>
            <span className="chip"><Star size={12} /> ثبت‌نام عمومی بسته است</span>
            <h2 className="mt-4 text-5xl leading-[1.25] sm:text-6xl">درود را از نزدیک ببین</h2>
            <p className="mt-4 max-w-lg text-lg leading-9 text-soft">
              ورود به درود فقط با دعوت و دمو ممکن است. فرم را پر کن تا تیم ما برایت یک دمو هماهنگ کند، یا همین حالا وارد جلسهٔ دموی مهمان شو.
            </p>
            <div className="mt-6 space-y-3">
              {[
                [PlayCircle, "جلسهٔ دمو برای مهمان", "بدون ثبت‌نام، با توکن LiveKit وارد یک جلسهٔ نمایشی می‌شوی."],
                [Ticket, "پشتیبانی با تیکت", "پیام، یادداشت داخلی، وضعیت، امتیاز، پیوست؛ بستن و بازکردن دوباره."],
                [LifeBuoy, "فرم تماس عمومی", "سؤالی داری که در این صفحه نبود؟ همین فرم را پر کن."],
              ].map(([I, t, d]) => {
                const Ic = I as typeof PlayCircle;
                return (
                  <div key={t as string} className="flex gap-3 rounded-[16px] border border-line bg-surface p-4">
                    <Ic size={22} className="mt-1 flex-none text-blue-text" />
                    <div>
                      <div className="font-bold">{t as string}</div>
                      <div className="text-sm text-soft">{d as string}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-6">
              <Btn href="#demo-form" variant="outline">
                <PlayCircle size={17} /> ورود به جلسهٔ دمو
              </Btn>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div id="demo-form" className="card-lg p-6 sm:p-8" style={{ boxShadow: "0 40px 90px -30px rgba(0,0,0,.5)" }}>
            {sent ? (
              <div className="animate-pop flex min-h-[420px] flex-col items-center justify-center text-center">
                <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-[18px] bg-emerald-500/15 text-emerald-500"><CheckCircle2 size={36} /></span>
                <h3 className="text-3xl">درخواستت ثبت شد</h3>
                <p className="mt-2 max-w-xs text-soft">ممنون {f.name}! به‌زودی برای هماهنگی دمو «{f.school}» با شمارهٔ تو تماس گرفته می‌شود.</p>
                <button className="mt-5 text-sm font-bold text-blue-text underline" onClick={() => setSent(false)}>ثبت درخواست دیگر</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <h3 className="text-3xl">درخواست دمو</h3>
                <p className="mb-5 text-sm text-soft">کمتر از یک دقیقه وقت می‌گیرد.</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="text-sm font-semibold">نام و نام خانوادگی
                    <input className="field mt-1.5" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" />
                  </label>
                  <label className="text-sm font-semibold">نام مدرسه یا آموزشگاه
                    <input className="field mt-1.5" value={f.school} onChange={(e) => setF({ ...f, school: e.target.value })} />
                  </label>
                  <label className="text-sm font-semibold">شمارهٔ موبایل
                    <input className="field mt-1.5" dir="ltr" inputMode="tel" placeholder="09xxxxxxxxx" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} autoComplete="tel" />
                  </label>
                  <label className="text-sm font-semibold">نقش شما
                    <select className="field mt-1.5" value={f.role} onChange={(e) => setF({ ...f, role: e.target.value })}>
                      {["مدیر مدرسه", "معاون", "معلم", "مسئول IT", "سایر"].map((r) => <option key={r}>{r}</option>)}
                    </select>
                  </label>
                  <label className="text-sm font-semibold sm:col-span-2">حدود چند دانش‌آموز دارید؟
                    <input className="field mt-1.5" inputMode="numeric" value={f.size} onChange={(e) => setF({ ...f, size: e.target.value })} />
                  </label>
                  <label className="text-sm font-semibold sm:col-span-2">توضیحات (اختیاری)
                    <textarea className="field mt-1.5" rows={3} value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} />
                  </label>
                </div>
                {err && <p role="alert" className="mt-3 rounded-[10px] bg-red-500/10 px-3 py-2 text-sm font-semibold text-red-500">{err}</p>}
                <Btn type="submit" variant="primary" size="lg" className="mt-5 w-full">ثبت درخواست دمو</Btn>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row">
        <div>
          <Logo size={36} />
          <p className="mt-3 max-w-sm text-sm leading-7 text-soft">پلتفرم برگزاری کلاس آنلاین و جلسه برای مدارس و آموزشگاه‌ها؛ آموزش کنار جلسه.</p>
        </div>
        <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-semibold text-soft" aria-label="پیوندهای پایین صفحه">
          {[["امکانات", "features"], ["حضور و غیاب", "attendance"], ["ضبط", "recording"], ["تعرفه‌ها", "pricing"], ["سؤالات", "faq"], ["درخواست دمو", "demo"]].map(([l, id]) => (
            <a key={id} href={`#${id}`} className="transition-colors hover:text-blue-text">{l}</a>
          ))}
        </nav>
      </div>
      <div className="border-t border-line py-4 text-center text-xs text-soft">© درود · همهٔ حقوق محفوظ است</div>
    </footer>
  );
}
