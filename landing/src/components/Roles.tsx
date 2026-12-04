import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ROLES, type RoleId } from "../data/content";
import { CountUp, Reveal } from "./ui";

/**
 * Block 3 — role tabs (Zoom) + role picker (Shad).
 * The ONE dark band on the page (M3 tonal separation): the band itself
 * is the interactive switcher, not a static panel.
 */

export default function Roles() {
  const [role, setRole] = useState<RoleId>("teacher");
  const current = ROLES.find((r) => r.id === role) ?? ROLES[1];

  return (
    <section id="roles" className="scroll-mt-24 bg-ink py-16 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-semibold text-gold">
            <span className="inline-block size-2 rounded-full bg-gold" aria-hidden />
            یک محصول، چهار نگاه
          </p>
          <h2 className="text-3xl font-extrabold leading-[1.3] sm:text-4xl">
            یک کلاس، چهار نگاه
          </h2>
          <p className="mt-3 text-base leading-8 text-white/75">
            مدیر، معلم، دانش‌آموز و اولیا هر کدام درود را برای کار خودشان
            می‌بینند. شما کی هستید؟
          </p>
        </Reveal>

        {/* "تو کی هستی؟" picker (Shad device) */}
        <Reveal className="mt-8 flex flex-wrap justify-center gap-3" delay={0.05}>
          {ROLES.map((r) => (
            <button
              key={r.id}
              type="button"
              data-testid={`role-picker-${r.id}`}
              onClick={() => setRole(r.id)}
              aria-pressed={role === r.id}
              className={`pressable min-h-12 rounded-full px-6 text-base font-extrabold transition-colors ${
                role === r.id
                  ? "bg-gold text-on-gold"
                  : "border-2 border-white/30 bg-white/5 text-white hover:border-gold/70"
              }`}
            >
              {r.label}
            </button>
          ))}
        </Reveal>

        {/* tabs with layoutId underline (animate-ui animated-tabs pattern) */}
        <div
          role="tablist"
          aria-label="نقش‌ها"
          className="mt-10 flex justify-center gap-1 overflow-x-auto rounded-full border border-white/20 bg-white/5 p-1.5 sm:mx-auto sm:w-fit"
        >
          {ROLES.map((r) => (
            <button
              key={r.id}
              type="button"
              role="tab"
              aria-selected={role === r.id}
              data-testid={`role-tab-${r.id}`}
              onClick={() => setRole(r.id)}
              className={`pressable relative min-h-11 flex-1 whitespace-nowrap rounded-full px-5 text-sm font-extrabold sm:flex-none ${
                role === r.id ? "text-on-gold" : "text-white/80"
              }`}
            >
              {role === r.id ? (
                <motion.span
                  layoutId="role-tab-pill"
                  className="absolute inset-0 rounded-full bg-gold"
                  transition={{ type: "spring", duration: 0.3, bounce: 0 }}
                />
              ) : null}
              <span className="relative">{r.label}</span>
            </button>
          ))}
        </div>

        {/* panel swaps per role */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="mt-10"
          >
            <div className="grid items-start gap-6 lg:grid-cols-[280px_1fr]">
              <div className="glass-dark rounded-[24px] p-6 text-center">
                <p className="text-sm font-bold text-white/70">برای {current.label}</p>
                <p className="mt-2 text-5xl font-black text-gold">
                  <CountUp to={current.stat.value} />
                </p>
                <p className="mt-2 text-sm leading-7 text-white/80">{current.stat.label}</p>
                <p className="mt-4 border-t border-white/15 pt-4 text-base leading-8 text-white">
                  {current.tagline}
                </p>
              </div>
              <div>
                <div className="grid gap-4 sm:grid-cols-3">
                  {current.jobs.map((j, i) => (
                    <article
                      key={j.title}
                      className="glass-dark lift rounded-[24px] p-5"
                    >
                      <p className="text-xs font-bold text-gold">
                        {["۰۱", "۰۲", "۰۳"][i]}
                      </p>
                      <h3 className="mt-2 text-base font-extrabold leading-7">{j.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-white/75">{j.detail}</p>
                    </article>
                  ))}
                </div>
                <ol className="mt-6 grid gap-3 sm:grid-cols-3">
                  {current.steps.map((s, i) => (
                    <li
                      key={s.title}
                      className="glass-dark flex gap-3 rounded-2xl p-4"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gold text-sm font-black text-on-gold">
                        {["۱", "۲", "۳"][i]}
                      </span>
                      <span>
                        <span className="block text-sm font-extrabold">{s.title}</span>
                        <span className="mt-1 block text-xs leading-6 text-white/70">
                          {s.detail}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
