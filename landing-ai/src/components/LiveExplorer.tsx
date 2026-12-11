import { useRef, useState, type ReactNode } from "react";
import {
  BarChart3,
  Ban,
  Check,
  CircleHelp,
  DoorOpen,
  Eraser,
  Hand,
  MessageSquare,
  Mic,
  MicOff,
  MonitorUp,
  Download,
  Pen,
  PenLine,
  Pin,
  Pencil,
  Send,
  ShieldCheck,
  Star,
  ThumbsUp,
  Trash2,
  Undo2,
  UserX,
  X,
  FileText,
  Eye,
  EyeOff,
} from "lucide-react";
import { Avatar, Btn, Reveal, SectionHead, Switch } from "./ui";
import { fa } from "../lib/fa";

/* ───────────────── Whiteboard ───────────────── */
type Pt = [number, number];
type Stroke = { id: number; pts: Pt[]; color: string };
const W = 480;
const H = 280;

const pathOf = (pts: Pt[]) =>
  pts.length === 1
    ? `M${pts[0][0]} ${pts[0][1]} l0.1 0.1`
    : "M" + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L");

const seed: Stroke[] = [
  {
    id: 1,
    color: "var(--blue-text)",
    pts: Array.from({ length: 41 }, (_, i) => {
      const a = (i / 40) * Math.PI * 2;
      return [110 + Math.cos(a) * 46, 110 + Math.sin(a) * 46] as Pt;
    }),
  },
  { id: 2, color: "var(--ink)", pts: [[110, 110], [156, 110]] },
  { id: 3, color: "var(--ink)", pts: [[210, 70], [250, 70], [290, 70], [330, 70]] },
  { id: 4, color: "var(--ink)", pts: [[210, 100], [260, 100], [300, 100]] },
  {
    id: 5,
    color: "var(--blue-text)",
    pts: Array.from({ length: 41 }, (_, i) => {
      const x = 330 + (i / 40) * 120;
      return [x, 130 + ((x - 390) * (x - 390)) / 36] as Pt;
    }),
  },
  { id: 6, color: "var(--ink)", pts: [[390, 108], [390, 250]] },
  {
    id: 7,
    color: "#16a34a",
    pts: [[60, 220], [95, 160], [130, 220], [60, 220]],
  },
  { id: 8, color: "var(--gold)", pts: [[390, 130], [390.1, 130.1]] },
];

