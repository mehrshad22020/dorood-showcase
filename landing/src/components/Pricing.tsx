import { useState } from "react";
import plansData from "../data/plans.json";
import { faDigits, faMoney, faMoneyWords, faNumber } from "../lib/jalaali";
import { Reveal, SectionHead } from "./ui";

/**
 * Block 7 — pricing calculator (vibefarsi pricing-usage slider +
 * pentai featured-column device). All figures from PLAN_SEEDS;
 * annual = monthly × 12, no discount (FAQ 7, verbatim in the note).
 */

interface Plan {
  key: string;
  displayName: string;
  ccu: number;
  priceMonthlyToman: number;
  recordingMinutes: number;
  recordingHours: number;
  storageGb: number;
  webcams: number;
  maxRooms: number;
  sessions: number;
  membersPerRoom: number;
  maxGroups: number;
  maxTeachers: number;
  smsGift: number;
  hot: boolean;
}

const PLANS = plansData.plans as Plan[];

function planFor(students: number): Plan {
  return PLANS.find((p) => p.ccu >= students) ?? PLANS[PLANS.length - 1];
}

const ROWS: { label: string; value: (p: Plan) => string }[] = [
  { label: "نفر هم‌زمان", value: (p) => faDigits(p.ccu) },
  { label: "ضبط ماهانه", value: (p) => `${faDigits(p.recordingMinutes)} دقیقه (${faDigits(p.recordingHours)} ساعت)` },
  { label: "فضای ذخیره‌سازی", value: (p) => `${faDigits(p.storageGb)} گیگابایت` },
  { label: "وب‌کم هم‌زمان در هر جلسه", value: (p) => faDigits(p.webcams) },
  { label: "اتاق", value: (p) => faDigits(p.maxRooms) },
  { label: "جلسهٔ هم‌زمان", value: (p) => faDigits(p.sessions) },
  { label: "عضو در هر اتاق", value: (p) => faDigits(p.membersPerRoom) },
  { label: "گروه", value: (p) => faDigits(p.maxGroups) },
  { label: "معلم", value: (p) => faDigits(p.maxTeachers) },
  { label: "پیامک هدیه در ماه", value: (p) => faDigits(p.smsGift) },
];

