import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BellRing, BriefcaseBusiness, BusFront, CheckCheck, ChefHat, ChartNoAxesCombined, Network, ScanFace } from "lucide-react";
import { CAFETERIA, QUESTIONS, UPDATES } from "./data.js";
import { Btn, CountUp, Ico, IconTile, Reveal, Words, ease } from "./ui.jsx";

const BARS = [40, 62, 34, 70, 52, 84, 46, 92, 58, 76, 64, 88];
const ATTENDANCE = [
  { label: "Remote", n: 38 },
  { label: "Late", n: 12 },
  { label: "On leave", n: 48 },
];
const BUS_ROUTE = "M16 120 C 70 120, 80 40, 150 56 S 240 110, 300 26";

/** Cycles 0..n-1 every `ms` milliseconds. */
function useTicker(n, ms) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % n), ms);
    return () => clearInterval(id);
  }, [n, ms]);
  return i;
}

export default function Teams() {
  return (
    <section className="bt" id="about">
      <div className="sec-head bt-head">
        <IconTile icon={Network} />
        <Words text={["Intelligence Across", "Every Team"]} />
        <Reveal as="p" delay={0.15}>
          From HR to Operations, Admin to Transport – Pavakie EIS brings everyday workplace services into one app, so every team gets quick,
          reliable answers.
        </Reveal>
      </div>

      <motion.div
        className="bt-grid"
        initial="hide"
        whileInView="show"
        viewport={{ once: true, margin: "-12% 0px" }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      >
        <HrCard />
        <AttendanceCard />
        <AdoptionCard />
        <BusCard />
        <FoodCard />
        <UpdatesCard />
      </motion.div>

      <Reveal className="bt-cta" delay={0.2}>
        <Btn href="/#book-a-demo">Get a Demo</Btn>
      </Reveal>
    </section>
  );
}

const cardV = {
  hide: { opacity: 0, y: 60, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease } },
};

/** Card shell: team label, title, hover lift and a glow that follows the cursor. */
function Card({ area, icon: Icon, team, title, dark, children }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <motion.article className={`bt-card${dark ? " dark" : ""}`} style={{ gridArea: area }} variants={cardV} onMouseMove={move}>
      <span className="bt-glow" aria-hidden="true" />
      <header className="bt-card-head">
        <span className="bt-team">
          <Ico icon={Icon} size={40} tone={dark ? "glass" : "brand"} />
          <span className="bt-chip">{team}</span>
        </span>
        <h3>{title}</h3>
      </header>
      <div className="bt-body">{children}</div>
    </motion.article>
  );
}

function HrCard() {
  const qs = QUESTIONS.slice(0, 4);
  const active = useTicker(qs.length, 2200);
  return (
    <Card area="hr" icon={BriefcaseBusiness} team="HR" title="Every policy question, answered in seconds" dark>
      <ul className="bt-qs">
        {qs.map((q, i) => (
          <li key={q} className={i === active ? "on" : ""}>
            <span>{q}</span>
            <AnimatePresence>
              {i === active && (
                <motion.em initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
                  <CheckCheck size={15} /> Answered · 2s
                </motion.em>
              )}
            </AnimatePresence>
          </li>
        ))}
      </ul>
      <div className="bt-bars" aria-hidden="true">
        {BARS.map((h, i) => (
          <motion.i
            key={i}
            style={{ height: `${h}%` }}
            variants={{ hide: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 0.8, ease, delay: 0.5 + i * 0.04 } } }}
          />
        ))}
      </div>
      <p className="bt-foot">
        <b>
          <CountUp to={1284} />
        </b>{" "}
        questions answered this month
      </p>
    </Card>
  );
}

function AttendanceCard() {
  return (
    <Card area="ops" icon={ScanFace} team="Operations" title="Live attendance">
      <div className="bt-ring">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="42" className="bg" />
          <motion.circle
            cx="50"
            cy="50"
            r="42"
            className="fg"
            variants={{ hide: { pathLength: 0 }, show: { pathLength: 352 / 450, transition: { duration: 1.8, ease, delay: 0.4 } } }}
          />
        </svg>
        <div>
          <strong>
            <CountUp to={352} />
          </strong>
          <small>of 450 on duty</small>
        </div>
      </div>
      <ul className="bt-legend">
        {ATTENDANCE.map((a) => (
          <li key={a.label}>
            <span>{a.label}</span>
            <b>{a.n}</b>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function AdoptionCard() {
  return (
    <Card area="adopt" icon={ChartNoAxesCombined} team="Leadership" title="AI adoption">
      <p className="bt-big">
        +<CountUp to={23} />%
      </p>
      <svg className="bt-spark" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
        <motion.path
          d="M0 56 L25 50 L45 40 L70 42 L95 30 L120 32 L145 18 L170 14 L200 4"
          variants={{ hide: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 1.6, ease, delay: 0.6 } } }}
        />
      </svg>
    </Card>
  );
}

function BusCard() {
  return (
    <Card area="bus" icon={BusFront} team="Transport" title="Route 4 · Gandhipuram">
      <div className="bt-map" aria-hidden="true">
        <svg viewBox="0 0 316 140" preserveAspectRatio="none">
          <path d={BUS_ROUTE} className="road" />
          <path d={BUS_ROUTE} className="route" />
          <circle r="7" className="bus">
            <animateMotion dur="6s" repeatCount="indefinite" path={BUS_ROUTE} keyPoints="0;0.85;0.85" keyTimes="0;0.8;1" calcMode="linear" />
          </circle>
        </svg>
      </div>
      <p className="bt-eta">
        Arriving in <b>6 min</b>
      </p>
    </Card>
  );
}

function FoodCard() {
  const max = Math.max(...CAFETERIA.map((c) => c.orders));
  return (
    <Card area="food" icon={ChefHat} team="Admin & Cafeteria" title="Lunch pre-orders">
      <div className="bt-food">
        <div className="bt-food-total">
          <strong>
            <CountUp to={350} />
          </strong>
          <small>meals ordered · cutoff 11:30 AM</small>
        </div>
        <ul>
          {CAFETERIA.map((c, i) => (
            <li key={c.name}>
              <span>{c.name}</span>
              <i>
                <motion.em
                  style={{ width: `${(c.orders / max) * 100}%` }}
                  variants={{ hide: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1, ease, delay: 0.5 + i * 0.1 } } }}
                />
              </i>
              <b>{c.orders}</b>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

function UpdatesCard() {
  const i = useTicker(UPDATES.length, 3000);
  const u = UPDATES[i];
  return (
    <Card area="upd" icon={BellRing} team="Everyone" title="Today's updates">
      <div className="bt-upd">
        <AnimatePresence mode="wait">
          <motion.div
            key={u.tag}
            className="bt-upd-item"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.45, ease }}
          >
            <em>{u.tag}</em>
            <p>{u.text}</p>
          </motion.div>
        </AnimatePresence>
        <span className="bt-dots">
          {UPDATES.map((x, k) => (
            <i key={x.tag} className={k === i ? "on" : ""} />
          ))}
        </span>
      </div>
    </Card>
  );
}