function WhiteboardDemo() {
  const [strokes, setStrokes] = useState<Stroke[]>(seed);
  const [cur, setCur] = useState<Pt[]>([]);
  const [tool, setTool] = useState<"pen" | "eraser">("pen");
  const [color, setColor] = useState("var(--blue-text)");
  const [page, setPage] = useState<"blank" | "grid" | "pdf">("grid");
  const drawing = useRef(false);
  const svg = useRef<SVGSVGElement>(null);
  const idc = useRef(10);

  const pt = (e: React.PointerEvent): Pt => {
    const r = svg.current!.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H];
  };
  const erase = (p: Pt) =>
    setStrokes((s) => s.filter((st) => !st.pts.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 16)));

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <button className="btn-icon sm" aria-pressed={tool === "pen"} onClick={() => setTool("pen")} aria-label="قلم" title="قلم">
          <Pen size={15} />
        </button>
        <button className="btn-icon sm" aria-pressed={tool === "eraser"} onClick={() => setTool("eraser")} aria-label="پاک‌کن جزئی" title="پاک‌کردن جزئی">
          <Eraser size={15} />
        </button>
        <button className="btn-icon sm" onClick={() => setStrokes((s) => s.slice(0, -1))} aria-label="بازگردانی" title="Undo">
          <Undo2 size={15} />
        </button>
        <span className="mx-1 h-6 w-px bg-line" />
        {["var(--blue-text)", "var(--ink)", "#e5484d", "#16a34a"].map((c) => (
          <button
            key={c}
            onClick={() => {
              setColor(c);
              setTool("pen");
            }}
            aria-label="رنگ"
            className="h-7 w-7 rounded-[8px] border-2 transition-transform hover:scale-110"
            style={{ background: c, borderColor: color === c && tool === "pen" ? "var(--ink)" : "transparent" }}
          />
        ))}
        <span className="ms-auto flex gap-1 rounded-[12px] border border-line bg-bg p-1 text-xs font-bold">
          {([["blank", "ساده"], ["grid", "شطرنجی"], ["pdf", "صفحهٔ PDF"]] as const).map(([k, l]) => (
            <button
              key={k}
              onClick={() => setPage(k)}
              className={`rounded-[8px] px-2.5 py-1 transition-colors ${page === k ? "bg-blue text-white" : "text-soft hover:text-ink"}`}
            >
              {l}
            </button>
          ))}
        </span>
      </div>
      <div className="relative overflow-hidden rounded-[14px] border border-line bg-bg">
        <svg
          ref={svg}
          viewBox={`0 0 ${W} ${H}`}
          className="block w-full touch-none select-none"
          style={{ cursor: tool === "eraser" ? "cell" : "crosshair", aspectRatio: `${W}/${H}` }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            drawing.current = true;
            const p = pt(e);
            if (tool === "eraser") erase(p);
            else setCur([p]);
          }}
          onPointerMove={(e) => {
            if (!drawing.current) return;
            const p = pt(e);
            if (tool === "eraser") erase(p);
            else setCur((c) => [...c, p]);
          }}
          onPointerUp={() => {
            drawing.current = false;
            if (tool === "pen" && cur.length) {
              setStrokes((s) => [...s, { id: idc.current++, pts: cur, color }]);
            }
            setCur([]);
          }}
        >
          {page === "grid" && (
            <g stroke="var(--line)" strokeWidth="1">
              {Array.from({ length: 24 }, (_, i) => (
                <path key={`v${i}`} d={`M${i * 20} 0V${H}`} />
              ))}
              {Array.from({ length: 14 }, (_, i) => (
                <path key={`h${i}`} d={`M0 ${i * 20}H${W}`} />
              ))}
            </g>
          )}
          {page === "pdf" && (
            <g>
              <rect x="70" y="10" width="340" height="260" rx="6" fill="var(--surface)" stroke="var(--line)" />
              <rect x="95" y="30" width="140" height="10" rx="3" fill="var(--soft)" opacity=".55" />
              {Array.from({ length: 9 }, (_, i) => (
                <rect key={i} x="95" y={56 + i * 18} width={290 - (i % 3) * 40} height="6" rx="3" fill="var(--line)" />
              ))}
              <rect x="95" y="226" width="80" height="28" rx="4" fill="var(--tint)" />
              <text x="104" y="245" fontSize="11" fill="var(--blue-text)" fontFamily="Vazirmatn">صفحهٔ ۳</text>
            </g>
          )}
          {strokes.map((s) => (
            <path key={s.id} d={pathOf(s.pts)} fill="none" stroke={s.color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          ))}
          {cur.length > 0 && (
            <path d={pathOf(cur)} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          )}
        </svg>
        <span className="pointer-events-none absolute bottom-2 start-3 rounded-[8px] bg-surface/90 px-2 py-1 text-[11px] font-semibold text-soft">
          ✍️ با ماوس یا انگشت روی برد بکش
        </span>
        <button
          onClick={() => setStrokes([])}
          className="btn btn-sm btn-outline absolute bottom-2 end-3 !h-8 bg-surface"
        >
          <Trash2 size={14} /> پاک‌کردن همه
        </button>
      </div>
    </div>
  );
}

