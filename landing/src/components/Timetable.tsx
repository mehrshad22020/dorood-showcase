import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { CLASS_SUBJECTS, HOURS } from "../data/content";
import {
  faDigits,
  JALALI_MONTHS,
  JALALI_WEEKDAYS,
  jalaliMonthDays,
  jalaliToGregorian,
  jalaliWeekdayIndex,
  toJalaali,
} from "../lib/jalaali";
import { Reveal, SectionHead } from "./ui";

/**
 * Block 6 — draggable Jalali timetable + red «الان» line + week switcher
 * + Jalali-year heatmap (vibefarsi time-grid + heatmap devices).
 * Drag with pointer (touch drag works); tap a block then tap a cell to move.
 */

interface Block {
  id: string;
  day: number; // 0 = Saturday … 5 = Thursday
  hour: number; // index into HOURS
  title: string;
}

function initialBlocks(): Block[] {
  const blocks: Block[] = [];
  CLASS_SUBJECTS.forEach((d, day) => {
    d.lessons.forEach((title, i) => {
      blocks.push({ id: `${day}-${i}`, day, hour: (i * 2) % HOURS.length, title });
    });
  });
  return blocks;
}

function saturdayOf(date: Date): Date {
  const d = new Date(date);
  d.setDate(d.getDate() - jalaliWeekdayIndex(d));
  d.setHours(0, 0, 0, 0);
  return d;
}

