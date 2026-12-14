import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BotMessageSquare, BusFront, CheckCircle2, Layers, ScanFace, UtensilsCrossed } from "lucide-react";
import { FEATURES } from "./data.js";
import { Btn, Ico, IconTile, Reveal, Words, ease } from "./ui.jsx";

/** Extra detail per feature, in the same order as FEATURES. */
const DETAIL = [
  {
    icon: BotMessageSquare,
    img: "/images/orbit/orbit-3-ai-chat--lavender.webp",
    points: ["Ask in plain language", "Instant replies, any time of day", "Covers HR, IT and policy questions"],
    stat: ["2s", "average reply"],
  },
  {
    icon: ScanFace,
    img: "/images/orbit/orbit-2-face-checkin--lavender.webp",
    points: ["Face check-in in seconds", "Live presence dashboard", "Late-arrival reports for HR"],
    stat: ["352", "checked in today"],
  },
  {
    icon: BusFront,
    img: "/images/orbit/orbit-1-bus-tracking--lavender.webp",
    points: ["Live bus location on a map", "ETAs for every stop", "Delay alerts sent to riders"],
    stat: ["6 min", "to your stop"],
  },
  {
    icon: UtensilsCrossed,
    img: "/images/orbit/orbit-4-food-preorder--lavender.webp",
    points: ["Pre-order before the cutoff", "Skip the cafeteria queue", "Kitchen cooks to exact counts"],
    stat: ["302", "meals pre-ordered"],
  },
];

export default function Powers() {
  const [active, setActive] = useState(0);
  const steps = useRef([]);

  // The step crossing the middle of the screen becomes active.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.i))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    steps.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const d = DETAIL[active];
  const ActiveIcon = d.icon;

  return (
      <section className="pw" id="how-it-works">
        <div className="sec-head">
          <IconTile icon={Layers} />
          <Words text={["How Pavakie EIS Powers", "Smarter Decisions"]} />
          <Reveal as="p" className="lead" delay={0.2}>
            Pavakie EIS brings your whole workplace into one intelligent app: an AI agent that answers employee questions in seconds, AI-powered
            attendance, live bus tracking and cafeteria pre-ordering — all secured for the enterprise.
          </Reveal>
        </div>

        <div className="pw-story">
          <ol className="pw-steps">
            {FEATURES.map((f, i) => {
              const x = DETAIL[i];
              return (
                <li key={f.title} ref={(el) => (steps.current[i] = el)} data-i={i} className={`pw-step${i === active ? " on" : ""}`}>
                  <div className="pw-step-top">
                    <Ico icon={x.icon} size={60} tone={i === active ? "brand" : "glass"} />
                    <span className="pw-count">
                      <b>0{i + 1}</b> / 0{FEATURES.length}
                    </span>
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                  <ul>
                    {x.points.map((pt) => (
                      <li key={pt}>
                        <CheckCircle2 size={18} strokeWidth={2} /> {pt}
                      </li>
                    ))}
                  </ul>
                  {/* phones: the screen sits under its own step */}
                  <img className="pw-step-img" src={x.img} alt={`${f.title} screen`} loading="lazy" />
                </li>
              );
            })}
          </ol>

          <div className="pw-stage" aria-hidden="true">
            <div className="pw-frame">
              <span className="pw-halo" />
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.img
                  key={d.img}
                  src={d.img}
                  alt=""
                  className="pw-shot"
                  initial={{ opacity: 0, scale: 1.08, filter: "blur(12px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.94, filter: "blur(8px)" }}
                  transition={{ duration: 0.7, ease }}
                />
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  className="pw-stat"
                  initial={{ opacity: 0, y: 24, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ type: "spring", stiffness: 220, damping: 20, delay: 0.2 }}
                >
                  <Ico icon={ActiveIcon} size={42} />
                  <span>
                    <b>{d.stat[0]}</b>
                    {d.stat[1]}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="pw-rail">
              {FEATURES.map((f, i) => (
                <span key={f.title} className={i === active ? "on" : i < active ? "done" : ""}>
                  <i />
                  {f.title}
                </span>
              ))}
            </div>
          </div>
        </div>

        <Reveal className="center">
          <Btn href="/#book-a-demo" variant="brand">
            Get Started
          </Btn>
        </Reveal>
      </section>
  );
}