export default function Pricing() {
  const [students, setStudents] = useState(250);
  const [annual, setAnnual] = useState(false);
  const plan = planFor(students);
  const monthly = plan.priceMonthlyToman;
  const total = annual ? monthly * 12 : monthly;

  return (
    <section id="pricing" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24">
      <SectionHead
        kicker="ظرفیت، به عدد"
        title="تعرفهٔ مدارس"
        lead="پنج پلن بر اساس نفرات هم‌زمان؛ تفاوت پلن‌ها فقط ظرفیت است، نه امکانات. نوار را بکشید تا پلن مدرسه‌تان را پیدا کنید."
      />

      <Reveal className="mt-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          {/* calculator */}
          <div className="glass rounded-[24px] p-6">
            <label htmlFor="students" className="flex items-baseline justify-between gap-2">
              <span className="text-base font-extrabold text-ink">
                چند دانش‌آموز هم‌زمان در کلاس‌اند؟
              </span>
              <span className="tnum text-3xl font-black text-trust">
                {faDigits(students)}
              </span>
            </label>
            <input
              id="students"
              data-testid="pricing-slider"
              type="range"
              min={100}
              max={500}
              step={10}
              value={students}
              onChange={(e) => setStudents(Number(e.target.value))}
              style={{ ["--fill" as string]: `${((students - 100) / 400) * 100}%` }}
              className="mt-5"
              aria-valuetext={`${faDigits(students)} دانش‌آموز`}
            />
            <div className="mt-2 flex justify-between text-xs text-faint">
              <span>{faDigits(100)}</span>
              <span>{faDigits(500)}</span>
            </div>

            {/* monthly / annual toggle */}
            <div className="mt-6 flex items-center gap-3" role="group" aria-label="دورهٔ پرداخت">
              <button
                type="button"
                data-testid="billing-monthly"
                onClick={() => setAnnual(false)}
                aria-pressed={!annual}
                className={`pressable min-h-11 rounded-full px-5 text-sm font-extrabold ${
                  !annual ? "bg-trust text-white" : "border border-line-dark bg-card text-ink"
                }`}
              >
                ماهانه
              </button>
              <button
                type="button"
                data-testid="billing-annual"
                onClick={() => setAnnual(true)}
                aria-pressed={annual}
                className={`pressable min-h-11 rounded-full px-5 text-sm font-extrabold ${
                  annual ? "bg-trust text-white" : "border border-line-dark bg-card text-ink"
                }`}
              >
                سالانه
              </button>
              <span className="text-xs leading-5 text-faint">
                سالانه = ماهانه × ۱۲؛ بدون تخفیف
              </span>
            </div>

            <div className="mt-6 rounded-2xl bg-trust-tint p-5">
              <p className="text-sm font-bold text-muted">
                پلن مناسب شما: <span className="text-base font-extrabold text-trust">{plan.displayName}</span>
                <span className="text-xs text-faint"> — تا {faDigits(plan.ccu)} نفر هم‌زمان</span>
              </p>
              <p data-testid="pricing-total" className="tnum mt-2 text-3xl font-black text-ink">
                {faMoney(total)}
                <span className="text-base font-bold text-muted">
                  {" "} / {annual ? "سال" : "ماه"}
                </span>
              </p>
              <p data-testid="pricing-words" className="mt-1 text-sm leading-7 text-muted">
                {faMoneyWords(total)}
                {annual ? " در سال" : " در ماه"}
              </p>
              <p className="mt-3 flex flex-wrap gap-2 text-xs font-bold">
                <span className="rounded-full bg-card px-3 py-1 text-trust">
                  ضبط {faDigits(plan.recordingMinutes)} دقیقه در ماه
                </span>
                <span className="rounded-full bg-card px-3 py-1 text-trust">
                  {faDigits(plan.storageGb)} گیگابایت فضا
                </span>
                <span className="rounded-full bg-card px-3 py-1 text-trust">
                  {faDigits(plan.webcams)} وب‌کم هم‌زمان
                </span>
              </p>
            </div>
          </div>

          {/* capacity table, «رشد» column highlighted (pentai device) */}
          <div className="glass overflow-hidden rounded-[24px]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-sm">
                <caption className="sr-only">
                  ظرفیت پلن‌های درود بر اساس نفرات هم‌زمان
                </caption>
                <thead>
                  <tr className="border-b border-line bg-surface">
                    <th scope="col" className="px-3 py-3 text-start font-extrabold text-ink">
                      ظرفیت
                    </th>
                    {PLANS.map((p) => (
                      <th
                        key={p.key}
                        scope="col"
                        className={`px-3 py-3 text-center font-extrabold ${
                          p.hot ? "bg-gold-tint text-ink" : "text-ink"
                        }`}
                      >
                        {p.displayName.replace("پلن ", "")}
                        {p.hot ? (
                          <span className="mt-1 block text-[11px] font-bold text-gold-dark">
                            پیشنهاد ما
                          </span>
                        ) : null}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((row) => (
                    <tr
                      key={row.label}
                      className="border-b border-line transition-colors hover:bg-trust-tint/60"
                    >
                      <th scope="row" className="px-3 py-2.5 text-start font-bold text-muted">
                        {row.label}
                      </th>
                      {PLANS.map((p) => (
                        <td
                          key={p.key}
                          className={`tnum px-3 py-2.5 text-center font-bold text-ink ${
                            p.hot ? "bg-gold-tint/60" : ""
                          }`}
                        >
                          {row.value(p)}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr className="bg-surface">
                    <th scope="row" className="px-3 py-3 text-start font-extrabold text-ink">
                      قیمت ماهانه
                    </th>
                    {PLANS.map((p) => (
                      <td
                        key={p.key}
                        className={`tnum px-3 py-3 text-center font-black text-trust ${
                          p.hot ? "bg-gold-tint" : ""
                        }`}
                      >
                        {faNumber(p.priceMonthlyToman)}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="border-t border-line px-4 py-3 text-xs leading-6 text-faint">
              قیمت‌ها به تومان در ماه است؛ ضبط با کیفیت ۴۸۰p محاسبه می‌شود و
              کیفیت ۷۲۰p دو برابر مصرف می‌کند. قیمت سالانه برابر ۱۲ برابر
              ماهانه است — همان نرخ ماهانه × ۱۲، بدون تخفیف اضافه.
            </p>
          </div>
        </div>
      </Reveal>
      <Reveal className="mx-auto mt-6 max-w-3xl">
        <div className="glass-gold rounded-[24px] p-5 text-center sm:p-6">
          <h3 className="text-lg font-extrabold text-ink">افزونهٔ هوش مصنوعی — پلن جداگانه</h3>
          <p className="mt-2 text-sm leading-8 text-muted">
            دستیار هوشمند در دل کلاس کار می‌کند؛ پلن جداگانه دارد و باید
            جداگانه خریداری شود: <strong className="text-ink">۸٬۹۰۰٬۰۰۰ تومان در ماه</strong>،
            ۳۰ ساخت در ماه، مازاد ۱۵٬۰۰۰ تومان برای هر محتوا.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
