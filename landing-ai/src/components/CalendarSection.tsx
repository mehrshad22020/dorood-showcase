import { useState } from "react";
import { CalendarDays, ListChecks, Plus, ShieldCheck, X } from "lucide-react";
import { Btn, Modal, Reveal, SectionHead } from "./ui";
import { fa } from "../lib/fa";

type Role = "admin" | "teacher" | "student";
type Ev = { id: number; d: number; s: number; h: number; title: string; sub: string; teacher?: string; group?: string; kind: "class" | "exam" | "meeting" | "event"; all?: boolean };

const days = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه"];
const dates = [11, 12, 13, 14, 15, 16];
const hours = [8, 9, 10, 11, 12, 13];
const ROW = 58;

const initial: Ev[] = [
  { id: 1, d: 0, s: 8, h: 1.5, title: "ریاضی", sub: "دهم الف", teacher: "math", group: "A", kind: "class" },
  { id: 2, d: 0, s: 10, h: 1, title: "فیزیک", sub: "دهم الف", teacher: "phys", group: "A", kind: "class" },
  { id: 3, d: 0, s: 11, h: 1, title: "ادبیات", sub: "یازدهم ب", teacher: "lit", group: "B", kind: "class" },
  { id: 4, d: 1, s: 9, h: 1, title: "ریاضی", sub: "یازدهم ب", teacher: "math", group: "B", kind: "class" },
  { id: 5, d: 1, s: 11, h: 1.5, title: "جلسهٔ شورا", sub: "دفتر", teacher: "admin", kind: "meeting" },
  { id: 6, d: 2, s: 8, h: 1, title: "فیزیک", sub: "یازدهم ب", teacher: "phys", group: "B", kind: "class" },
  { id: 7, d: 2, s: 10, h: 1, title: "ریاضی", sub: "دهم الف", teacher: "math", group: "A", kind: "class" },
  { id: 8, d: 3, s: 9, h: 1, title: "آزمون ادبیات", sub: "دهم الف", teacher: "lit", group: "A", kind: "exam" },
  { id: 9, d: 3, s: 12, h: 1, title: "ریاضی", sub: "دهم الف", teacher: "math", group: "A", kind: "class" },
  { id: 10, d: 4, s: 8, h: 1, title: "ادبیات", sub: "دهم الف", teacher: "lit", group: "A", kind: "class" },
  { id: 11, d: 4, s: 10, h: 1.5, title: "ریاضی", sub: "یازدهم ب", teacher: "math", group: "B", kind: "class" },
  { id: 12, d: 5, s: 9, h: 1, title: "وبینار آشنایی اولیا", sub: "برای همه", kind: "event", all: true },
];

const roles: { k: Role; label: string; hint: string }[] = [
  { k: "admin", label: "مدیر", hint: "همهٔ رویدادها را می‌بیند" },
  { k: "teacher", label: "معلم ریاضی", hint: "فقط برنامهٔ خودش را می‌بیند" },
  { k: "student", label: "دانش‌آموز دهم الف", hint: "فقط کلاس‌های خودش را می‌بیند" },
];

const visible = (e: Ev, r: Role) => e.all || r === "admin" || (r === "teacher" && e.teacher === "math") || (r === "student" && e.group === "A");

const tone: Record<Ev["kind"], string> = {
  class: "bg-tint border-blue/50 text-blue-text",
  exam: "bg-blue text-white border-blue-dk",
  meeting: "bg-surface border-line text-ink",
  event: "bg-surface border-dashed border-blue text-blue-text",
};