/* ───────────────── Chat ───────────────── */
type Msg = { id: number; n: string; t: string; mine?: boolean; pinned?: boolean; edited?: boolean };
function ChatDemo() {
  const [mode, setMode] = useState<"public" | "private">("public");
  const [lists, setLists] = useState<Record<"public" | "private", Msg[]>>({
    public: [
      { id: 1, n: "معلم", t: "سلام بچه‌ها، جلسهٔ امروز دربارهٔ تابع درجه دوم است." },
      { id: 2, n: "سارا", t: "استاد صدا قطع و وصل میشه؟" },
      { id: 3, n: "معلم", t: "الان خوبه؟ اگه مشکل داشتید بنویسید." },
    ],
    private: [{ id: 1, n: "معلم", t: "سارا جان، تمرین دیروزت عالی بود 👏" }],
  });
  const [text, setText] = useState("");
  const [editing, setEditing] = useState<number | null>(null);
  const [typing, setTyping] = useState(false);
  const idc = useRef(100);
  const list = lists[mode];
  const pinned = list.find((m) => m.pinned);

  const upd = (fn: (l: Msg[]) => Msg[]) => setLists((s) => ({ ...s, [mode]: fn(s[mode]) }));
  const send = () => {
    const v = text.trim();
    if (!v) return;
    if (editing !== null) {
      upd((l) => l.map((m) => (m.id === editing ? { ...m, t: v, edited: true } : m)));
      setEditing(null);
      setText("");
      return;
    }
    upd((l) => [...l, { id: idc.current++, n: "من", t: v, mine: true }]);
    setText("");
    setTyping(true);
    const m = mode;
    setTimeout(() => {
      setTyping(false);
      setLists((s) => ({
        ...s,
        [m]: [...s[m], { id: idc.current++, n: "معلم", t: m === "private" ? "دریافت شد، ممنون 🌟" : "ممنون از مشارکتت 👌" }],
      }));
    }, 1500);
  };

  return (
    <div>
      <div className="mb-3 flex gap-1 rounded-[12px] border border-line bg-bg p-1 text-sm font-bold">
        {([["public", "چت عمومی"], ["private", "پیام خصوصی"]] as const).map(([k, l]) => (
          <button key={k} onClick={() => setMode(k)} className={`flex-1 rounded-[9px] py-1.5 transition-colors ${mode === k ? "bg-blue text-white" : "text-soft hover:text-ink"}`}>
            {l}
          </button>
        ))}
      </div>
      {pinned && (
        <div className="animate-pop mb-2 flex items-center gap-2 rounded-[12px] border border-blue/40 bg-tint px-3 py-2 text-[13px]">
          <Pin size={14} className="flex-none text-blue-text" />
          <span className="truncate"><b>پین‌شده: </b>{pinned.t}</span>
        </div>
      )}
      <div className="h-[250px] space-y-2 overflow-y-auto rounded-[14px] border border-line bg-bg p-3">
        {list.map((m) => (
          <div key={m.id} className={`animate-pop group flex items-start gap-2 ${m.mine ? "flex-row-reverse" : ""}`}>
            <Avatar name={m.n} size={28} hue={m.mine ? 220 : m.n === "معلم" ? 160 : 330} />
            <div className={`max-w-[78%] rounded-[12px] px-3 py-1.5 text-[13.5px] ${m.mine ? "bg-blue text-white" : "bg-surface border border-line"}`}>
              <div className={`text-[11px] font-bold ${m.mine ? "text-white/80" : "text-blue-text"}`}>{m.n}</div>
              {m.t}
              {m.edited && <span className="ms-1 text-[10px] opacity-70">(ویرایش‌شده)</span>}
            </div>
            <div className="flex gap-0.5 self-center opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
              <button className="btn-icon sm !h-7 !w-7" onClick={() => upd((l) => l.map((x) => ({ ...x, pinned: x.id === m.id ? !x.pinned : false })))} aria-label="پین" title="پین"><Pin size={12} /></button>
              {m.mine && (
                <>
                  <button className="btn-icon sm !h-7 !w-7" onClick={() => { setEditing(m.id); setText(m.t); }} aria-label="ویرایش" title="ویرایش"><Pencil size={12} /></button>
                  <button className="btn-icon sm !h-7 !w-7" onClick={() => upd((l) => l.filter((x) => x.id !== m.id))} aria-label="حذف" title="حذف"><Trash2 size={12} /></button>
                </>
              )}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex items-center gap-2 text-xs text-soft">
            <Avatar name="معلم" size={22} hue={160} /> معلم در حال نوشتن
            <span className="dot-blink flex gap-0.5"><span>●</span><span>●</span><span>●</span></span>
          </div>
        )}
      </div>
      <div className="mt-3 flex gap-2">
        <input
          className="field !h-11"
          placeholder={editing !== null ? "ویرایش پیام…" : "پیامی بنویس و Enter بزن…"}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
        />
        <button className="btn-icon !h-11 !w-11 !border-blue !bg-blue !text-white" onClick={send} aria-label="ارسال"><Send size={17} className="-scale-x-100" /></button>
      </div>
      <p className="mt-2 text-xs text-soft">نشانگر را روی پیام‌ها ببر: پین · ویرایش · حذف</p>
    </div>
  );
}

/* ───────────────── Q&A ───────────────── */
type Q = { id: number; t: string; votes: number; voted?: boolean; pinned?: boolean; answered?: boolean; hidden?: boolean };
function QADemo() {
  const [qs, setQs] = useState<Q[]>([
    { id: 1, t: "تفاوت ریشهٔ مضاعف با دو ریشهٔ متمایز چیست؟", votes: 7 },
    { id: 2, t: "امتحان میان‌ترم شامل این فصل هم می‌شود؟", votes: 12 },
    { id: 3, t: "می‌شود فایل جلسهٔ قبل را دوباره ببینیم؟", votes: 3, answered: true },
  ]);
  const [t, setT] = useState("");
  const idc = useRef(10);
  const sorted = [...qs].sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned) || b.votes - a.votes);
  const set = (id: number, p: Partial<Q>) => setQs((s) => s.map((q) => (q.id === id ? { ...q, ...p } : q)));
  return (
    <div>
      <div className="space-y-2.5">
        {sorted.map((q) => (
          <div
            key={q.id}
            className={`animate-pop flex items-center gap-3 rounded-[14px] border p-3 transition-all ${
              q.pinned ? "border-blue bg-tint" : "border-line bg-bg"
            } ${q.hidden ? "opacity-40" : ""}`}
          >
            <button
              onClick={() => set(q.id, { voted: !q.voted, votes: q.votes + (q.voted ? -1 : 1) })}
              aria-pressed={!!q.voted}
              className={`flex w-12 flex-none flex-col items-center rounded-[10px] border py-1.5 text-xs font-bold transition-all active:scale-95 ${
                q.voted ? "border-blue bg-blue text-white" : "border-line bg-surface text-soft hover:border-blue"
              }`}
              aria-label="رأی مثبت"
            >
              <ThumbsUp size={15} />
              {fa(q.votes)}
            </button>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold leading-7">{q.hidden ? "پرسش مخفی‌شده" : q.t}</div>
              <div className="mt-0.5 flex gap-1.5">
                {q.pinned && <span className="chip !text-[11px]">پین‌شده</span>}
                {q.answered && <span className="chip !bg-emerald-500/15 !text-[11px] !text-emerald-600 dark:!text-emerald-400">پاسخ داده شد</span>}
              </div>
            </div>
            <div className="flex gap-1">
              <button className="btn-icon sm" aria-pressed={!!q.pinned} onClick={() => set(q.id, { pinned: !q.pinned })} aria-label="پین" title="پین"><Pin size={14} /></button>
              <button className="btn-icon sm" aria-pressed={!!q.answered} onClick={() => set(q.id, { answered: !q.answered })} aria-label="پاسخ داده شد" title="بستن / پاسخ"><Check size={14} /></button>
              <button className="btn-icon sm" aria-pressed={!!q.hidden} onClick={() => set(q.id, { hidden: !q.hidden })} aria-label="مخفی" title="مخفی">{q.hidden ? <EyeOff size={14} /> : <Eye size={14} />}</button>
            </div>
          </div>
        ))}
      </div>
      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (!t.trim()) return;
          setQs((s) => [...s, { id: idc.current++, t: t.trim(), votes: 0 }]);
          setT("");
        }}
      >
        <input className="field !h-11" placeholder="سؤال خودت را بپرس…" value={t} onChange={(e) => setT(e.target.value)} />
        <Btn type="submit" variant="blue" className="!h-11">ثبت</Btn>
      </form>
    </div>
  );
}

