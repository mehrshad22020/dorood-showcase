import { useState } from "react";
import { CalendarCheck, CircleCheck, KeyRound, Link2, MessagesSquare, Presentation, Radio, Users, Video, Wifi } from "lucide-react";
import { Reveal } from "./ui";
import { fa, faNum } from "../lib/fa";

function Topology() {
  const [n, setN] = useState(8);
  const [mode, setMode] = useState<"mesh" | "sfu">("sfu");
  const R = 112;
  const nodes = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return { x: 150 + Math.cos(a) * R, y: 150 + Math.sin(a) * R };
  });
  const meshUp = n * (n - 1);
  const sfuUp = n;
  return (
    <div className="card-lg grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.05fr]">
      <div>
        <span className="chip mb-3"><Radio size={13} /> زیرساخت</span>
        <h3 className="text-3xl leading-snug">اتاق زنده روی LiveKit SFU است، نه WebRTC مش</h3>
        <p className="mt-3 text-soft">
          در مدل مش هر شرکت‌کننده تصویرش را برای تک‌تک بقیه می‌فرستد. با SFU هر نفر فقط یک جریان آپلود می‌کند و سرور آن را پخش می‌کند. نتیجه: کلاس‌های شلوغ‌تر با فشار کمتر روی اینترنت دانش‌آموز.
        </p>
        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between text-sm font-bold">
            <span>تعداد شرکت‌کننده</span>
            <span className="chip">{fa(n)} نفر</span>
          </div>
          <input type="range" min={3} max={30} value={n} onChange={(e) => setN(+e.target.value)} className="range" style={{ "--p": `${((n - 3) / 27) * 100}%` } as React.CSSProperties} aria-label="تعداد شرکت‌کننده" />
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button onClick={() => setMode("mesh")} aria-pressed={mode === "mesh"} className={`rounded-[14px] border-2 p-4 text-start transition-all ${mode === "mesh" ? "border-red-400 bg-red-500/5" : "border-line"}`}>
            <div className="text-xs font-bold text-soft">WebRTC مش</div>
            <div className="font-display text-3xl text-red-500">{faNum(meshUp)}</div>
            <div className="text-xs text-soft">جریان آپلود کل کلاس</div>
          </button>
          <button onClick={() => setMode("sfu")} aria-pressed={mode === "sfu"} className={`rounded-[14px] border-2 p-4 text-start transition-all ${mode === "sfu" ? "border-blue bg-tint" : "border-line"}`}>
            <div className="text-xs font-bold text-soft">LiveKit SFU (درود)</div>
            <div className="font-display text-3xl text-blue-text">{faNum(sfuUp)}</div>
            <div className="text-xs text-soft">جریان آپلود کل کلاس</div>
          </button>
        </div>
        <p className="mt-3 text-xs text-soft">هر نفر در مش {fa(n - 1)} جریان می‌فرستد؛ در SFU فقط {fa(1)} جریان.</p>
      </div>

      <div className="relative flex items-center justify-center rounded-[16px] border border-line bg-bg p-3">
        <svg viewBox="0 0 300 300" className="w-full max-w-[380px]">
          {mode === "mesh"
            ? nodes.flatMap((a, i) =>
                nodes.slice(i + 1).map((b, j) => (
                  <line key={`${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#ef4444" strokeOpacity={n > 18 ? 0.25 : 0.4} strokeWidth="1" />
                ))
              )
            : nodes.map((a, i) => (
                <line key={i} x1={a.x} y1={a.y} x2={150} y2={150} stroke="var(--blue-text)" strokeWidth="1.8" strokeDasharray="4 4">
                  <animate attributeName="stroke-dashoffset" from="16" to="0" dur="1s" repeatCount="indefinite" />
                </line>
              ))}
          {mode === "sfu" && (
            <g>
              <circle cx="150" cy="150" r="26" fill="var(--blue)" />
              <text x="150" y="155" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800" fontFamily="Vazirmatn">SFU</text>
            </g>
          )}
          {nodes.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="9" fill="var(--surface)" stroke={mode === "mesh" ? "#ef4444" : "var(--blue-text)"} strokeWidth="2.5" />
          ))}
        </svg>
      </div>
    </div>
  );
}

const rooms = [
  { k: "class", icon: Presentation, label: "کلاس", desc: "کلاس درس با وایت‌برد، پرسش و پاسخ، حضور و غیاب و ضبط." },
  { k: "webinar", icon: Radio, label: "وبینار", desc: "رویداد بزرگ‌تر برای مخاطب زیاد، مثل جلسهٔ معرفی یا آشنایی اولیا." },
  { k: "meeting", icon: Users, label: "جلسه", desc: "جلسهٔ کاری معلمان، شورا یا دفتر؛ بدون ساختار کلاس." },
  { k: "chat", icon: MessagesSquare, label: "اتاق گفتگو", desc: "اتاق سبک و دوستانه برای گفتگوی آزاد گروه." },
];
const statuses = [
  { icon: CalendarCheck, l: "زمان‌بندی‌شده", c: "text-blue-text" },
  { icon: Video, l: "در حال برگزاری", c: "text-emerald-500" },
  { icon: CircleCheck, l: "پایان‌یافته", c: "text-soft" },
];

function Rooms() {
  const [k, setK] = useState("class");
  const r = rooms.find((x) => x.k === k)!;
  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
      <div className="card-lg p-6 sm:p-8">
        <h3 className="text-2xl">چهار نوع اتاق، یک پلتفرم</h3>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {rooms.map((x) => (
            <button key={x.k} onClick={() => setK(x.k)} aria-pressed={k === x.k} className={`flex flex-col items-center gap-2 rounded-[14px] border-2 p-3 text-sm font-bold transition-all hover:-translate-y-0.5 active:scale-95 ${k === x.k ? "border-blue bg-tint text-blue-text" : "border-line text-soft"}`}>
              <x.icon size={22} />
              {x.label}
            </button>
          ))}
        </div>
        <p key={r.k} className="animate-pop mt-4 min-h-[56px] rounded-[12px] bg-bg p-3 text-sm leading-7 text-soft">{r.desc}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {statuses.map((s) => (
            <span key={s.l} className={`flex items-center gap-1.5 text-sm font-semibold ${s.c}`}>
              <s.icon size={16} /> {s.l}
            </span>
          ))}
        </div>
      </div>

      <div className="card-lg p-6 sm:p-8">
        <h3 className="text-2xl">ورود با لینک و رمز</h3>
        <p className="mt-2 text-sm text-soft">اتاق را با لینک باز کن؛ اگر رمز دارد، رمز را هم بزن. مهمان‌ها می‌توانند در جلسهٔ دمو شرکت کنند.</p>
        <div className="mt-4 space-y-2.5">
          <div className="flex items-center gap-2 rounded-[12px] border border-line bg-bg px-3 py-3 text-sm text-soft" dir="ltr">
            <Link2 size={16} /> doroud.app/room/<b className="text-ink">math-10a</b>
          </div>
          <div className="flex items-center gap-2 rounded-[12px] border border-line bg-bg px-3 py-3 text-sm text-soft">
            <KeyRound size={16} /> رمز اتاق: <span className="tracking-[.4em] text-ink">••••</span>
          </div>
          <div className="flex items-center gap-2 rounded-[12px] border border-line bg-bg px-3 py-3 text-sm text-soft">
            <Wifi size={16} className="text-emerald-500" /> گزارش وضعیت شبکهٔ هر شرکت‌کننده برای میزبان
          </div>
        </div>
      </div>
    </div>
  );
}

export function Infra() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-16 lg:pb-20">
      <Reveal>
        <Topology />
      </Reveal>
      <Reveal>
        <Rooms />
      </Reveal>
    </section>
  );
}