export function CalendarSection() {
  const [role, setRole] = useState<Role>("admin");
  const [evs, setEvs] = useState(initial);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", d: 0, s: 8 });
  const count = evs.filter((e) => visible(e, role)).length;

  return (
    <section id="calendar" className="mx-auto max-w-7xl px-5 py-16 lg:py-20">
      <SectionHead
        kicker="تقویم جلالی"
        title={<>هر کس همان را می‌بیند که <span className="text-grad">باید ببیند</span></>}
        desc="تقویم هفتگی جلالی با دو لایه: مدیر همه‌چیز را می‌بیند، معلم برنامهٔ خودش را و دانش‌آموز کلاس‌های خودش را. نقش را عوض کن."
      />
      <Reveal>
        <div className="card-lg p-4 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <div className="flex gap-1 rounded-[12px] border border-line bg-bg p-1" role="tablist" aria-label="نقش">
              {roles.map((r) => (
                <button
                  key={r.k}
                  role="tab"
                  aria-selected={role === r.k}
                  onClick={() => setRole(r.k)}
                  className={`rounded-[9px] px-3.5 py-2 text-sm font-bold transition-all active:scale-95 ${role === r.k ? "bg-blue text-white shadow" : "text-soft hover:text-ink"}`}
                >
                  {r.label}
                </button>
              ))}
            </div>
            <span className="text-sm text-soft">{roles.find((r) => r.k === role)!.hint} · <b className="text-ink">{fa(count)}</b> رویداد</span>
            <Btn size="sm" variant="blue" className="ms-auto" onClick={() => setOpen(true)}>
              <Plus size={15} /> رویداد جدید
            </Btn>
          </div>

          <div className="scrollbar-none overflow-x-auto">
            <div className="min-w-[720px]">
              <div className="grid grid-cols-[48px_repeat(6,1fr)] gap-px pb-2">
                <span />
                {days.map((d, i) => (
                  <div key={d} className="rounded-[10px] bg-tint py-1.5 text-center">
                    <div className="text-sm font-bold">{d}</div>
                    <div className="text-xs text-soft">{fa(dates[i])} آذر</div>
                  </div>
                ))}
              </div>
              <div className="relative grid grid-cols-[48px_repeat(6,1fr)]">
                <div>
                  {hours.map((h) => (
                    <div key={h} className="text-xs text-soft" style={{ height: ROW }}>{fa(h)}:۰۰</div>
                  ))}
                </div>
                {days.map((d, di) => (
                  <div key={d} className="relative border-s border-line">
                    {hours.map((h) => (
                      <div key={h} className="border-t border-line/70" style={{ height: ROW }} />
                    ))}
                    {evs.filter((e) => e.d === di).map((e) => {
                      const v = visible(e, role);
                      return (
                        <div
                          key={e.id}
                          className={`group absolute inset-x-1 overflow-hidden rounded-[10px] border px-2 py-1 text-[12px] leading-5 transition-all duration-500 ${tone[e.kind]} ${
                            v ? "scale-100 opacity-100" : "pointer-events-none scale-90 opacity-0"
                          }`}
                          style={{ top: (e.s - 8) * ROW + 2, height: e.h * ROW - 4 }}
                        >
                          <div className="font-bold">{e.title}</div>
                          <div className="opacity-80">{e.sub}</div>
                          {e.id > 100 && (
                            <button className="absolute end-1 top-1 rounded-md bg-surface/80 p-0.5 text-soft opacity-0 transition-opacity group-hover:opacity-100" onClick={() => setEvs((s) => s.filter((x) => x.id !== e.id))} aria-label="حذف">
                              <X size={12} />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {[
          { i: CalendarDays, t: "رویدادهای مدرسه", d: "ساخت، ویرایش و حذف رویداد در تقویم مدرسه؛ همین حالا با دکمهٔ «رویداد جدید» امتحان کن." },
          { i: ShieldCheck, t: "زمان‌بندی کلاس‌ها", d: "برنامهٔ هفتگی کلاس‌ها در سطح مدرسه، با اتاق‌های زمان‌بندی‌شده و در حال برگزاری." },
          { i: ListChecks, t: "وظایف مدرسه", d: "وظیفه‌ها با درصد پیشرفت و وضعیت، کنار تقویم دنبال می‌شوند." },
        ].map((x, i) => (
          <Reveal key={x.t} delay={i * 90}>
            <div className="card h-full p-5 transition-transform hover:-translate-y-1">
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-[10px] bg-tint text-blue-text"><x.i size={19} /></span>
              <h3 className="text-xl">{x.t}</h3>
              <p className="mt-1 text-sm leading-7 text-soft">{x.d}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="رویداد جدید مدرسه">
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (!form.title.trim()) return;
            setEvs((s) => [...s, { id: 100 + s.length + Math.floor(Math.random() * 1000), d: form.d, s: form.s, h: 1, title: form.title.trim(), sub: "رویداد مدرسه", kind: "event", all: true }]);
            setForm({ title: "", d: 0, s: 8 });
            setOpen(false);
          }}
        >
          <input className="field" placeholder="عنوان رویداد" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} autoFocus />
          <div className="grid grid-cols-2 gap-3">
            <select className="field" value={form.d} onChange={(e) => setForm({ ...form, d: +e.target.value })}>
              {days.map((d, i) => <option key={d} value={i}>{d}</option>)}
            </select>
            <select className="field" value={form.s} onChange={(e) => setForm({ ...form, s: +e.target.value })}>
              {hours.map((h) => <option key={h} value={h}>ساعت {fa(h)}:۰۰</option>)}
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Btn onClick={() => setOpen(false)}>انصراف</Btn>
            <Btn type="submit" variant="blue">افزودن به تقویم</Btn>
          </div>
        </form>
      </Modal>
    </section>
  );
}