/* ───────────────── Poll ───────────────── */
function PollDemo() {
  const [opts, setOpts] = useState([
    { l: "هر هفته", v: 11 },
    { l: "هر دو هفته", v: 6 },
    { l: "فقط قبل از امتحان", v: 4 },
  ]);
  const [mine, setMine] = useState<number | null>(null);
  const [open, setOpen] = useState(true);
  const [pub, setPub] = useState(true);
  const total = opts.reduce((a, o) => a + o.v, 0);
  const vote = (i: number) => {
    if (!open) return;
    const retract = i === mine;
    setOpts((o) => o.map((x, j) => ({ ...x, v: x.v + (j === i && !retract ? 1 : 0) - (j === mine ? 1 : 0) })));
    setMine(retract ? null : i);
  };
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h4 className="font-bold">هر چند وقت یک‌بار کوئیز کوتاه داشته باشیم؟</h4>
        <span className={`chip ${open ? "" : "chip-line"}`}>{open ? "باز" : "بسته"}</span>
      </div>
      <div className="space-y-2.5">
        {opts.map((o, i) => {
          const pct = total ? Math.round((o.v / total) * 100) : 0;
          return (
            <button
              key={o.l}
              onClick={() => vote(i)}
              disabled={!open}
              className={`relative block w-full overflow-hidden rounded-[12px] border-2 p-3.5 text-start transition-all enabled:hover:border-blue ${
                mine === i ? "border-blue" : "border-line"
              } bg-bg disabled:cursor-not-allowed`}
            >
              <span
                className="absolute inset-y-0 end-0 bg-blue/15 transition-all duration-700"
                style={{ width: pub ? `${pct}%` : "0%" }}
              />
              <span className="relative flex items-center justify-between text-sm font-semibold">
                <span className="flex items-center gap-2">
                  <span className={`flex h-5 w-5 items-center justify-center rounded-md border-2 ${mine === i ? "border-blue bg-blue text-white" : "border-line"}`}>
                    {mine === i && <Check size={12} strokeWidth={3} />}
                  </span>
                  {o.l}
                </span>
                <span className="tabular-nums text-soft">{pub ? `${fa(pct)}٪ · ${fa(o.v)} رأی` : "—"}</span>
              </span>
            </button>
          );
        })}
      </div>
      {!pub && <p className="mt-2 text-xs text-soft">نتایج هنوز توسط میزبان منتشر نشده است.</p>}
      <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-4">
        {mine !== null && open && (
          <Btn size="sm" onClick={() => vote(mine)}><Undo2 size={14} /> پس‌گرفتن رأی</Btn>
        )}
        <Btn size="sm" variant="blue" onClick={() => setOpen((o) => !o)}>{open ? "بستن نظرسنجی" : "بازگشایی"}</Btn>
        <label className="ms-auto flex items-center gap-2 text-sm text-soft">
          انتشار نتایج <Switch checked={pub} onChange={setPub} label="انتشار نتایج" />
        </label>
      </div>
    </div>
  );
}

