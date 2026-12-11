import { useState } from "react";
import { Archive, BarChart3, CircleHelp, Download, FileText, Hand, MessageSquare, Pin, Play, Share2, Trash2, UserCheck, Users, Video, Clock } from "lucide-react";
import { Btn, Reveal, SectionHead } from "./ui";
import { fa } from "../lib/fa";

const archive = [
  { i: MessageSquare, l: "چت" },
  { i: Pin, l: "پین‌ها" },
  { i: CircleHelp, l: "سؤال‌ها" },
  { i: BarChart3, l: "نظرسنجی‌ها" },
  { i: Video, l: "ضبط" },
  { i: FileText, l: "فایل‌ها" },
  { i: UserCheck, l: "حضور" },
  { i: Hand, l: "دست‌بلندکردن" },
];

export function Recording() {
  const [day, setDay] = useState(12);
  const left = 40 - day;
  const phase: "ok" | "warn" | "gone" = day >= 40 ? "gone" : day >= 37 ? "warn" : "ok";
  const [share, setShare] = useState<"user" | "group" | "class">("class");

  return (
    <section id="recording" className="relative bg-surface/50 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead
          kicker="ضبط و آرشیو"
          title={<>هیچ جلسه‌ای <span className="text-grad">بی‌خبر</span> از بین نمی‌رود</>}
          desc="ضبط کلاس در خود مرورگر انجام می‌شود (ترکیب صحنه روی canvas) و تکه‌تکه آپلود می‌شود. ضبط‌ها ۴۰ روز نگه داشته می‌شوند و ۳ روز قبل از حذف، هشدار با دکمهٔ دانلود می‌گیری."
        />

        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          <Reveal>
            <div className="card-lg h-full p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl">عمر یک ضبط</h3>
                <span className="chip"><Clock size={12} /> روز {fa(day)} از {fa(40)}</span>
              </div>

              {/* recording card */}
              <div className={`mt-5 flex flex-col gap-4 rounded-[16px] border p-4 transition-all duration-500 sm:flex-row ${phase === "gone" ? "border-dashed border-line opacity-60" : phase === "warn" ? "border-orange-400 bg-orange-500/5" : "border-line bg-bg"}`}>
                <div className="relative flex h-28 w-full flex-none items-center justify-center overflow-hidden rounded-[12px] sm:w-44" style={{ background: phase === "gone" ? "var(--line)" : "linear-gradient(135deg, var(--blue), var(--blue-dk))" }}>
                  {phase === "gone" ? <Trash2 className="text-soft" size={30} /> : <Play className="text-white" size={34} fill="white" />}
                  <span className="absolute bottom-1.5 start-2 text-[11px] font-bold text-white/90">{phase === "gone" ? "" : fa("۴۸:۲۰")}</span>
                </div>
                <div className="flex-1">
                  <div className="font-bold">ریاضی دهم الف · جلسهٔ {fa(12)}</div>
                  <div className="mt-0.5 text-sm text-soft">
                    {phase === "ok" && <>فعال است؛ {fa(left)} روز تا حذف خودکار باقی مانده.</>}
                    {phase === "warn" && <b className="text-orange-500">هشدار: فقط {fa(left)} روز تا حذف خودکار! همین حالا دانلود کن.</b>}
                    {phase === "gone" && <>مدت نگهداری ۴۰ روزه تمام شد؛ ضبط خودکار حذف شد.</>}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {phase === "ok" && (
                      <>
                        <Btn size="sm" variant="blue"><Play size={14} /> پخش</Btn>
                        <Btn size="sm"><Download size={14} /> دانلود</Btn>
                      </>
                    )}
                    {phase === "warn" && (
                      <Btn size="sm" variant="primary"><Download size={14} /> دانلود پیش از حذف</Btn>
                    )}
                    {phase === "gone" && <span className="chip chip-line">حذف‌شده</span>}
                  </div>
                </div>
              </div>

              {/* timeline */}
              <div className="mt-8">
                <div className="relative h-4 overflow-hidden rounded-md" style={{ background: "var(--tint)" }}>
                  <div className="absolute inset-y-0 end-0 bg-blue" style={{ width: `${(Math.min(day, 37) / 45) * 100}%` }} />
                  {day > 37 && <div className="absolute inset-y-0 bg-orange-400" style={{ insetInlineEnd: `${(37 / 45) * 100}%`, width: `${((Math.min(day, 40) - 37) / 45) * 100}%` }} />}
                  <div className="absolute inset-y-0 w-[3px] bg-ink" style={{ insetInlineEnd: `${(40 / 45) * 100}%` }} />
                </div>
                <div className="relative mt-1 h-5 text-[11px] text-soft">
                  <span className="absolute end-0">روز {fa(0)}</span>
                  <span className="absolute" style={{ insetInlineEnd: `${(37 / 45) * 100}%`, transform: "translateX(50%)" }}>هشدار</span>
                  <span className="absolute font-bold text-ink" style={{ insetInlineEnd: `${(40 / 45) * 100}%`, transform: "translateX(50%)", top: 14 }}>حذف · {fa(40)}</span>
                </div>
              </div>
              <input type="range" min={0} max={45} value={day} onChange={(e) => setDay(+e.target.value)} className="range mt-6" style={{ "--p": `${(day / 45) * 100}%` } as React.CSSProperties} aria-label="روز" />
              <div className="mt-4 flex flex-wrap gap-2">
                <Btn size="sm" onClick={() => setDay(12)}>روز {fa(12)}</Btn>
                <Btn size="sm" onClick={() => setDay(37)}>روز {fa(37)} (هشدار)</Btn>
                <Btn size="sm" onClick={() => setDay(40)}>روز {fa(40)} (حذف)</Btn>
              </div>
              <p className="mt-4 text-xs leading-6 text-soft">
                توجه: این ۴۰ روز مخصوص ضبط جلسه‌هاست و با نگهداری ۱۴ روزهٔ فایل‌های کاربر غیرفعال فرق می‌کند.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6">
            <Reveal delay={100}>
              <div className="card-lg p-6">
                <h3 className="mb-1 flex items-center gap-2 text-2xl"><Share2 size={20} className="text-blue-text" /> اشتراک ضبط</h3>
                <p className="mb-4 text-sm text-soft">ضبط را با یک کاربر، یک گروه یا یک کلاس به اشتراک بگذار.</p>
                <div className="grid grid-cols-3 gap-2">
                  {([["user", "کاربر", Users], ["group", "گروه", Users], ["class", "کلاس", Users]] as const).map(([k, l, Ic]) => (
                    <button key={k} onClick={() => setShare(k)} aria-pressed={share === k} className={`flex flex-col items-center gap-1 rounded-[12px] border-2 py-3 text-sm font-bold transition-all active:scale-95 ${share === k ? "border-blue bg-tint text-blue-text" : "border-line text-soft"}`}>
                      <Ic size={18} /> {l}
                    </button>
                  ))}
                </div>
                <p key={share} className="animate-pop mt-3 rounded-[12px] bg-bg p-3 text-sm text-soft">
                  {share === "user" && "فقط همان کاربر انتخاب‌شده به این ضبط دسترسی دارد."}
                  {share === "group" && "اعضای گروه می‌توانند ضبط را پخش و (در صورت مجوز) دانلود کنند."}
                  {share === "class" && "همهٔ دانش‌آموزان کلاس، ضبط را در آرشیو خودشان می‌بینند."}
                </p>
              </div>
            </Reveal>
            <Reveal delay={180}>
              <div className="card-lg p-6">
                <h3 className="mb-1 flex items-center gap-2 text-2xl"><Archive size={20} className="text-blue-text" /> آرشیو کامل جلسه</h3>
                <p className="mb-4 text-sm text-soft">فقط ویدیو نیست؛ همهٔ آنچه در جلسه رخ داد، کنار هم نگه داشته می‌شود.</p>
                <div className="grid grid-cols-4 gap-2">
                  {archive.map((a) => (
                    <div key={a.l} className="flex flex-col items-center gap-1.5 rounded-[12px] border border-line bg-bg px-1 py-3 text-center text-[11.5px] font-semibold transition-transform hover:-translate-y-0.5">
                      <a.i size={18} className="text-blue-text" />
                      {a.l}
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs leading-6 text-soft">سقف مصرف ضبط بر اساس پلن است و می‌توانی «بستهٔ ضبط» هم بخری.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
