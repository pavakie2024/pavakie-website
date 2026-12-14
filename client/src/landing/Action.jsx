import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  BellRing,
  BotMessageSquare,
  BusFront,
  CalendarCheck,
  ChartNoAxesCombined,
  ChevronLeft,
  ChevronRight,
  MonitorPlay,
  ScanFace,
  UtensilsCrossed,
} from "lucide-react";
import { SHOTS } from "./data.js";
import { Btn, Ico, Reveal, Words, ease } from "./ui.jsx";

/** Icon and caption per screen, in the same order as SHOTS. */
const META = [
  { icon: BusFront, text: "Live bus location and ETA for every stop." },
  { icon: ScanFace, text: "Employees check in with a quick face scan." },
  { icon: BotMessageSquare, text: "Instant answers to HR, IT and policy questions." },
  { icon: UtensilsCrossed, text: "Order lunch ahead and skip the queue." },
  { icon: CalendarCheck, text: "Live attendance for every team." },
  { icon: BellRing, text: "Timely alerts for buses, meals and HR updates." },
  { icon: ChartNoAxesCombined, text: "Dashboards that show how the workplace is running." },
];
const AUTO_MS = 2400;

export default function Action() {
  const n = SHOTS.length;
  const [active, setActive] = useState(2);
  const [paused, setPaused] = useState(false);
  const go = (i) => setActive(((i % n) + n) % n);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => go(active + 1), AUTO_MS);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, paused]);

  const meta = META[active];

  return (
    <section className="ac" id="see-it-in-action">
      <div className="ac-stage">
        <span className="ac-glow g1" aria-hidden="true" />
        <span className="ac-glow g2" aria-hidden="true" />

        <div className="ac-head">
          <Reveal className="ac-chip">
            <MonitorPlay size={16} /> Product tour
          </Reveal>
          <Words text={["See It in Action"]} />
          <Reveal as="p" delay={0.15}>
            See how the AI agent, attendance, bus tracking and meal pre-ordering work together. Personalized walk-throughs available.
          </Reveal>
        </div>

        <div
          className="ac-flow"
          role="region"
          aria-roledescription="carousel"
          aria-label="Pavakie EIS screens"
        >
          <motion.div
            className="ac-track"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragStart={() => setPaused(true)}
            onDragEnd={(_, info) => {
              setPaused(false);
              if (info.offset.x < -50) go(active + 1);
              else if (info.offset.x > 50) go(active - 1);
            }}
          >
            {SHOTS.map((s, i) => {
              // shortest signed distance from the active screen, wrapping around
              let d = i - active;
              if (d > n / 2) d -= n;
              if (d < -n / 2) d += n;
              const a = Math.abs(d);
              return (
                <motion.button
                  key={s.src}
                  type="button"
                  className={`ac-slide${d === 0 ? " on" : ""}`}
                  onClick={() => go(i)}
                  aria-label={s.label}
                  aria-current={d === 0}
                  tabIndex={a > 2 ? -1 : 0}
                  animate={{
                    x: `${d * 58}%`,
                    scale: 1 - Math.min(a, 3) * 0.13,
                    rotateY: d * -32,
                    opacity: a > 2 ? 0 : a === 2 ? 0.55 : 1,
                    zIndex: 10 - a,
                  }}
                  transition={{ duration: 0.6, ease }}
                >
                  <img src={s.src} alt="" draggable="false" />
                  <span className="ac-shade" style={{ opacity: Math.min(a, 3) * 0.34 }} />
                </motion.button>
              );
            })}
          </motion.div>

          <button type="button" className="ac-arrow prev" onClick={() => go(active - 1)} aria-label="Previous screen">
            <ChevronLeft size={22} />
          </button>
          <button type="button" className="ac-arrow next" onClick={() => go(active + 1)} aria-label="Next screen">
            <ChevronRight size={22} />
          </button>
        </div>

        <motion.div key={active} className="ac-caption" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}>
          <Ico icon={meta.icon} size={46} tone="glass" />
          <span>
            <b>{SHOTS[active].label}</b>
            {meta.text}
          </span>
        </motion.div>

        <div className="ac-tabs" role="tablist" aria-label="Choose a screen">
          {SHOTS.map((s, i) => {
            const Icon = META[i].icon;
            const on = i === active;
            return (
              <button key={s.src} type="button" role="tab" aria-selected={on} className={`ac-tab${on ? " on" : ""}`} onClick={() => go(i)}>
                <Icon size={16} />
                {s.label}
              </button>
            );
          })}
        </div>

        <Reveal className="center ac-cta" delay={0.1}>
          <Btn href="/#book-a-demo" variant="brand">
            Schedule Your Demo
          </Btn>
        </Reveal>
      </div>
    </section>
  );
}
