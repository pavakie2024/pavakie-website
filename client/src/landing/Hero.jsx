import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { BotMessageSquare, BusFront, CheckCheck, ScanFace, UtensilsCrossed } from "lucide-react";
import { Btn, CountUp, Ico, PLogo, ease } from "./ui.jsx";

const WORDS = ["AI answers", "attendance", "bus tracking", "meal pre-orders"];
const CHATS = [
  { q: "How many leave days do I have left?", a: "You have 8 days of annual leave left." },
  { q: "When does my bus arrive?", a: "Route 4 reaches Gate 2 in 6 min." },
  { q: "What's for lunch today?", a: "Veg Thali is ready. Pre-order by 11:30." },
];

/**
 * Gives every letter of "MAKERS" the same gradient, shifted by the letter's
 * position, so the word reads as one smooth gradient while each letter animates alone.
 */
function useMakersGradient() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const word = ref.current;
    if (!word) return;
    const measure = () => {
      word.style.setProperty("--w", `${word.offsetWidth}px`);
      word.querySelectorAll(".hr-mask").forEach((m) => {
        m.firstElementChild.style.setProperty("--x", `${m.offsetLeft}px`);
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(word);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, []);
  return ref;
}

/** Parallax offset that follows the mouse by `depth` px. */
function useLayer(sx, sy, depth) {
  return { x: useTransform(sx, (v) => v * depth), y: useTransform(sy, (v) => v * depth) };
}

/** Changes every `ms`, looping through `n` items. */
function useTicker(n, ms) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % n), ms);
    return () => clearInterval(id);
  }, [n, ms]);
  return i;
}

export default function Hero() {
  const ref = useRef(null);
  const makers = useMakersGradient();

  // scroll: title drifts up and fades, stage lifts
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const titleO = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  // mouse: parallax layers + spotlight
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18 });
  const sy = useSpring(my, { stiffness: 80, damping: 18 });
  const px = useMotionValue(50);
  const py = useMotionValue(30);
  const spot = useMotionTemplate`radial-gradient(520px circle at ${px}% ${py}%, rgba(139, 92, 246, 0.16), transparent 70%)`;
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    mx.set(x * 2 - 1);
    my.set(y * 2 - 1);
    px.set(x * 100);
    py.set(y * 100);
  };
  const far = useLayer(sx, sy, -14);
  const mid = useLayer(sx, sy, 22);
  const near = useLayer(sx, sy, 36);
  const phoneTilt = { rotateY: useTransform(sx, (v) => v * 8), rotateX: useTransform(sy, (v) => v * -6) };

  const word = useTicker(WORDS.length, 2400);

  return (
    <section className="hr" ref={ref} onPointerMove={onMove}>
      <div className="hr-bg" aria-hidden="true">
        <span className="hr-grid" />
        <motion.span className="hr-blob b1" style={far} />
        <motion.span className="hr-blob b2" style={mid} />
        <motion.span className="hr-spot" style={{ background: spot }} />
      </div>

      <motion.div className="hr-copy" style={{ y: titleY, opacity: titleO }}>
        <motion.span className="hr-pill" initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.8, ease }}>
          <i /> Meet Pavakie EIS · Enterprise Intelligence System
        </motion.span>

        <h1 className="hr-title" aria-label="Built for makers">
          <span className="hr-squash" aria-hidden="true">
            {"BUILT FOR ".split("").map((c, i) => (
              <span className="hr-mask" key={i}>
                <motion.span initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 1, ease, delay: 0.15 + i * 0.035 }}>
                  {c === " " ? " " : c}
                </motion.span>
              </span>
            ))}
            <span className="hr-makers" ref={makers}>
              {"MAKERS".split("").map((c, i) => (
                <span className="hr-mask" key={i}>
                  <motion.span initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 1, ease, delay: 0.5 + i * 0.05 }}>
                    {c}
                  </motion.span>
                </span>
              ))}
            </span>
          </span>
        </h1>

        <motion.p className="hr-rotate" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.9 }}>
          One intelligent app for
          <span className="hr-word">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.b
                key={word}
                initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
                animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
                transition={{ duration: 0.6, ease }}
              >
                {WORDS[word]}
              </motion.b>
            </AnimatePresence>
          </span>
        </motion.p>

        <motion.div className="hr-ctas" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 1.05 }}>
          <Btn href="/#book-a-demo">Start Your Pilot</Btn>
          <Btn href="/#how-it-works" variant="outline">
            See how it works
          </Btn>
        </motion.div>
      </motion.div>

      <motion.div className="hr-stage" style={{ y: stageY }}>
        <Links />
        <motion.div className="hr-ring" style={far} aria-hidden="true" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease, delay: 0.6 }}>
          <span className="r1" />
          <span className="r2" />
        </motion.div>

        <motion.div className="hr-phone-wrap" initial={{ opacity: 0, y: 120 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease, delay: 0.7 }}>
          <motion.div className="hr-phone" style={phoneTilt}>
            <PhoneScreen />
          </motion.div>
        </motion.div>

        <ModuleCard className="m1" motionStyle={near} delay={1.1} icon={BotMessageSquare} title="AI Answer Agent">
          <p className="hr-mc-line">
            <CheckCheck size={14} /> Answered in <b>2s</b>
          </p>
          <div className="hr-mc-dots">
            <i />
            <i />
            <i />
          </div>
        </ModuleCard>

        <ModuleCard className="m2" motionStyle={mid} delay={1.25} icon={ScanFace} title="AI Attendance">
          <p className="hr-mc-big">
            <CountUp to={352} />
            <small>/450 on duty</small>
          </p>
          <div className="hr-mc-bar">
            <motion.i initial={{ width: 0 }} animate={{ width: "78%" }} transition={{ duration: 1.8, ease, delay: 1.6 }} />
          </div>
        </ModuleCard>

        <ModuleCard className="m3" motionStyle={mid} delay={1.4} icon={BusFront} title="Bus Tracking">
          <p className="hr-mc-line">Route 4 · arriving in <b>6 min</b></p>
          <div className="hr-mc-route">
            <span />
            <i />
            <span />
          </div>
        </ModuleCard>

        <ModuleCard className="m4" motionStyle={near} delay={1.55} icon={UtensilsCrossed} title="Food Pre-ordering">
          <p className="hr-mc-big">
            <CountUp to={302} />
            <small>meals ordered</small>
          </p>
          <div className="hr-mc-faces">
            {["p09", "p05", "p12", "p03"].map((a) => (
              <img key={a} src={`/images/people/${a}.webp`} alt="" />
            ))}
            <span>+46</span>
          </div>
        </ModuleCard>
      </motion.div>
    </section>
  );
}

