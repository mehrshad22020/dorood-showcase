import { useState } from "react";
import { Check, HardDrive, Info, Sparkles } from "lucide-react";
import { Btn, Reveal, SectionHead } from "./ui";
import { fa, faNum } from "../lib/fa";

const plans = [
  { name: "شروع", price: 4300000, users: 100, rec: 2, gb: 8, rooms: 20, teachers: 10, sessions: 2 },
  { name: "پایه", price: 5900000, users: 150, rec: 3, gb: 10, rooms: 30, teachers: 15, sessions: 3 },
  { name: "رشد", price: 9400000, users: 250, rec: 5, gb: 16, rooms: 50, teachers: 25, sessions: 3, best: true },
  { name: "کامل", price: 12800000, users: 350, rec: 7, gb: 25, rooms: 75, teachers: 35, sessions: 5 },
  { name: "سازمانی", price: 17000000, users: 500, rec: 10, gb: 40, rooms: 100, teachers: 50, sessions: 5 },
];

export function Pricing() {
  const [users, setUsers] = useState(200);
  const [gb, setGb] = useState(10);
  const rec = plans.find((p) => p.users >= users);

  return (
    <section id="pricing" className="relative bg-surface/50 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead
          kicker="تعرفه‌ها"
          title={<>قیمت روشن، <span className="text-grad">بدون سورپرایز</span></>}
          desc="همهٔ قیمت‌ها به تومان و در ماه است. درخواست پلن، ارتقا و بسته‌ها به‌صورت دستی انجام می‌شود و پرداخت آنلاین وجود ندارد."
        />

        {/* finder */}
        <Reveal>
          <div className="card-lg mx-auto mb-10 max-w-3xl p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 font-bold"><Sparkles size={16} className="text-blue-text" /> پلن‌یاب</div>
                <div className="text-sm text-soft">حداکثر چند کاربر هم‌زمان در کلاس‌هایت داری؟</div>
              </div>
              <span className="chip !text-sm">{faNum(users)} کاربر هم‌زمان</span>
            </div>
            <input type="range" min={50} max={550} step={10} value={users} onChange={(e) => setUsers(+e.target.value)} className="range mt-5" style={{ "--p": `${((users - 50) / 500) * 100}%` } as React.CSSProperties} aria-label="کاربر هم‌زمان" />
            <p className="mt-4 rounded-[12px] bg-bg p-3 text-sm" aria-live="polite">
              {rec ? (
                <>پلن مناسب: <b className="text-blue-text">«{rec.name}»</b> با ظرفیت {faNum(rec.users)} کاربر هم‌زمان؛ {faNum(rec.price)} تومان در ماه.</>
              ) : (
                <>بیش از ظرفیت پلن سازمانی (۵۰۰ نفر) است؛ برای ظرفیت بیشتر با ما صحبت کن.</>
              )}
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {plans.map((p, i) => {
            const match = rec?.name === p.name;
            return (
              <Reveal key={p.name} delay={i * 70} className="h-full">
                <div
                  className={`relative flex h-full flex-col rounded-[20px] border-2 bg-surface p-5 transition-all duration-300 ${
                    p.best ? "border-blue shadow-[var(--shadow-lg)] xl:-translate-y-3" : "border-line"
                  } ${match ? "ring-4 ring-blue/25" : ""}`}
                >
                  {p.best && (
                    <span className="absolute -top-3 start-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gold px-3 py-0.5 text-xs font-bold text-on-accent rtl:translate-x-1/2" style={{ boxShadow: "inset 0 -2px 0 var(--gold-dk)" }}>
                      پیشنهاد ما
                    </span>
                  )}
                  {match && !p.best && <span className="chip absolute -top-3 end-4">مناسب شما</span>}
                  <h3 className="text-3xl">{p.name}</h3>
                  <div className="mt-2 flex items-baseline gap-1">
                    <span className="font-display text-4xl leading-none text-ink">{faNum(p.price)}</span>
                  </div>
                  <div className="text-xs text-soft">تومان در ماه</div>
                  <ul className="my-5 flex-1 space-y-2.5 text-sm">
                    {[
                      [p.users, "کاربر هم‌زمان"],
                      [p.rec, "ساعت ضبط"],
                      [p.gb, "گیگابایت فضا"],
                      [p.rooms, "اتاق"],
                      [p.teachers, "معلم"],
                      [p.sessions, "جلسهٔ هم‌زمان"],
                    ].map(([v, l]) => (
                      <li key={l as string} className="flex items-center gap-2">
                        <Check size={15} className="flex-none text-blue-text" />
                        <b className="tabular-nums">{faNum(v as number)}</b> <span className="text-soft">{l}</span>
                      </li>
                    ))}
                  </ul>
                  <Btn href="#demo" variant={p.best ? "primary" : "outline"} className="w-full">
                    درخواست پلن
                  </Btn>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="card-lg h-full p-6 sm:p-7">
              <h3 className="text-2xl">بستهٔ ضبط یک‌ساله</h3>
              <p className="mt-1 text-sm leading-7 text-soft">اگر سقف ضبط پلنت کم شد، بستهٔ ضبط یک‌ساله بخر. خرید به‌صورت دستی است.</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-[14px] bg-bg p-4">
                  <div className="text-xs text-soft">از</div>
                  <div className="font-bold">{fa(5)} ساعت</div>
                  <div className="font-display text-3xl text-blue-text">{faNum(425000)}</div>
                  <div className="text-xs text-soft">تومان</div>
                </div>
                <div className="rounded-[14px] bg-bg p-4">
                  <div className="text-xs text-soft">تا</div>
                  <div className="font-bold">{faNum(1000)} ساعت</div>
                  <div className="font-display text-3xl text-blue-text">{faNum(30500000)}</div>
                  <div className="text-xs text-soft">تومان</div>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="card-lg h-full p-6 sm:p-7">
              <h3 className="flex items-center gap-2 text-2xl"><HardDrive size={20} className="text-blue-text" /> فضای اضافه</h3>
              <p className="mt-1 text-sm text-soft">هر گیگابایت اضافه {faNum(90000)} تومان در ماه.</p>
              <div className="mt-5 flex items-end justify-between">
                <span className="chip">{fa(gb)} گیگابایت</span>
                <div className="text-end">
                  <div className="font-display text-4xl leading-none text-blue-text">{faNum(gb * 90000)}</div>
                  <div className="text-xs text-soft">تومان در ماه</div>
                </div>
              </div>
              <input type="range" min={1} max={50} value={gb} onChange={(e) => setGb(+e.target.value)} className="range mt-4" style={{ "--p": `${((gb - 1) / 49) * 100}%` } as React.CSSProperties} aria-label="گیگابایت اضافه" />
            </div>
          </Reveal>
        </div>

        <p className="mx-auto mt-8 flex max-w-2xl items-start justify-center gap-2 text-center text-sm text-soft">
          <Info size={16} className="mt-1 flex-none" />
          درخواست پلن، ارتقا و بسته‌ها دستی است؛ بعد از درخواست، تیم درود با شما هماهنگ می‌کند. پرداخت آنلاین ندارد.
        </p>
      </div>
    </section>
  );
}