/* ───────────────── Raise hand ───────────────── */
function HandDemo() {
  const [queue, setQueue] = useState(["سارا", "امیر"]);
  const [speaker, setSpeaker] = useState<string | null>(null);
  const inQ = queue.includes("من");
  const next = () => {
    setSpeaker(queue[0] ?? null);
    setQueue((q) => q.slice(1));
  };
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="rounded-[14px] border border-line bg-bg p-4">
        <div className="mb-3 text-xs font-bold text-soft">نمای دانش‌آموز</div>
        <Btn
          variant={inQ ? "outline" : "blue"}
          className="w-full"
          onClick={() => setQueue((q) => (q.includes("من") ? q.filter((x) => x !== "من") : [...q, "من"]))}
        >
          <Hand size={17} className={inQ ? "animate-wave" : ""} />
          {inQ ? `دستم را پایین می‌آورم (نفر ${fa(queue.indexOf("من") + 1)})` : "دست بلند می‌کنم"}
        </Btn>
        <p className="mt-3 text-sm text-soft">{speaker ? <>اکنون صحبت می‌کند: <b className="text-ink">{speaker}</b></> : "هنوز کسی صحبت نمی‌کند."}</p>
      </div>
      <div className="rounded-[14px] border border-line bg-bg p-4">
        <div className="mb-3 flex items-center justify-between text-xs font-bold text-soft">
          <span>صف انتظار (میزبان)</span>
          <span className="chip">{fa(queue.length)} نفر</span>
        </div>
        <ol className="min-h-[96px] space-y-1.5">
          {queue.map((n, i) => (
            <li key={n} className="animate-pop flex items-center gap-2.5 rounded-[10px] bg-surface px-3 py-2 text-sm font-semibold">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-tint text-xs text-blue-text">{fa(i + 1)}</span>
              {n}
              {n === "من" && <span className="chip ms-auto !text-[10px]">تو</span>}
            </li>
          ))}
          {queue.length === 0 && <li className="py-4 text-center text-sm text-soft">صف خالی است 🎉</li>}
        </ol>
        <Btn size="sm" variant="blue" className="mt-3 w-full" onClick={next} disabled={!queue.length}>
          نفر بعدی صحبت کند
        </Btn>
      </div>
    </div>
  );
}

