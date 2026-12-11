import { useMemo, useState } from "react";
import { FileDown, FileSpreadsheet, LineChart, LogIn, LogOut, ScrollText, UserCheck, UserX, Users } from "lucide-react";
import { Avatar, Btn, Reveal, SectionHead } from "./ui";
import { clock, fa, mmss } from "../lib/fa";

export function Attendance() {
  const [t, setT] = useState(599);
  const present = t >= 600;

  const segs = useMemo(() => {
    if (t === 0) return [];
    const n = t < 180 ? 1 : t < 480 ? 2 : 3;
    const weights = n === 1 ? [1] : n === 2 ? [0.6, 0.4] : [0.45, 0.33, 0.22];
    let cursor = 8 * 3600 + 2 * 60 + 14;
    let used = 0;
    return weights.map((w, i) => {
      const dur = i === n - 1 ? t - used : Math.round(t * w);
      used += dur;
      const s = { start: cursor, end: cursor + dur, dur };
      cursor += dur + (i === 0 ? 4 * 60 + 11 : 7 * 60 + 38);
      return s;
    });
  }, [t]);

  const pct = (t / 1200) * 100;

  return (
    <section id="attendance" className="relative bg-surface/50 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead
          kicker="حضور و غیاب"
          title={<>ده دقیقه؛ <span className="text-grad">دقیقاً همان‌قدر که لازم است</span></>}
          desc="مجموع حضور زیر ۱۰ دقیقه در یک جلسه یعنی غایب. دقیقاً ۱۰:۰۰ یعنی حاضر. این قانون فقط یک عدد در تنظیمات نیست؛ در گزارش‌ها واقعاً استفاده می‌شود. خودت مرزش را حس کن."
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <div className="card-lg h-full p-6 sm:p-8">
              <div className="mb-1 text-sm font-bold text-soft">مجموع زمان حضور سارا در این جلسه</div>
              <div className="flex items-end justify-between gap-4">
                <div className="font-display text-7xl leading-none tabular-nums sm:text-8xl" style={{ color: present ? "var(--blue-text)" : "#ef4444", transition: "color .3s" }}>
                  {mmss(t)}
                </div>
                <div
                  key={String(present)}
                  className={`animate-pop mb-2 flex items-center gap-2 rounded-[12px] px-4 py-2.5 text-lg font-bold ${
                    present ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : "bg-red-500/15 text-red-600 dark:text-red-400"
                  }`}
                >
                  {present ? <UserCheck size={22} /> : <UserX size={22} />}
                  {present ? "حاضر" : "غایب"}
                </div>
              </div>

              <div className="relative mt-8 pb-8">
                <div className="relative h-3 overflow-hidden rounded-md bg-tint">
                  <div className="absolute inset-y-0 end-0 transition-all duration-150" style={{ width: `${pct}%`, background: present ? "var(--blue)" : "#ef4444" }} />
                </div>
                <div className="absolute top-[-6px] h-6 w-[3px] rounded bg-ink" style={{ insetInlineEnd: "50%" }} />
                <div className="absolute top-8 text-xs font-bold" style={{ right: "50%", transform: "translateX(50%)" }}>
                  حد ۱۰:۰۰
                </div>
                <div className="absolute bottom-0 end-0 text-xs text-soft">{mmss(0)}</div>
                <div className="absolute bottom-0 start-0 text-xs text-soft">{mmss(1200)}</div>
              </div>

              <input
                type="range"
                min={0}
                max={1200}
                value={t}
                onChange={(e) => setT(+e.target.value)}
                className="range"
                style={{ "--p": `${pct}%` } as React.CSSProperties}
                aria-label="مجموع زمان حضور"
              />
              <div className="mt-5 flex flex-wrap gap-2">
                {[[0, "۰۰:۰۰"], [200, null], [599, null], [600, null], [601, null], [1080, null]].map(([v]) => (
                  <Btn key={v as number} size="sm" variant={t === v ? "blue" : "outline"} onClick={() => setT(v as number)}>
                    {mmss(v as number)}
                  </Btn>
                ))}
              </div>
              <p className="mt-4 rounded-[12px] bg-bg p-3 text-sm leading-7 text-soft">
                {t === 600 ? (
                  <>یک ثانیه هم کم‌وزیاد نمی‌کنیم: <b className="text-ink">دقیقاً ۱۰:۰۰ = حاضر</b>.</>
                ) : present ? (
                  <>مجموع حضور از ۱۰ دقیقه کمتر نیست؛ در گزارش‌ها <b className="text-ink">حاضر</b> حساب می‌شود.</>
                ) : (
                  <>مجموع حضور زیر ۱۰ دقیقه است؛ در گزارش‌ها <b className="text-ink">غایب</b> حساب می‌شود.</>
                )}
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="card-lg h-full p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <Avatar name="سارا" hue={330} size={44} />
                <div>
                  <div className="font-bold">سارا محمدی</div>
                  <div className="text-xs text-soft">ریاضی · دهم الف</div>
                </div>
                <span className="chip chip-line ms-auto"><ScrollText size={12} /> ردیف خلاصه</span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5 text-sm">
                {[
                  ["تعداد ورود", fa(segs.length)],
                  ["تعداد خروج", fa(segs.length)],
                  ["اولین ورود", segs.length ? clock(segs[0].start) : "—"],
                  ["آخرین خروج", segs.length ? clock(segs[segs.length - 1].end) : "—"],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-[12px] bg-bg p-3">
                    <div className="text-xs text-soft">{k}</div>
                    <div className="font-bold tabular-nums">{v}</div>
                  </div>
                ))}
              </div>

              <div className="mt-5 text-xs font-bold text-soft">ثبت هر ورود و خروج با زمان دقیق</div>
              <ul className="mt-2 space-y-1.5">
                {segs.map((s, i) => (
                  <li key={`${i}-${segs.length}`} className="animate-pop flex items-center gap-2 rounded-[10px] border border-line bg-bg px-3 py-2 text-[13px] tabular-nums">
                    <LogIn size={14} className="text-emerald-500" /> {clock(s.start)}
                    <span className="text-soft">←</span>
                    <LogOut size={14} className="text-red-400" /> {clock(s.end)}
                    <span className="ms-auto font-bold text-blue-text">{mmss(s.dur)}</span>
                  </li>
                ))}
                {!segs.length && <li className="rounded-[10px] border border-dashed border-line py-6 text-center text-sm text-soft">هنوز وارد نشده است.</li>}
              </ul>
              <p className="mt-3 text-xs leading-6 text-soft">نشست‌های جداگانه برای هر کاربر در یک ردیف خلاصه جمع می‌شوند.</p>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { i: FileSpreadsheet, t: "خروجی CSV حضور", d: "برای اکسل و بایگانی مدرسه" },
              { i: FileDown, t: "PDF خلاصهٔ آرشیو", d: "خلاصهٔ جلسه با حضور و غیاب" },
              { i: LineChart, t: "روند حضور", d: "گزارش حضور و گزارش هر کاربر" },
              { i: Users, t: "گواهی غیبت", d: "اولیا آپلود می‌کنند، مدرسه بررسی می‌کند" },
            ].map((x) => (
              <div key={x.t} className="card flex items-start gap-3 p-4 transition-transform hover:-translate-y-1">
                <span className="flex h-10 w-10 flex-none items-center justify-center rounded-[10px] bg-tint text-blue-text"><x.i size={19} /></span>
                <div>
                  <div className="text-sm font-bold">{x.t}</div>
                  <div className="text-xs leading-6 text-soft">{x.d}</div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
