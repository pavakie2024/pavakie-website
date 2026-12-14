import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { CircleCheck, ClipboardList, Rocket, Settings2, TrendingUp, Waypoints } from "lucide-react";
import { STEPS } from "./data.js";
import { Btn, Ico, IconTile, Reveal, Words } from "./ui.jsx";

/** Icon, checklist (taken from each step's own text) and colour theme per step. */
const EXTRA = [
  { icon: ClipboardList, items: ["Teams", "Locations", "Bus routes", "Cafeteria"], theme: "t1" },
  { icon: Settings2, items: ["Employee details", "HR & IT policies", "Bus routes", "Menus"], theme: "t2" },
  { icon: Rocket, items: ["Ask questions", "Check in", "Track the bus", "Order meals"], theme: "t3" },
  { icon: TrendingUp, items: ["Attendance reports", "Transport reports", "Ordering reports", "Ongoing support"], theme: "t4" },
];

export default function Steps() {
  const stack = useRef(null);
  const { scrollYProgress } = useScroll({ target: stack, offset: ["start start", "end end"] });

  return (
    <section className="st" id="steps">
      <div className="sec-head">
        <IconTile icon={Waypoints} />
        <Words text={["Your 4-Step Path to", "Enterprise Intelligence"]} />
        <Reveal as="p" className="st-lead" delay={0.15}>
          From the first conversation to a workplace that keeps getting smarter.
        </Reveal>
      </div>

      <ol className="st-stack" ref={stack}>
        {STEPS.map((s, i) => (
          <StepCard key={s.title} step={s} i={i} n={STEPS.length} progress={scrollYProgress} />
        ))}
      </ol>

      <Reveal className="center">
        <Btn href="/#book-a-demo">Get Started</Btn>
      </Reveal>
    </section>
  );
}

function StepCard({ step, i, n, progress }) {
  const x = EXTRA[i];
  // once later cards stack on top, this one shrinks a little
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.05]);
  return (
    <li className="st-slot" style={{ "--i": i }}>
      <motion.article className={`st-card ${x.theme}`} style={{ scale }}>
        <span className="st-big" aria-hidden="true">
          0{i + 1}
        </span>
        <div className="st-copy">
          <span className="st-pill">
            Step 0{i + 1} / 0{n}
          </span>
          <h3>{step.title}</h3>
          <p className="st-sub">{step.sub}</p>
          <p className="st-text">{step.text}</p>
        </div>
        <div className="st-side">
          <Ico icon={x.icon} size={84} tone={i < 2 ? "brand" : "glass"} />
          <ul>
            {x.items.map((it) => (
              <li key={it}>
                <CircleCheck size={18} /> {it}
              </li>
            ))}
          </ul>
        </div>
      </motion.article>
    </li>
  );
}
