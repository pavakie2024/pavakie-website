import { motion } from "motion/react";
import {
  AppWindow,
  ArrowRight,
  BotMessageSquare,
  Boxes,
  BusFront,
  CircleCheck,
  CircleX,
  ClipboardPen,
  FileSearch,
  Gem,
  Hourglass,
  MonitorCheck,
  PhoneCall,
  ScanFace,
  Smartphone,
  Timer,
  UtensilsCrossed,
} from "lucide-react";
import { WHY } from "./data.js";
import { Btn, Ico, IconTile, Reveal, Words, ease } from "./ui.jsx";

const WHY_ICONS = [Boxes, Timer, MonitorCheck];

/** Old way → Pavakie way, one row per everyday task. */
const ROWS = [
  { before: [FileSearch, "Searching PDFs and emailing HR for answers"], after: [BotMessageSquare, "Ask the AI agent, answered in seconds"] },
  { before: [ClipboardPen, "Paper registers and manual attendance sheets"], after: [ScanFace, "Face check-in with a live dashboard"] },
  { before: [PhoneCall, "Calling drivers to find out where the bus is"], after: [BusFront, "Live bus location and ETAs on your phone"] },
  { before: [Hourglass, "Long cafeteria queues and wasted food"], after: [UtensilsCrossed, "Pre-order lunch, kitchen cooks to count"] },
  { before: [AppWindow, "A separate tool for every service"], after: [Smartphone, "One app for the whole workplace"] },
];

export default function Why() {
  return (
    <section className="wy" id="why">
      <div className="sec-head">
        <IconTile icon={Gem} />
        <Words text={["Why Pavakie EIS", "Changes Everything"]} />
        <Reveal as="p" className="wy-lead" delay={0.15}>
          Everyday workplace tasks, before and after one intelligent app.
        </Reveal>
      </div>

      <div className="wy-compare">
        <span className="wy-col-bg before" aria-hidden="true" />
        <motion.span
          className="wy-col-bg after"
          aria-hidden="true"
          initial={{ opacity: 0, scaleY: 0.9 }}
          whileInView={{ opacity: 1, scaleY: 1 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1, ease }}
        />

        <div className="wy-row wy-labels">
          <span className="wy-label before">
            <CircleX size={20} /> Without Pavakie
          </span>
          <span />
          <span className="wy-label after">
            <CircleCheck size={20} /> With Pavakie EIS
          </span>
        </div>

        {ROWS.map((r, i) => {
          const [BIcon, bText] = r.before;
          const [AIcon, aText] = r.after;
          return (
            <motion.div
              key={bText}
              className="wy-row"
              initial="hide"
              whileInView="show"
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{ staggerChildren: 0.25, delayChildren: i * 0.08 }}
            >
              <motion.div className="wy-cell before" variants={{ hide: { opacity: 0, x: -30 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease } } }}>
                <span className="wy-cell-ic">
                  <BIcon size={20} strokeWidth={1.8} />
                </span>
                <span>
                  {/* inline background = a strike line that follows every wrapped line */}
                  <motion.span
                    className="wy-strike"
                    variants={{ hide: { backgroundSize: "0% 2px" }, show: { backgroundSize: "100% 2px", transition: { duration: 0.7, ease, delay: 0.5 } } }}
                  >
                    {bText}
                  </motion.span>
                </span>
              </motion.div>

              <motion.span
                className="wy-arrow"
                variants={{ hide: { opacity: 0, scale: 0.4 }, show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 260, damping: 16 } } }}
              >
                <ArrowRight size={18} />
              </motion.span>

              <motion.div
                className="wy-cell after"
                variants={{ hide: { opacity: 0, x: 30, scale: 0.96 }, show: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.6, ease } } }}
              >
                <Ico icon={AIcon} size={42} tone="glass" />
                <span>{aText}</span>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      <div className="wy-grid">
        {WHY.map((w, i) => (
          <motion.article
            key={w.title}
            className="wy-card"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.9, ease, delay: i * 0.12 }}
          >
            <span className="wy-num" aria-hidden="true">
              0{i + 1}
            </span>
            <Ico icon={WHY_ICONS[i]} size={58} className="wy-ico" />
            <h3>{w.title}</h3>
            <p>{w.text}</p>
          </motion.article>
        ))}
      </div>

      <Reveal className="center">
        <Btn href="/#book-a-demo">Get Started</Btn>
      </Reveal>
    </section>
  );
}