/* ───────────────── Waiting room ───────────────── */
function WaitingDemo() {
  const pool = ["رها کریمی", "پارسا احمدی", "الهام صادقی", "کیان رحیمی", "مهسا نوری", "آرمان فرهادی"];
  const [wait, setWait] = useState(pool.slice(0, 3));
  const [inside, setInside] = useState<string[]>(["معلم", "سارا", "امیر"]);
  const [rejected, setRejected] = useState(0);
  const nextName = pool.find((n) => !wait.includes(n) && !inside.includes(n));
  return (
    <div className="grid gap-4 sm:grid-cols-[1.2fr_1fr]">
      <div className="rounded-[14px] border border-line bg-bg p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm font-bold"><DoorOpen size={16} className="text-blue-text" /> در صف ورود</span>
          <Btn size="sm" variant="blue" disabled={!wait.length} onClick={() => { setInside((i) => [...i, ...wait]); setWait([]); }}>پذیرش همه</Btn>
        </div>
        <ul className="min-h-[150px] space-y-2">
          {wait.map((n, i) => (
            <li key={n} className="animate-pop flex items-center gap-2.5 rounded-[12px] bg-surface p-2 ps-3">
              <Avatar name={n} size={30} hue={i * 70 + 20} />
              <span className="flex-1 text-sm font-semibold">{n}</span>
              <button className="btn-icon sm !border-emerald-500/50 !text-emerald-600" aria-label="تأیید" onClick={() => { setWait((w) => w.filter((x) => x !== n)); setInside((x) => [...x, n]); }}><Check size={15} /></button>
              <button className="btn-icon sm !border-red-500/50 !text-red-500" aria-label="رد" onClick={() => { setWait((w) => w.filter((x) => x !== n)); setRejected((r) => r + 1); }}><X size={15} /></button>
            </li>
          ))}
          {!wait.length && <li className="py-8 text-center text-sm text-soft">کسی در صف نیست.</li>}
        </ul>
        <Btn size="sm" className="mt-2 w-full" disabled={!nextName} onClick={() => nextName && setWait((w) => [...w, nextName])}>
          + یک نفر دیگر پشت در آمد
        </Btn>
      </div>
      <div className="rounded-[14px] border border-line bg-bg p-4">
        <div className="mb-2 text-sm font-bold">داخل کلاس · {fa(inside.length)} نفر</div>
        <div className="flex flex-wrap gap-1.5">
          {inside.map((n) => (
            <span key={n} className="chip animate-pop">{n}</span>
          ))}
        </div>
        {rejected > 0 && <p className="mt-3 text-xs text-soft">{fa(rejected)} درخواست ورود رد شد.</p>}
      </div>
    </div>
  );
}