function ModuleCard({ className, motionStyle, delay, icon: Icon, title, children }) {
  return (
    <motion.div className={`hr-mc ${className}`} style={motionStyle} aria-hidden="true">
      <motion.div
        className="hr-mc-in"
        initial={{ opacity: 0, scale: 0.6, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 14, delay }}
        whileHover={{ scale: 1.05, rotate: -1 }}
      >
        <div className="hr-mc-head">
          <Ico icon={Icon} size={36} className="hr-mc-ic" />
          <b>{title}</b>
          <i className="hr-live" />
        </div>
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Dashed lines from each card to the phone, with a pulse travelling along. */
function Links() {
  const paths = ["M262 130 C 350 130, 350 220, 418 230", "M262 390 C 350 390, 350 320, 418 310", "M838 130 C 750 130, 750 220, 682 230", "M838 390 C 750 390, 750 320, 682 310"];
  return (
    <svg className="hr-links" viewBox="0 0 1100 520" preserveAspectRatio="none" aria-hidden="true">
      {paths.map((d, i) => (
        <g key={i}>
          <motion.path d={d} className="hr-link" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, ease, delay: 1.3 + i * 0.12 }} />
          <path d={d} className="hr-link-pulse" style={{ animationDelay: `${i * 0.7}s` }} pathLength="100" />
        </g>
      ))}
    </svg>
  );
}

/** Phone: mascot on top, and a chat that loops through questions. */
function PhoneScreen() {
  const i = useTicker(CHATS.length, 4200);
  const c = CHATS[i];
  return (
    <div className="hr-screen">
      <div className="hr-status">
        <b>9:41</b>
        <span className="hr-notch" />
        <span className="hr-sig">
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className="hr-agent">
        <span className="hr-plogo">
          <span className="hr-plogo-ring" />
          <PLogo size={58} />
        </span>
        <b>Pavakie AI</b>
        <small>
          <i /> Online
        </small>
      </div>
      <div className="hr-chat">
        <AnimatePresence mode="wait">
          <motion.div key={i} className="hr-thread" exit={{ opacity: 0, y: -16, transition: { duration: 0.35 } }}>
            <motion.p className="me" initial={{ opacity: 0, y: 14, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.45, ease, delay: 0.15 }}>
              {c.q}
            </motion.p>
            <motion.span
              className="hr-typing"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: [0, 1, 1, 0], height: [0, 30, 30, 0] }}
              transition={{ duration: 1.2, delay: 0.7, times: [0, 0.15, 0.85, 1] }}
            >
              <i />
              <i />
              <i />
            </motion.span>
            <motion.p className="bot" initial={{ opacity: 0, y: 14, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.45, ease, delay: 1.9 }}>
              {c.a}
            </motion.p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="hr-input">
        Ask anything…
        <span />
      </div>
    </div>
  );
}
