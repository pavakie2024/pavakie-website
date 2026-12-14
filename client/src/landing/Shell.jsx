import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "./site.css";
import { getLenis, scrollToHash, setLenis } from "./scroll.js";
import { CONTACT, LEGAL, NAV } from "./data.js";
import { SmartLink, ease, Logo } from "./ui.jsx";

/** Wraps every page: smooth scroll, header, footer, notices. */
export default function Shell({ children, home = false }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    setLenis(lenis);
    let id = requestAnimationFrame(function raf(t) {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    });
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // New page: start at the top, or at the requested section.
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => scrollToHash(hash), 120);
      return () => clearTimeout(t);
    }
    getLenis()?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header home={home} />
      <main id="main" className="sheet">
        {children}
      </main>
      <Footer />
      <CookieNotice />
      <ToTop />
    </MotionConfig>
  );
}

function Header({ home }) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(null);
  const [active, setActive] = useState(null);
  const { scrollY } = useScroll();
  const { pathname } = useLocation();
  const links = home ? NAV : [{ label: "Home", href: "/" }, ...NAV];

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > 240 && y > prev && !open);
    setScrolled(y > 20);
  });

  // Home page: mark the section currently on screen.
  useEffect(() => {
    if (!home) return;
    const ids = NAV.filter((l) => l.href.startsWith("/#")).map((l) => l.href.slice(2));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`/#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [home]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const current = home ? active : pathname;

  return (
    <header className="hd" id="top">
      <motion.div
        className={`hd-bar${scrolled ? " scrolled" : ""}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.7, ease }}
      >
        <SmartLink href="/" className="hd-logo" aria-label="Pavakie home">
          <img src="/PAVAKIE.webp" alt="Pavakie" />
        </SmartLink>

        <nav className="hd-nav" aria-label="Main" onMouseLeave={() => setHover(null)}>
          {links.map((l) => (
            <SmartLink
              key={l.label}
              href={l.href}
              className={`${current === l.href ? "on" : ""}${(hover ?? current) === l.href ? " lit" : ""}`}
              aria-current={current === l.href ? "page" : undefined}
              onMouseEnter={() => setHover(l.href)}
            >
              {(hover ?? current) === l.href && <motion.span className="hd-glow" layoutId="hd-glow" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="hd-txt">{l.label}</span>
            </SmartLink>
          ))}
        </nav>

        <SmartLink href="/#book-a-demo" className="hd-cta">
          <span>Book a Demo</span>
          <i>
            <ArrowUpRight size={16} />
          </i>
        </SmartLink>

        <button className="hd-burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="hd-menu"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.7, ease }}
          >
            {[...links, { label: "Book a Demo", href: "/#book-a-demo" }].map((l, i) => (
              <motion.div key={l.label} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease }}>
                <SmartLink href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </SmartLink>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

const SOCIAL_ICONS = {
  Instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M4 9h3.5v11H4zM5.75 3.5a2 2 0 110 4 2 2 0 010-4zM10 9h3.3v1.6c.5-.9 1.7-1.9 3.5-1.9 3.6 0 4.2 2.3 4.2 5.4V20h-3.5v-5.2c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V20H10z" />
    </svg>
  ),
  X: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z" />
    </svg>
  ),
};

function Footer() {
  return (
    <footer className="ft">
      <div className="ft-panel">
        <div className="ft-top">
          <div className="ft-about">
            <SmartLink href="/" className="ft-logo" aria-label="Pavakie home">
              <Logo height={64} />
            </SmartLink>
            <p>One intelligent app for workplace answers, attendance, bus tracking and meal pre-ordering.</p>
            <div className="ft-socials">
              {CONTACT.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                  {SOCIAL_ICONS[s.label]}
                </a>
              ))}
            </div>
          </div>

          <nav className="ft-col" aria-label="Footer">
            <h4>Explore</h4>
            {NAV.map((l) => (
              <SmartLink key={l.label} href={l.href}>
                <ArrowUpRight size={15} /> {l.label}
              </SmartLink>
            ))}
          </nav>

          <nav className="ft-col" aria-label="Legal">
            <h4>Legal</h4>
            {LEGAL.map((l) => (
              <SmartLink key={l.label} href={l.href}>
                <ArrowUpRight size={15} /> {l.label}
              </SmartLink>
            ))}
          </nav>

          <div className="ft-col ft-contact">
            <h4>Contact</h4>
            <a className="ft-line" href={`mailto:${CONTACT.email}`}>
              <span className="ft-ic"><Mail size={17} strokeWidth={1.8} /></span>
              {CONTACT.email}
            </a>
            <a className="ft-line" href={CONTACT.phoneHref}>
              <span className="ft-ic"><Phone size={17} strokeWidth={1.8} /></span>
              {CONTACT.phone}
            </a>
            <p className="ft-line">
              <span className="ft-ic"><MapPin size={17} strokeWidth={1.8} /></span>
              {CONTACT.address}
            </p>
          </div>
        </div>

        <motion.div
          className="ft-word"
          aria-hidden="true"
          initial="hide"
          whileInView="show"
          viewport={{ once: true, margin: "-5% 0px" }}
          transition={{ staggerChildren: 0.06, delayChildren: 0.1 }}
        >
          {"PAVAKIE".split("").map((c, i) => (
            <motion.span key={i} variants={{ hide: { y: "110%" }, show: { y: "0%", transition: { duration: 0.9, ease } } }}>
              {c}
            </motion.span>
          ))}
        </motion.div>

        <div className="ft-bottom">
          <p>© {new Date().getFullYear()} Pavakie. All rights reserved.</p>
          <p className="ft-made">Built for makers · Coimbatore, India</p>
        </div>
      </div>
    </footer>
  );
}

const NOTICE_KEY = "pavakie-cookie-notice";

function CookieNotice() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let seen = false;
    try {
      seen = localStorage.getItem(NOTICE_KEY) === "dismissed";
    } catch {
      /* storage blocked: just show it */
    }
    if (seen) return;
    const t = setTimeout(() => setShow(true), 1200);
    return () => clearTimeout(t);
  }, []);
  const close = () => {
    setShow(false);
    try {
      localStorage.setItem(NOTICE_KEY, "dismissed");
    } catch {
      /* ignore */
    }
  };
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="cookie"
          role="region"
          aria-label="Cookie notice"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.95 }}
          transition={{ duration: 0.6, ease }}
        >
          <p>
            We don't use cookies or tracking on this site. <SmartLink href="/cookie-policy">Cookie Policy</SmartLink>
          </p>
          <button onClick={close}>Got it</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ToTop() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 600));
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          className="totop"
          aria-label="Back to top"
          onClick={() => scrollToHash("#top")}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.4, ease }}
        >
          <ArrowUp size={22} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