/* ───────────────── Permissions ───────────────── */
type Perm = "chat" | "mic" | "screen" | "board" | "download";
const permMeta: { k: Perm; icon: typeof Mic; label: string }[] = [
  { k: "chat", icon: MessageSquare, label: "چت" },
  { k: "mic", icon: Mic, label: "میکروفون" },
  { k: "screen", icon: MonitorUp, label: "اشتراک صفحه" },
  { k: "board", icon: PenLine, label: "وایت‌برد" },
  { k: "download", icon: Download, label: "دانلود فایل" },
];
function PermsDemo() {
  const [m, setM] = useState([
    { n: "سارا محمدی", hue: 330, p: { chat: true, mic: true, screen: false, board: true, download: true }, banned: false },
    { n: "امیر حسینی", hue: 160, p: { chat: true, mic: false, screen: false, board: false, download: true }, banned: false },
    { n: "نگار رضایی", hue: 20, p: { chat: false, mic: false, screen: false, board: false, download: false }, banned: false },
  ]);
  const toggle = (i: number, k: Perm) => setM((s) => s.map((x, j) => (j === i ? { ...x, p: { ...x.p, [k]: !x.p[k] } } : x)));
  return (
    <div className="space-y-3">
      {m.map((x, i) => (
        <div key={x.n} className={`animate-pop rounded-[14px] border border-line bg-bg p-3 transition-opacity ${x.banned ? "opacity-60" : ""}`}>
          <div className="flex items-center gap-3">
            <Avatar name={x.n} hue={x.hue} size={34} />
            <span className="flex-1 text-sm font-bold">{x.n}</span>
            {x.banned ? (
              <Btn size="sm" onClick={() => setM((s) => s.map((y, j) => (j === i ? { ...y, banned: false } : y)))}>رفع بن</Btn>
            ) : (
              <>
                <button className="btn-icon sm" title="بی‌صدا" aria-label="بی‌صدا" onClick={() => setM((s) => s.map((y, j) => (j === i ? { ...y, p: { ...y.p, mic: false } } : y)))}><MicOff size={14} /></button>
                <button className="btn-icon sm" title="اخراج" aria-label="اخراج" onClick={() => setM((s) => s.filter((_, j) => j !== i))}><UserX size={14} /></button>
                <button className="btn-icon sm !text-red-500" title="بن" aria-label="بن" onClick={() => setM((s) => s.map((y, j) => (j === i ? { ...y, banned: true } : y)))}><Ban size={14} /></button>
              </>
            )}
          </div>
          {!x.banned && (
            <div className="mt-3 grid grid-cols-5 gap-1.5">
              {permMeta.map(({ k, icon: Ic, label }) => (
                <button
                  key={k}
                  aria-pressed={x.p[k]}
                  onClick={() => toggle(i, k)}
                  className={`flex flex-col items-center gap-1 rounded-[10px] border py-2 text-[10.5px] font-bold transition-all active:scale-95 ${
                    x.p[k] ? "border-blue bg-tint text-blue-text" : "border-line bg-surface text-soft"
                  }`}
                >
                  <Ic size={16} />
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
      {!m.length && <p className="py-8 text-center text-sm text-soft">همه اخراج شدند! دوباره صفحه را باز کن 😄</p>}
    </div>
  );
}

/* ───────────────── Spotlight ───────────────── */
function SpotlightDemo() {
  const people = [
    { n: "معلم", hue: 220 }, { n: "سارا", hue: 330 }, { n: "امیر", hue: 160 },
    { n: "نگار", hue: 20 }, { n: "پارسا", hue: 270 }, { n: "مهسا", hue: 190 },
  ];
  const [sel, setSel] = useState(1);
  return (
    <div>
      <div className="relative flex h-[190px] items-center justify-center overflow-hidden rounded-[14px] border border-blue bg-tint">
        <div key={sel} className="animate-pop flex flex-col items-center gap-2">
          <Avatar name={people[sel].n} hue={people[sel].hue} size={84} />
          <b>{people[sel].n}</b>
        </div>
        <span className="chip absolute start-3 top-3"><Star size={12} /> اسپات‌لایت</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
        {people.map((p, i) => (
          <button
            key={p.n}
            onClick={() => setSel(i)}
            className={`flex flex-col items-center gap-1 rounded-[12px] border p-2 text-xs font-bold transition-all hover:-translate-y-0.5 active:scale-95 ${
              sel === i ? "border-blue bg-tint" : "border-line bg-bg"
            }`}
          >
            <Avatar name={p.n} hue={p.hue} size={34} />
            {p.n}
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs text-soft">روی هر شرکت‌کننده بزن تا میزبان او را روی استیج بیاورد.</p>
    </div>
  );
}

/* ───────────────── Explorer ───────────────── */
const tabs: {
  id: string;
  label: string;
  icon: typeof Pen;
  title: string;
  desc: string;
  chips: string[];
  node: () => ReactNode;
}[] = [
  { id: "board", label: "وایت‌برد مشترک", icon: PenLine, title: "یک برد، همه با هم", desc: "خط و شیء بکش، به‌صورت جزئی پاک کن، Undo بزن، صفحهٔ PDF را زیر برد بیاور یا مدیا را روی برد پخش کن.", chips: ["خط و شیء", "پاک‌کردن جزئی", "Undo", "صفحهٔ PDF", "مدیا روی برد"], node: () => <WhiteboardDemo /> },
  { id: "chat", label: "چت و پیام خصوصی", icon: MessageSquare, title: "چت زنده با تاریخچه", desc: "چت عمومی با تاریخچه، پین، ویرایش، حذف و نشانگر تایپینگ؛ به‌علاوهٔ پیام خصوصی داخل همان کلاس.", chips: ["تاریخچه", "پین", "ویرایش", "حذف", "تایپینگ", "پیام خصوصی"], node: () => <ChatDemo /> },
  { id: "qa", label: "پرسش و پاسخ", icon: CircleHelp, title: "سؤال‌ها گم نمی‌شوند", desc: "شرکت‌کنندگان سؤال می‌پرسند و رأی مثبت می‌دهند؛ میزبان پین، هایلایت، مخفی یا بسته می‌کند.", chips: ["سؤال و پاسخ", "پین", "هایلایت", "مخفی", "بستن", "رأی مثبت"], node: () => <QADemo /> },
  { id: "poll", label: "نظرسنجی", icon: BarChart3, title: "نبض کلاس را بگیر", desc: "نظرسنجی بساز و منتشر کن؛ رأی بده، رأی را پس بگیر، ببند، دوباره باز کن و نتایج را وقتی خواستی منتشر کن.", chips: ["ساخت و انتشار", "رأی", "پس‌گرفتن رأی", "بستن و بازگشایی", "انتشار نتایج"], node: () => <PollDemo /> },
  { id: "hand", label: "دست بلند کردن", icon: Hand, title: "نوبت‌دهی منظم", desc: "دست‌ها در صف انتظار جمع می‌شوند و میزبان به ترتیب، نفر بعدی را به صحبت دعوت می‌کند.", chips: ["صف انتظار", "ترتیب نوبت", "واکنش‌ها"], node: () => <HandDemo /> },
  { id: "wait", label: "اتاق انتظار", icon: DoorOpen, title: "درِ کلاس دست توست", desc: "ورودی‌ها در صف می‌ایستند و میزبان تأیید یا رد می‌کند. ورود با لینک و رمز اتاق هم پشتیبانی می‌شود.", chips: ["ورود در صف", "تأیید یا رد", "لینک و رمز اتاق"], node: () => <WaitingDemo /> },
  { id: "perms", label: "مدیریت و مجوزها", icon: ShieldCheck, title: "مجوزِ دانه‌ای برای هر عضو", desc: "چت، میکروفون، اشتراک صفحه، وایت‌برد و دانلود فایل را برای هر نفر جدا باز و بسته کن. بی‌صدا، اخراج، بن و رفع بن هم هست.", chips: ["مجوز هر عضو", "بی‌صدا", "اخراج", "بن / رفع بن"], node: () => <PermsDemo /> },
  { id: "stage", label: "استیج و اسپات‌لایت", icon: Star, title: "نمایش ویژهٔ شرکت‌کننده", desc: "هر شرکت‌کننده را روی استیج بیاور و همه‌چیز را به او متمرکز کن.", chips: ["استیج", "اسپات‌لایت"], node: () => <SpotlightDemo /> },
];

export function LiveExplorer() {
  const [i, setI] = useState(0);
  const t = tabs[i];
  return (
    <section id="features" className="relative mx-auto max-w-7xl px-5 py-16 lg:py-20">
      <SectionHead
        kicker="کلاس زنده"
        title={<>امتحانش کن؛ <span className="text-grad">همین‌جا</span>، همین حالا</>}
        desc="هر تب یک نمونهٔ زندهٔ تعاملی از امکانات اتاق است. روی برد بکش، رأی بده، دست بلند کن و مجوز بده؛ لازم نیست حساب بسازی."
      />
      <Reveal>
        <div className="card-lg grid overflow-hidden lg:grid-cols-[270px_1fr]" style={{ boxShadow: "var(--shadow-lg)" }}>
          <div role="tablist" aria-label="امکانات کلاس زنده" className="scrollbar-none flex gap-1 overflow-x-auto border-b border-line bg-tint/50 p-3 lg:flex-col lg:border-b-0 lg:border-e">
            {tabs.map((x, k) => (
              <button key={x.id} role="tab" aria-selected={i === k} onClick={() => setI(k)} className="tab !w-auto flex-none lg:!w-full">
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-[9px] bg-tint text-blue-text">
                  <x.icon size={16} />
                </span>
                {x.label}
              </button>
            ))}
            <div className="mt-auto hidden rounded-[12px] border border-line bg-surface p-3 text-xs leading-6 text-soft lg:block">
              <FileText size={14} className="mb-1 text-blue-text" />
              اشتراک صفحه با مجوز جداگانه، فایل و مدیا در اتاق، ضبط و گزارش شبکه هم در دسترس‌اند.
            </div>
          </div>
          <div className="min-w-0 p-5 sm:p-8" role="tabpanel" key={t.id}>
            <div className="animate-pop">
              <h3 className="text-3xl">{t.title}</h3>
              <p className="mt-2 max-w-2xl text-soft">{t.desc}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {t.chips.map((c) => (
                  <span key={c} className="chip">{c}</span>
                ))}
              </div>
              <div className="mt-6 rounded-[16px] border border-line bg-surface p-4 sm:p-5">{t.node()}</div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