export default function Timetable() {
  const today = useMemo(() => new Date(), []);
  const todayJ = useMemo(() => toJalaali(today), [today]);
  const [weekOffset, setWeekOffset] = useState(0);
  const [blocks, setBlocks] = useState<Block[]>(initialBlocks);
  const [selected, setSelected] = useState<string | null>(null);
  const [hoverCell, setHoverCell] = useState<{ day: number; hour: number } | null>(null);
  const [dragId, setDragId] = useState<string | null>(null);
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const lastWasDrag = useRef(false);
  const gridRef = useRef<HTMLDivElement>(null);

  const weekStart = useMemo(() => {
    const s = saturdayOf(today);
    s.setDate(s.getDate() + weekOffset * 7);
    return s;
  }, [today, weekOffset]);

  const weekDays = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const d = new Date(weekStart);
        d.setDate(d.getDate() + i);
        return { date: d, j: toJalaali(d) };
      }),
    [weekStart],
  );

  const nowLine = useMemo(() => {
    if (weekOffset !== 0) return null;
    const wd = jalaliWeekdayIndex(today);
    if (wd === 6) return null; // Friday — holiday
    const mins = today.getHours() * 60 + today.getMinutes();
    if (mins < 8 * 60 || mins > 14 * 60) return null;
    return { day: wd, topPx: ((mins - 8 * 60) / 60) * 68 }; // 64px cell + 4px gap
  }, [today, weekOffset]);

  // ---- pointer drag ----
  useEffect(() => {
    if (!dragId) return;
    function onMove(e: PointerEvent) {
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const cell = el?.closest?.("[data-cell]") as HTMLElement | null;
      if (cell) {
        setHoverCell({
          day: Number(cell.dataset.day),
          hour: Number(cell.dataset.hour),
        });
      } else {
        setHoverCell(null);
      }
    }
    function onUp(e: PointerEvent) {
      const moved =
        dragStart.current &&
        Math.hypot(e.clientX - dragStart.current.x, e.clientY - dragStart.current.y) > 6;
      lastWasDrag.current = Boolean(moved);
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const cell = el?.closest?.("[data-cell]") as HTMLElement | null;
      if (moved && cell) {
        const day = Number(cell.dataset.day);
        const hour = Number(cell.dataset.hour);
        setBlocks((bs) => bs.map((b) => (b.id === dragId ? { ...b, day, hour } : b)));
        toast.success(`«${blocks.find((b) => b.id === dragId)?.title}» به ${JALALI_WEEKDAYS[day]} ساعت ${HOURS[hour]} منتقل شد.`);
      }
      setDragId(null);
      setHoverCell(null);
      dragStart.current = null;
    }
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [dragId, blocks]);

  function onBlockPointerDown(e: React.PointerEvent, id: string) {
    dragStart.current = { x: e.clientX, y: e.clientY };
    setDragId(id);
  }

  function onBlockClick(id: string) {
    // A tap without drag toggles selection (tap-to-move for touch/keyboard).
    // Ignore the click that follows a real drag — the drop already moved it.
    if (lastWasDrag.current) {
      lastWasDrag.current = false;
      return;
    }
    setSelected((s) => (s === id ? null : id));
  }

  function onCellClick(day: number, hour: number) {
    if (!selected) return;
    setBlocks((bs) => bs.map((b) => (b.id === selected ? { ...b, day, hour } : b)));
    const b = blocks.find((x) => x.id === selected);
    toast.success(`«${b?.title}» به ${JALALI_WEEKDAYS[day]} ساعت ${HOURS[hour]} منتقل شد.`);
    setSelected(null);
  }

  // ---- heatmap (Jalali year 1405, structural: class day vs Friday) ----
  const heatmap = useMemo(() => {
    const year = 1405;
    return JALALI_MONTHS.map((name, m) => {
      const days = jalaliMonthDays(year, m + 1);
      const cells = Array.from({ length: days }, (_, d) => {
        const g = jalaliToGregorian(year, m + 1, d + 1);
        const isFriday = g.getDay() === 5;
        const isToday =
          year === todayJ.jy && m + 1 === todayJ.jm && d + 1 === todayJ.jd;
        return { day: d + 1, isFriday, isToday };
      });
      return { name, cells };
    });
  }, [todayJ]);

  return (
    <section id="timetable" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24">
      <SectionHead
        kicker="سال تحصیلی، به شمسی"
        title="برنامهٔ هفتگی شمسی — جدول نمونه را جابه‌جا کنید"
        lead="این جدول یک نمونه است، نه برنامهٔ یک مدرسهٔ واقعی — کلاس‌ها را مدرسه تعریف می‌کند. بلوک «کلاس نمونه» را بکشید یا روی آن بزنید و بعد روی خانهٔ مقصد؛ خط «الان» را هم ببینید."
      />

      <Reveal className="mt-10">
        <div className="glass rounded-[24px] p-4 sm:p-6">
          {/* week switcher */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                data-testid="tt-week-prev"
                onClick={() => setWeekOffset((o) => o - 1)}
                aria-label="هفتهٔ قبل"
                className="pressable flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line-dark bg-card text-lg font-black text-ink"
              >
                ‹
              </button>
              <button
                type="button"
                data-testid="tt-week-next"
                onClick={() => setWeekOffset((o) => o + 1)}
                aria-label="هفتهٔ بعد"
                className="pressable flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line-dark bg-card text-lg font-black text-ink"
              >
                ›
              </button>
              <button
                type="button"
                data-testid="tt-week-today"
                onClick={() => setWeekOffset(0)}
                className="pressable min-h-11 rounded-full bg-trust px-5 text-sm font-extrabold text-white"
              >
                امروز
              </button>
            </div>
            <p className="ms-auto text-sm font-bold text-ink">
              هفتهٔ {faDigits(weekDays[0].j.jd)} تا {faDigits(weekDays[6].j.jd)}{" "}
              {JALALI_MONTHS[weekDays[0].j.jm - 1]} {faDigits(weekDays[0].j.jy)}
            </p>
          </div>

          {/* week strip */}
          <div className="mt-5 grid grid-cols-7 gap-1.5 text-center" role="list" aria-label="روزهای هفته">
            {weekDays.map((d, i) => {
              const isToday =
                weekOffset === 0 && d.j.jd === todayJ.jd && d.j.jm === todayJ.jm;
              return (
                <div
                  key={i}
                  role="listitem"
                  className={`rounded-xl px-1 py-2 ${
                    isToday
                      ? "bg-trust text-white"
                      : i === 6
                        ? "bg-gold-tint text-gold-dark"
                        : "bg-surface text-ink"
                  }`}
                >
                  <span className="block text-xs font-bold">{JALALI_WEEKDAYS[i]}</span>
                  <span className="tnum mt-0.5 block text-base font-black">{faDigits(d.j.jd)}</span>
                  {i === 6 ? <span className="block text-[10px]">تعطیل</span> : null}
                </div>
              );
            })}
          </div>

          {/* grid: hour gutter + one relative column per day */}
          <div ref={gridRef} className="relative mt-5 overflow-x-auto">
            <div className="min-w-[640px]">
              <div className="flex gap-1">
                <div className="w-16 shrink-0" />
                {weekDays.slice(0, 6).map((d, i) => (
                  <div
                    key={i}
                    className="flex-1 py-1 text-center text-xs font-extrabold text-muted"
                  >
                    {JALALI_WEEKDAYS[i]} {faDigits(d.j.jd)}
                  </div>
                ))}
              </div>
              <div className="flex gap-1">
                <div className="flex w-16 shrink-0 flex-col gap-1">
                  {HOURS.map((h) => (
                    <div
                      key={h}
                      className="tnum flex h-16 items-start justify-center pt-1 text-xs font-bold text-faint"
                    >
                      {h}
                    </div>
                  ))}
                </div>
                {weekDays.slice(0, 6).map((_, day) => (
                  <div key={day} className="relative flex flex-1 flex-col gap-1">
                    {HOURS.map((h, hour) => {
                      const block = blocks.find((b) => b.day === day && b.hour === hour);
                      const isHover =
                        hoverCell?.day === day && hoverCell?.hour === hour;
                      return (
                        <div
                          key={hour}
                          data-cell
                          data-day={day}
                          data-hour={hour}
                          onClick={() => onCellClick(day, hour)}
                          className={`relative h-16 rounded-xl border ${
                            isHover
                              ? "border-gold bg-gold-tint"
                              : selected
                                ? "border-dashed border-trust/40 bg-surface"
                                : "border-line bg-surface/60"
                          }`}
                        >
                          {block ? (
                            <button
                              type="button"
                              data-testid={`tt-block-${block.id}`}
                              onPointerDown={(e) => onBlockPointerDown(e, block.id)}
                              onClick={() => onBlockClick(block.id)}
                              aria-label={`${block.title} — ${JALALI_WEEKDAYS[day]} ساعت ${h}. برای جابه‌جایی بکشید یا انتخاب کنید و روی خانهٔ مقصد بزنید.`}
                              className={`tt-block pressable absolute inset-1 flex flex-col justify-center rounded-lg px-2 text-start text-white shadow-sm ${
                                selected === block.id
                                  ? "bg-gold text-on-gold ring-2 ring-ink"
                                  : "bg-trust"
                              }`}
                            >
                              <span className="text-xs font-extrabold leading-5">
                                {block.title}
                              </span>
                              <span className="text-[10px] opacity-80">بکشید یا بزنید</span>
                            </button>
                          ) : null}
                        </div>
                      );
                    })}
                    {/* red «الان» line, anchored inside today's column */}
                    {nowLine && nowLine.day === day ? (
                      <div
                        className="pointer-events-none absolute inset-x-0 z-10 flex items-center"
                        style={{ top: `${nowLine.topPx}px` }}
                        aria-hidden
                      >
                        <span className="absolute -top-2.5 start-0 z-10 rounded-full bg-live px-2 py-0.5 text-[10px] font-black text-white">
                          الان
                        </span>
                        <span className="block h-0.5 w-full bg-live" />
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm text-faint">
            امروز {JALALI_WEEKDAYS[jalaliWeekdayIndex(today)]} {faDigits(todayJ.jd)}{" "}
            {JALALI_MONTHS[todayJ.jm - 1]} {faDigits(todayJ.jy)} است. جمعه تعطیل است.
          </p>
        </div>
      </Reveal>

      {/* Jalali-year heatmap */}
      <Reveal className="mt-6">
        <div className="glass rounded-[24px] p-4 sm:p-6">
          <h3 className="text-lg font-extrabold text-ink">تقویم سال تحصیلی ۱۴۰۵</h3>
          <p className="mt-1 text-sm text-muted">
            ساختار هفتهٔ مدرسه در یک نگاه — روزهای کلاس و جمعه‌های تعطیل. نمونهٔ
            نمایشی، نه دادهٔ واقعی یک مدرسه.
          </p>
          <div className="mt-4 overflow-x-auto pb-1">
            <div className="flex min-w-[720px] gap-2" role="img" aria-label="تقویم سال ۱۴۰۵: روزهای کلاس آبی و جمعه‌ها طلایی‌اند">
              {heatmap.map((m) => (
                <div key={m.name} className="flex-1">
                  <p className="mb-1.5 text-center text-[11px] font-extrabold text-muted">
                    {m.name}
                  </p>
                  <div className="grid grid-cols-5 gap-1">
                    {m.cells.map((c) => (
                      <span
                        key={c.day}
                        title={`${faDigits(c.day)} ${m.name}`}
                        className={`aspect-square w-full rounded-[4px] ${
                          c.isToday
                            ? "bg-gold ring-2 ring-ink"
                            : c.isFriday
                              ? "bg-gold/45"
                              : "bg-trust/70"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <span className="inline-block size-3 rounded-sm bg-trust/70" /> روز کلاس
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block size-3 rounded-sm bg-gold/45" /> جمعه — تعطیل
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block size-3 rounded-sm bg-gold ring-1 ring-ink" /> امروز
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
