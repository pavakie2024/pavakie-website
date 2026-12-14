import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import Shell from "./Shell.jsx";
import { PRODUCTS } from "./data.js";
import { Btn, Reveal, Words, ease } from "./ui.jsx";
import { scrollToHash } from "./scroll.js";

const pad = (n) => String(n).padStart(2, "0");

export default function Products() {
  useEffect(() => {
    const prev = document.title;
    document.title = "Products | Pavakie";
    return () => {
      document.title = prev;
    };
  }, []);

  return (
    <Shell>
      <ProductsHero />
      <Showcase />
      <section className="pd-end">
        <Words text="Have a product in mind?" />
        <Reveal as="p" className="lead" delay={0.2}>
          Our team designs, builds and ships products end to end. Tell us what you need.
        </Reveal>
        <Reveal delay={0.3}>
          <Btn href="/#book-a-demo">Talk to Pavakie</Btn>
        </Reveal>
      </section>
    </Shell>
  );
}

function ProductsHero() {
  const shots = [
    { img: "calcubill", cls: "s1" },
    { img: "autocloser", cls: "s3" },
    { img: "craveo", cls: "s2" },
  ];
  return (
    <section className="pd-hero">
      <div className="pd-copy">
        <motion.span className="pd-pill" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.1 }}>
          <i /> Pavakie Products
        </motion.span>
        <h1>
          {["11 products.", "One team."].map((line, li) => (
            <span className={`pd-line l${li}`} key={line}>
              {line.split("").map((c, i) => (
                <span className="hr-mask" key={i}>
                  <motion.span initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 0.9, ease, delay: 0.2 + li * 0.25 + i * 0.03 }}>
                    {c === " " ? " " : c}
                  </motion.span>
                </span>
              ))}
            </span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.7 }}>
          Beyond Pavakie EIS, Pavakie builds products for ordering, business operations, hiring, learning and inclusion.
        </motion.p>
        <motion.div className="pd-ctas" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.85 }}>
          <Btn onClick={() => scrollToHash("#all-products")}>Explore Products</Btn>
          <Btn href="/" variant="outline">
            Back to Pavakie EIS
          </Btn>
        </motion.div>
      </div>
      <div className="pd-stack" aria-hidden="true">
        {shots.map((s, i) => (
          <motion.img
            key={s.img}
            className={`pd-shot ${s.cls}`}
            src={`/images/products/${s.img}.webp`}
            alt=""
            initial={{ opacity: 0, y: 80, rotate: 0, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.1, ease, delay: 0.4 + i * 0.15 }}
          />
        ))}
      </div>
    </section>
  );
}

function Showcase() {
  const wrap = useRef(null);
  const track = useRef(null);
  const [dist, setDist] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -dist]);
  const bar = useTransform(smooth, [0, 1], [0, 1]);

  return (
    <section className="pd-show" id="all-products" ref={wrap} style={{ "--dist": `${dist}px` }}>
      <div className="pd-sticky">
        <motion.div className="pd-track" ref={track} style={{ x }}>
          <div className="pd-intro">
            <Reveal as="span" className="pd-kicker">
              11 Products
            </Reveal>
            <Words text={["Everything", "we've built"]} />
            <Reveal as="span" className="pd-keep" delay={0.3}>
              Keep scrolling <ArrowRight size={18} />
            </Reveal>
          </div>
          {PRODUCTS.map((p, i) => (
            <article className="pd-card" key={p.name}>
              <div className="pd-img">
                <img src={`/images/products/${p.img}.webp`} alt={`${p.name} product screens`} loading="lazy" />
                <b>
                  {pad(i + 1)} / {PRODUCTS.length}
                </b>
              </div>
              <div className="pd-body">
                <div className="pd-tags">
                  <span className="cat">{p.cat}</span>
                  <span>{p.sub}</span>
                  <small>{p.year}</small>
                </div>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
              </div>
            </article>
          ))}
          <article className="pd-card pd-idea">
            <span className="pd-kicker">Your idea · Next</span>
            <h3>Got an idea?</h3>
            <p>Tell us what you want to build. We'll design, build and ship it with you.</p>
            <Btn href="/#book-a-demo" variant="brand">
              Let's build it →
            </Btn>
          </article>
        </motion.div>
        <div className="pd-progress">
          <motion.i style={{ scaleX: bar }} />
        </div>
      </div>
    </section>
  );
}
