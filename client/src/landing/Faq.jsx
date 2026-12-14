import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BotMessageSquare, Mail, MessageCircleQuestion, Plus, Search, SearchX } from "lucide-react";
import { CONTACT, FAQ_FACES, FAQ_TOPICS, FAQS } from "./data.js";
import { Btn, Ico, Reveal, Words, ease } from "./ui.jsx";

export default function Faq() {
  const [topic, setTopic] = useState("All");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(FAQS[0].q);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter((f) => (topic === "All" || f.topic === topic) && (!q || `${f.q} ${f.a}`.toLowerCase().includes(q)));
  }, [topic, query]);

  return (
    <section className="fq" id="faq">
      <div className="fq-grid">
        <aside className="fq-side">
          <div className="fq-faces">
            {FAQ_FACES.map((src, i) => (
              <motion.img
                key={src}
                src={src}
                alt=""
                initial={{ opacity: 0, x: -24, scale: 0.5 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 200, damping: 15, delay: i * 0.1 }}
              />
            ))}
            <span className="fq-faces-txt">Asked by teams like yours</span>
          </div>
          <Words text={["Frequently Asked", "Questions"]} />
          <Reveal as="p" className="fq-lead" delay={0.15}>
            Quick answers about the app, the modules and how to get started.
          </Reveal>

          <Reveal className="fq-help" delay={0.25}>
            <Ico icon={MessageCircleQuestion} size={50} />
            <b>Still have questions?</b>
            <p>Our team is happy to help you plan the right setup.</p>
            <a className="fq-mail" href={`mailto:${CONTACT.email}`}>
              <Mail size={17} /> {CONTACT.email}
            </a>
            <Btn href="/#book-a-demo" variant="brand">
              Book a Demo
            </Btn>
          </Reveal>
        </aside>

        <div className="fq-main">
          <Reveal className="fq-tools">
            <label className="fq-search">
              <Search size={18} />
              <input type="search" placeholder="Search questions…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search questions" />
            </label>
            <div className="fq-topics" role="tablist" aria-label="Filter by topic">
              {FAQ_TOPICS.map((t) => (
                <button key={t} type="button" role="tab" aria-selected={topic === t} className={`fq-topic${topic === t ? " on" : ""}`} onClick={() => setTopic(t)}>
                  {topic === t && <motion.span className="fq-topic-bg" layoutId="fq-topic-bg" transition={{ type: "spring", stiffness: 320, damping: 30 }} />}
                  <span>{t}</span>
                </button>
              ))}
            </div>
          </Reveal>

          <motion.ul className="fq-list" layout>
            <AnimatePresence initial={false} mode="popLayout">
              {list.map((f, i) => {
                const on = open === f.q;
                const id = `fq-${FAQS.indexOf(f)}`;
                return (
                  <motion.li
                    key={f.q}
                    layout
                    className={`fq-item${on ? " on" : ""}`}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease, delay: Math.min(i, 6) * 0.06 }}
                  >
                    <button type="button" className="fq-q" aria-expanded={on} aria-controls={id} onClick={() => setOpen(on ? null : f.q)}>
                      <span className="fq-n">{String(FAQS.indexOf(f) + 1).padStart(2, "0")}</span>
                      <span className="fq-q-txt">{f.q}</span>
                      <span className="fq-plus">
                        <Plus size={20} />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.div
                          id={id}
                          className="fq-a"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.45, ease }}
                        >
                          <div className="fq-a-in">
                            <span className="fq-by">
                              <BotMessageSquare size={15} /> Answered by Pavakie AI
                            </span>
                            <p>{f.a}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </motion.ul>

          {list.length === 0 && (
            <div className="fq-empty">
              <SearchX size={22} />
              No questions match “{query}”. Try another word or ask us directly.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
