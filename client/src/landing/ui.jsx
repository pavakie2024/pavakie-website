import { Fragment, useEffect, useId, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { animate, motion, useInView } from "motion/react";
import { scrollToHash } from "./scroll.js";

export const ease = [0.22, 1, 0.36, 1];

/** Fade + rise when scrolled into view. */
export function Reveal({ children, delay = 0, y = 40, className, as = "div", ...rest }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </M>
  );
}

/** Heading whose words rise one after another. */
export function Words({ text, className, as = "h2", delay = 0 }) {
  const M = motion[as];
  const lines = Array.isArray(text) ? text : [text];
  let n = 0;
  return (
    <M
      className={className}
      initial="hide"
      whileInView="show"
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
    >
      {lines.map((line, li) => (
        <span className="w-line" key={li}>
          {line.split(" ").map((w, wi, all) => (
            <Fragment key={n++}>
              <span className="w-mask">
                <motion.span
                  className="w-word"
                  variants={{ hide: { y: "105%" }, show: { y: "0%", transition: { duration: 0.9, ease } } }}
                >
                  {w}
                </motion.span>
              </span>
              {wi < all.length - 1 ? " " : ""}
            </Fragment>
          ))}
        </span>
      ))}
    </M>
  );
}

/** Rounded icon square that sits above each section heading. */
export function IconTile({ icon: Icon, children, dark }) {
  return (
    <motion.span
      className={`tile${dark ? " dark" : ""}`}
      initial={{ opacity: 0, scale: 0.4, rotate: -30 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 260, damping: 16 }}
    >
      <i className="tile-shine" />
      {Icon ? <Icon size={32} strokeWidth={1.6} /> : children}
    </motion.span>
  );
}

/** Link that understands "/#section" (smooth scroll on home, navigate elsewhere). */
export function SmartLink({ href, children, onClick, ...rest }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const go = (e) => {
    onClick?.();
    if (href.startsWith("/#")) {
      e.preventDefault();
      const hash = href.slice(1);
      if (pathname === "/") scrollToHash(hash);
      else navigate("/" + hash);
    } else if (href === pathname) {
      e.preventDefault();
      scrollToHash("#top");
    }
  };
  if (/^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a href={href} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} onClick={go} {...rest}>
      {children}
    </Link>
  );
}

/** Square button, black by default (like pavakie.com). */
export function Btn({ href, children, variant = "dark", className = "", ...rest }) {
  const cls = `btn btn-${variant} ${className}`;
  const inner = (
    <>
      <span className="btn-fill" />
      <span className="btn-text">{children}</span>
    </>
  );
  if (href)
    return (
      <SmartLink href={href} className={cls} {...rest}>
        {inner}
      </SmartLink>
    );
  return (
    <button className={cls} {...rest}>
      {inner}
    </button>
  );
}

/** Counts up to `to` once visible. */
export function CountUp({ to, from = 0, duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [v, setV] = useState(from);
  useEffect(() => {
    if (!inView) return;
    const c = animate(from, to, { duration, ease, onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, from, to, duration]);
  return <span ref={ref}>{v}</span>;
}

/** Pavakie planet mascot. The glowing visor uses the brand colour. */
export function Mascot({ className = "", float = true }) {
  const id = useId().replace(/:/g, "");
  return (
    <motion.svg
      viewBox="0 0 200 160"
      className={`mascot ${className}`}
      aria-hidden="true"
      animate={float ? { y: [0, -8, 0] } : undefined}
      transition={float ? { duration: 4, repeat: Infinity, ease: "easeInOut" } : undefined}
    >
      <defs>
        <radialGradient id={`s${id}`} cx="38%" cy="30%" r="75%">
          <stop offset="0" stopColor="#8a8a8a" />
          <stop offset=".35" stopColor="#2a2a2a" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <linearGradient id={`r${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".5" stopColor="#fff" />
          <stop offset="1" stopColor="#d9d9d9" />
        </linearGradient>
        <filter id={`g${id}`} x="-50%" y="-150%" width="200%" height="400%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
      </defs>
      <g transform="rotate(-9 100 82)">
        <path d="M10 84 A90 22 0 0 1 190 84" fill="none" stroke={`url(#r${id})`} strokeWidth="9" opacity=".7" />
      </g>
      <circle cx="100" cy="80" r="54" fill={`url(#s${id})`} />
      <ellipse cx="82" cy="56" rx="20" ry="11" fill="#fff" opacity=".14" />
      <rect className="mascot-glow" x="66" y="72" width="68" height="16" rx="8" filter={`url(#g${id})`} />
      <rect className="mascot-visor" x="70" y="75" width="60" height="10" rx="5" />
      <g transform="rotate(-9 100 82)">
        <path d="M10 84 A90 22 0 0 0 190 84" fill="none" stroke={`url(#r${id})`} strokeWidth="10" />
      </g>
    </motion.svg>
  );
}

/**
 * The purple "P" mark, cut from PAVAKIE.webp (500×500).
 * In that file the P occupies x 11–98, y 203–309.
 */
export function PLogo({ size = 80, className = "" }) {
  const k = size / 107;
  return (
    <span className={`plogo ${className}`} style={{ width: 88 * k, height: size }} role="img" aria-label="Pavakie">
      <img
        src="/PAVAKIE.webp"
        alt=""
        style={{ width: 500 * k, height: 500 * k, marginLeft: -11 * k, marginTop: -203 * k }}
      />
    </span>
  );
}

/**
 * Rich Lucide icon: a glossy gradient tile.
 * tone: "brand" (purple gradient), "soft" (light tile, purple icon), "glass" (for dark backgrounds).
 */
export function Ico({ icon: Icon, size = 56, tone = "brand", className = "" }) {
  return (
    <span className={`ico ico-${tone} ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <Icon size={Math.round(size * 0.46)} strokeWidth={1.7} />
    </span>
  );
}

/**
 * Full PAVAKIE wordmark logo, cropped from PAVAKIE.webp (500×500).
 * The logo occupies x 11–465, y 203–317 of that file.
 */
export function Logo({ height = 48, className = "" }) {
  const k = height / 115;
  return (
    <span className={`plogo ${className}`} style={{ width: 455 * k, height }} role="img" aria-label="Pavakie">
      <img src="/PAVAKIE.webp" alt="" style={{ width: 500 * k, height: 500 * k, marginLeft: -11 * k, marginTop: -203 * k }} />
    </span>
  );
}
