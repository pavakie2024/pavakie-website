import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  BotMessageSquare,
  BusFront,
  Check,
  CheckCircle2,
  ChevronDown,
  Mail,
  MessageSquareText,
  MonitorPlay,
  Phone,
  PhoneCall,
  Rocket,
  ScanFace,
  Send,
  Sparkles,
  User,
  UtensilsCrossed,
} from "lucide-react";
import { CONTACT, COUNTRY_CODES } from "./data.js";
import { Ico, SmartLink, Words, ease } from "./ui.jsx";
import { api } from "../lib/api.js";

const EMPTY = { firstName: "", lastName: "", email: "", countryCode: "+91", phone: "", message: "", consent: false, website: "" };

const MODULES = [
  { name: "AI Answer Agent", icon: BotMessageSquare },
  { name: "AI Attendance", icon: ScanFace },
  { name: "Bus Tracking", icon: BusFront },
  { name: "Food Pre-ordering", icon: UtensilsCrossed },
];

const NEXT = [
  { icon: Send, title: "Send your request", text: "Tell us a little about your teams." },
  { icon: PhoneCall, title: "We get in touch", text: "Our team reaches out to understand your needs." },
  { icon: MonitorPlay, title: "Personalized walk-through", text: "See the modules that matter to you." },
  { icon: Rocket, title: "Plan your rollout", text: "A rollout plan that fits your organisation." },
];

export default function Demo() {
  const [form, setForm] = useState(EMPTY);
  const [picked, setPicked] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));
  const toggle = (m) => setPicked((p) => (p.includes(m) ? p.filter((x) => x !== m) : [...p, m]));

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.consent) return setError("Please accept the Privacy Policy to continue.");
    setStatus("sending");
    // the API has no field for modules, so they travel at the top of the message
    const interest = picked.length ? `Interested in: ${picked.join(", ")}` : "";
    const message = [interest, form.message.trim()].filter(Boolean).join("\n\n");
    try {
      await api("/api/demo", { method: "POST", body: JSON.stringify({ ...form, message }), auth: false });
      setStatus("sent");
      setForm(EMPTY);
      setPicked([]);
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <section className="dm" id="book-a-demo">
      <motion.div
        className="dm-wrap"
        initial={{ opacity: 0, y: 90 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 1.1, ease }}
      >
        {/* left: pitch + what happens next */}
        <div className="dm-info">
          <span className="dm-glow" aria-hidden="true" />
          <span className="dm-chip">
            <Sparkles size={15} /> Free demo
          </span>
          <Words text={["Ready to Transform Your", "Enterprise Intelligence?"]} />
          <p className="dm-lead">Tell us about your teams and we'll set up a personalized walk-through of Pavakie EIS.</p>

          <ol className="dm-next">
            {NEXT.map((n, i) => (
              <motion.li
                key={n.title}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease, delay: 0.3 + i * 0.1 }}
              >
                <Ico icon={n.icon} size={44} tone="glass" />
                <span>
                  <b>{n.title}</b>
                  {n.text}
                </span>
              </motion.li>
            ))}
          </ol>

          <div className="dm-contact">
            <a href={`mailto:${CONTACT.email}`}>
              <Mail size={17} /> {CONTACT.email}
            </a>
            <a href={CONTACT.phoneHref}>
              <Phone size={17} /> {CONTACT.phone}
            </a>
          </div>
        </div>

        {/* right: the form */}
        <div className="dm-panel">
          <AnimatePresence mode="wait">
            {status === "sent" ? (
              <motion.div key="ok" className="dm-done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease }}>
                <motion.span
                  className="dm-done-ic"
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 12 }}
                >
                  <CheckCircle2 size={56} />
                </motion.span>
                <h3>Thank you!</h3>
                <p>We have your demo request and will get back to you shortly.</p>
                <button type="button" className="dm-again" onClick={() => setStatus("idle")}>
                  Send another request
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" className="dm-form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -20 }}>
                <div className="dm-form-head">
                  <h3>Book your free demo</h3>
                  <p>Fields marked * are required.</p>
                </div>

                <fieldset className="dm-mods">
                  <legend>I'm interested in</legend>
                  {MODULES.map((m) => {
                    const on = picked.includes(m.name);
                    const Icon = m.icon;
                    return (
                      <button key={m.name} type="button" className={`dm-mod${on ? " on" : ""}`} aria-pressed={on} onClick={() => toggle(m.name)}>
                        <Icon size={17} />
                        {m.name}
                        <span className="dm-tick">
                          <Check size={12} strokeWidth={3} />
                        </span>
                      </button>
                    );
                  })}
                </fieldset>

                <Field label="First name*" icon={User}>
                  <input required value={form.firstName} onChange={set("firstName")} autoComplete="given-name" placeholder="Priya" />
                </Field>
                <Field label="Last name*" icon={User}>
                  <input required value={form.lastName} onChange={set("lastName")} autoComplete="family-name" placeholder="Sharma" />
                </Field>
                <Field label="Work email*" icon={Mail}>
                  <input required type="email" value={form.email} onChange={set("email")} autoComplete="email" placeholder="you@company.com" />
                </Field>
                <Field label="Phone number">
                  <div className="dm-phone">
                    <span className="dm-cc">
                      <select value={form.countryCode} onChange={set("countryCode")} aria-label="Country code">
                        {COUNTRY_CODES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.label} {c.code}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={14} />
                    </span>
                    <input type="tel" value={form.phone} onChange={set("phone")} autoComplete="tel-national" placeholder="98765 43210" />
                  </div>
                </Field>
                <Field label="Message" icon={MessageSquareText} wide>
                  <textarea rows={3} value={form.message} onChange={set("message")} placeholder="Team size, locations, anything we should know" />
                </Field>

                {/* honeypot: hidden from humans */}
                <input className="hp" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} aria-hidden="true" />

                <label className="dm-consent">
                  <input type="checkbox" checked={form.consent} onChange={set("consent")} />
                  <span>
                    I agree to the <SmartLink href="/privacy-policy">Privacy Policy</SmartLink> and to Pavakie contacting me about this request.*
                  </span>
                </label>
                {error && (
                  <p className="dm-error" role="alert">
                    {error}
                  </p>
                )}
                <button type="submit" className="dm-submit" disabled={status === "sending"}>
                  <span>{status === "sending" ? "Sending…" : "Book my demo"}</span>
                  <i>
                    <ArrowRight size={18} />
                  </i>
                </button>
                <p className="dm-note">We use these details only to respond to your request. We don't use cookies or tracking.</p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}

function Field({ label, icon: Icon, children, wide }) {
  return (
    <label className={`dm-field${wide ? " wide" : ""}${Icon ? " has-ic" : ""}`}>
      <span>{label}</span>
      <span className="dm-input">
        {Icon && <Icon size={18} className="dm-ic" />}
        {children}
      </span>
    </label>
  );
}
