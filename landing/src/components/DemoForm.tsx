import { useRef, useState } from "react";
import { toast } from "sonner";
import { Reveal, SectionHead } from "./ui";

/**
 * Block 10 — demo request with swipe-to-confirm (vibefarsi V5).
 * Drag the thumb left (RTL: from the start side) to send; it snaps back
 * if released early. Enter/Space on the thumb is the keyboard path.
 * No network call in this preview — the request is confirmed on the page
 * and the support line is shown.
 */

const PHONE_RE = /^(\+98|0)?9\d{9}$/;

export default function DemoForm() {
  const [school, setSchool] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ school?: string; name?: string; phone?: string }>({});
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const startX = useRef(0);
  const wasDrag = useRef(false);
  const lastDragEnd = useRef(0);

  function validate(): boolean {
    const e: typeof errors = {};
    if (school.trim().length < 2) e.school = "نام مدرسه را بنویسید.";
    if (name.trim().length < 2) e.name = "نام و نام خانوادگی را بنویسید.";
    const digits = phone.replace(/[\s-]/g, "");
    if (!PHONE_RE.test(digits)) e.phone = "شمارهٔ همراه را درست بنویسید؛ مثلاً ۰۹۱۲۳۴۵۶۷۸۹.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function attemptSend() {
    if (!validate()) {
      toast.error("فرم کامل نیست — موارد مشخص‌شده را اصلاح کنید.");
      progressRef.current = 0;
      setProgress(0);
      return;
    }
    setDone(true);
    toast.success("درخواست دمو ثبت شد — پشتیبانی در ساعت کاری با شما تماس می‌گیرد.");
  }

  function setFromClientX(clientX: number) {
    const el = trackRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    // RTL: thumb starts at the right (inline-start); drag leftwards.
    const travelled = startX.current - clientX;
    const p = Math.min(1, Math.max(0, travelled / (r.width - 56)));
    progressRef.current = p;
    setProgress(p);
  }

  const fieldCls =
    "min-h-12 w-full rounded-2xl border-2 bg-card px-4 text-base text-ink placeholder:text-faint";
  const errCls = "border-live";
  const okCls = "border-line-dark";

  return (
    <section id="demo" className="mx-auto max-w-3xl scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24">
      <SectionHead
        kicker="درخواست دمو"
        title="درخواست جلسهٔ دمو"
        lead="با فرم درخواست تماس شروع می‌شود؛ جلسهٔ دمو می‌گذاریم و اتاق زنده را با برنامهٔ واقعی مدرسهٔ شما تست می‌کنید. پشتیبانی در ساعت کاری (شنبه تا پنجشنبه ۹ تا ۱۸) با شما تماس می‌گیرد."
      />
      <Reveal className="mt-10">
        {done ? (
          <div
            data-testid="demo-success"
            className="glass rounded-[24px] border-2 border-ok p-8 text-center"
          >
            <p className="mx-auto flex size-14 items-center justify-center rounded-full bg-ok text-2xl font-black text-white">
              ✓
            </p>
            <h3 className="mt-4 text-2xl font-black text-ink">درخواست شما ثبت شد</h3>
            <p className="mt-2 text-base leading-8 text-muted">
              مدرسهٔ <strong className="text-ink">{school.trim()}</strong> —{" "}
              {name.trim()} عزیز، پشتیبانی درود در ساعت کاری (شنبه تا پنجشنبه ۹
              تا ۱۸) با شمارهٔ {phone.trim()} تماس می‌گیرد.
            </p>
            <p className="mt-3 text-sm text-faint">
              اگر عجله دارید: ۰۲۱-۹۱۰۰-۰۰۰۰ — doroodapp.ir
            </p>
            <button
              type="button"
              onClick={() => {
                setDone(false);
                setProgress(0);
              }}
              className="pressable mt-5 min-h-11 rounded-full border-2 border-line-dark bg-card px-5 text-sm font-extrabold text-ink"
            >
              ثبت درخواست دیگر
            </button>
          </div>
        ) : (
          <form
            noValidate
            onSubmit={(e) => e.preventDefault()}
            className="glass rounded-[24px] p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="demo-school" className="mb-1.5 block text-sm font-extrabold text-ink">
                  نام مدرسه
                </label>
                <input
                  id="demo-school"
                  data-testid="demo-school"
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                  placeholder="نام مدرسه"
                  aria-invalid={Boolean(errors.school)}
                  aria-describedby={errors.school ? "demo-school-err" : undefined}
                  className={`${fieldCls} ${errors.school ? errCls : okCls}`}
                />
                {errors.school ? (
                  <p id="demo-school-err" role="alert" className="mt-1.5 text-sm font-bold text-live">
                    {errors.school}
                  </p>
                ) : null}
              </div>
              <div>
                <label htmlFor="demo-name" className="mb-1.5 block text-sm font-extrabold text-ink">
                  نام و نام خانوادگی
                </label>
                <input
                  id="demo-name"
                  data-testid="demo-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="نام و نام خانوادگی"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "demo-name-err" : undefined}
                  className={`${fieldCls} ${errors.name ? errCls : okCls}`}
                />
                {errors.name ? (
                  <p id="demo-name-err" role="alert" className="mt-1.5 text-sm font-bold text-live">
                    {errors.name}
                  </p>
                ) : null}
              </div>
              <div>
                <label htmlFor="demo-phone" className="mb-1.5 block text-sm font-extrabold text-ink">
                  تلفن همراه
                </label>
                <input
                  id="demo-phone"
                  data-testid="demo-phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                  inputMode="tel"
                  dir="ltr"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "demo-phone-err" : undefined}
                  className={`${fieldCls} ${errors.phone ? errCls : okCls}`}
                />
                {errors.phone ? (
                  <p id="demo-phone-err" role="alert" className="mt-1.5 text-sm font-bold text-live">
                    {errors.phone}
                  </p>
                ) : null}
              </div>
            </div>

            {/* swipe-to-confirm */}
            <div className="mt-7">
              <p className="mb-2 text-sm font-extrabold text-ink">
                برای ارسال، دکمه را به چپ بکشید
              </p>
              <div
                ref={trackRef}
                data-testid="demo-swipe-track"
                className="relative h-14 overflow-hidden rounded-full border-2 border-line-dark bg-surface"
              >
                <div
                  aria-hidden
                  className="absolute inset-y-0 start-0 bg-gold transition-[width] duration-75"
                  style={{ width: `${progress * 100}%` }}
                />
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm font-extrabold text-muted">
                  {progress > 0.85 ? "رها کنید تا ارسال شود" : "بکشید تا ارسال شود"}
                </span>
                <button
                  type="button"
                  data-testid="demo-swipe-thumb"
                  aria-label="برای ارسال درخواست دمو بکشید یا Enter بزنید"
                  onPointerDown={(e) => {
                    dragging.current = true;
                    wasDrag.current = false;
                    startX.current = e.clientX;
                    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
                  }}
                  onPointerMove={(e) => {
                    if (dragging.current) {
                      wasDrag.current = true;
                      setFromClientX(e.clientX);
                    }
                  }}
                  onPointerUp={() => {
                    dragging.current = false;
                    lastDragEnd.current = Date.now();
                    if (progressRef.current >= 0.85) {
                      attemptSend();
                    } else {
                      progressRef.current = 0;
                      setProgress(0);
                    }
                  }}
                  onPointerCancel={() => {
                    dragging.current = false;
                    lastDragEnd.current = Date.now();
                    progressRef.current = 0;
                    setProgress(0);
                  }}
                  onClick={() => {
                    // Keyboard path (Enter/Space): confirm directly.
                    // Ignore the click that follows a pointer drag — but
                    // only a *recent* one: a stale flag from an earlier
                    // swipe (whose thumb unmounted on success) must not
                    // block a later keyboard confirm.
                    if (wasDrag.current && Date.now() - lastDragEnd.current < 500) {
                      wasDrag.current = false;
                      return;
                    }
                    wasDrag.current = false;
                    attemptSend();
                  }}
                  className="pressable absolute top-1 z-10 flex h-11 w-14 cursor-grab items-center justify-center rounded-full bg-trust text-base font-black text-white shadow-md active:cursor-grabbing"
                  style={{
                    left: `calc(${(1 - progress) * 100}% - ${(1 - progress) * 56}px)`,
                  }}
                >
                  ←
                </button>
              </div>
              <p className="mt-2 text-xs leading-6 text-faint">
                این پیش‌نمایش داده‌ای به سرور نمی‌فرستد؛ درخواست روی همین صفحه
                ثبت می‌شود.
              </p>
            </div>
          </form>
        )}
      </Reveal>
    </section>
  );
}
