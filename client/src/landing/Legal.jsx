import { Fragment, useEffect } from "react";
import { motion } from "motion/react";
import Shell from "./Shell.jsx";
import { LEGAL_PAGES } from "./legal.js";
import { SmartLink, Words, ease } from "./ui.jsx";

export default function Legal({ slug }) {
  const page = LEGAL_PAGES[slug];

  useEffect(() => {
    const prev = document.title;
    document.title = `${page.title} | Pavakie`;
    return () => {
      document.title = prev;
    };
  }, [page.title]);

  return (
    <Shell>
      <article className="lg">
        <Words as="h1" text={page.title} />
        <motion.p className="lg-date" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}>
          Last updated: {page.updated}
        </motion.p>
        {page.blocks.map((b, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-5% 0px" }}
            transition={{ duration: 0.7, ease, delay: i < 4 ? 0.4 + i * 0.08 : 0 }}
          >
            <Block b={b} />
          </motion.div>
        ))}
      </article>
    </Shell>
  );
}

function Block({ b }) {
  if (b.h) return <h2>{b.h}</h2>;
  if (b.ul)
    return (
      <ul>
        {b.ul.map((li) => (
          <li key={li}>{li}</li>
        ))}
      </ul>
    );
  if (b.see)
    return (
      <p>
        {b.see.map((part, i) => (
          <Fragment key={i}>
            {i > 0 && part !== "." ? " " : ""}
            {Array.isArray(part) ? <SmartLink href={part[1]}>{part[0]}</SmartLink> : part}
          </Fragment>
        ))}
      </p>
    );
  return <p>{b.p}</p>;
}
