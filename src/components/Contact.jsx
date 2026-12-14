import React, { useState, useEffect, useRef, useMemo } from "react";
import { createPortal } from "react-dom";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  Mail,
  Send,
  User,
  Share2,
  MessageSquare,
  Linkedin,
  Github,
  Twitter,
  Instagram,
  Youtube,
  Music,
  X,
  ChevronLeft,
  ChevronRight,
  Loader2,
  CheckCircle2,
  ArrowUpRight,
  Images,
  MapPin,
  Briefcase,
} from "lucide-react";
import SectionTitle from "./SectionTitle.jsx";
import SubHeading from "./SubHeading.jsx";
import { AWARDS, CERTIFICATIONS } from "../data/achievements.js";

// --- EmailJS Configuration ---
const SERVICE_ID = "service_6twu2is";
const TEMPLATE_ID = "template_6uhb8qa";
const PUBLIC_KEY = "Tt1NlTVunXvYAg4Ab";

const EASE = [0.22, 1, 0.36, 1];
const VIEW = { once: true, margin: "-80px" };
const IMG = (f) => `${import.meta.env.BASE_URL}images/${f}`;

// --- Data -----------------------------------------------------------------
const SOCIAL_LINKS = [
  { name: "LinkedIn", handle: "@sahil-hirve", icon: Linkedin, link: "https://www.linkedin.com/in/sahil-hirve/", color: "#0a8fd6" },
  { name: "GitHub", handle: "@sahilhirve23", icon: Github, link: "https://github.com/sahilhirve23", color: "#e5e7eb" },
  { name: "X (Twitter)", handle: "@SahilHirve2", icon: Twitter, link: "https://x.com/SahilHirve2", color: "#1DA1F2" },
  { name: "Instagram", handle: "@hirveeeee", icon: Instagram, link: "https://www.instagram.com/hirveeeee/", color: "#E1306C" },
  { name: "YouTube", handle: "Sahil Hirve", icon: Youtube, link: "https://www.youtube.com/channel/UCHkcT4AULNfdc9hb6GTKisw", color: "#FF0000" },
  { name: "Spotify", handle: "Sahil's Mix", icon: Music, link: "https://open.spotify.com/user/316x7lpkywupqzeoovx46ecc6rem", color: "#1DB954" },
];

// Award images that are certificates rather than photos.
const CERT_LIKE = new Set(["best-paper-2.webp", "mos-excel.webp"]);

// Every image the site holds: portrait, award photos, then certificates.
const GALLERY = [
  { src: IMG("profile.webp"), caption: "Sahil Hirve", kind: "moments" },
  ...AWARDS.flatMap((a) =>
    a.images.map((f) => ({
      src: IMG(`achievements/${f}`),
      caption: `${a.title} · ${a.organization}`,
      kind: CERT_LIKE.has(f) ? "certificates" : "moments",
    }))
  ),
  ...CERTIFICATIONS.map((c) => ({
    src: IMG(`achievements/${c.image}`),
    caption: `${c.title} · ${c.issuer}`,
    kind: "certificates",
  })),
];

const FILTERS = [
  { key: "all", label: "All" },
  { key: "moments", label: "Moments" },
  { key: "certificates", label: "Certificates" },
];

const BIO = [
  "I'm a product-minded business analyst based in Pune, India. At Aurochs Solutions & Incentius I work between clients and engineering: turning conversations into functional specs and change requests, assessing impact, coordinating delivery, and validating the business logic and data behind incentive compensation (ICM) systems before they ship.",
  "My background is AI and computer vision research: four published papers and a Best Paper award at ICCUBEA 2025. That depth helps me ask the right questions of data and models, and it's why I've built 20+ reusable AI skills that speed up my team's day-to-day work.",
  "Where I'm headed: product ownership. Deciding what to build and why, then seeing it through to something people actually use.",
];

const FACTS = [
  { label: "Role", value: "Associate Business Analyst" },
  { label: "Based in", value: "Pune, India" },
  { label: "Focus", value: "Product, delivery, data & AI" },
  { label: "Research", value: "4 published papers" },
];

const INTERESTS = ["Singing", "Instruments", "Event management", "Swimming", "Yoga", "Spanish · 1,095-day streak"];

// --- About modal: gallery + story -----------------------------------------
const AboutModal = ({ onClose }) => {
  const [filter, setFilter] = useState("all");
  const items = useMemo(() => (filter === "all" ? GALLERY : GALLERY.filter((g) => g.kind === filter)), [filter]);
  const [idx, setIdx] = useState(0);
  const thumbsRef = useRef(null);
  const safeIdx = Math.min(idx, items.length - 1);
  const current = items[safeIdx];

  const go = (d) => setIdx((i) => (i + d + items.length) % items.length);

  useEffect(() => setIdx(0), [filter]);

  // Keep the active thumbnail in view (scroll only the strip, not the page).
  useEffect(() => {
    const strip = thumbsRef.current;
    const el = strip?.children[safeIdx];
    if (strip && el) {
      strip.scrollTo({ left: el.offsetLeft - strip.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
    }
  }, [safeIdx, filter]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.length]);

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-3 md:p-8"
      onClick={onClose}
      data-lenis-prevent
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        transition={{ duration: 0.35, ease: EASE }}
        className="relative flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a] shadow-[0_0_60px_rgba(249,115,22,0.12)] md:grid md:grid-cols-[11fr_9fr]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-20 rounded-full border border-white/10 bg-black/70 p-2 text-white transition-colors hover:border-orange-500 hover:bg-orange-500"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Gallery */}
        <div className="flex min-h-0 shrink-0 flex-col border-b border-white/10 bg-black md:h-full md:border-b-0 md:border-r">
          <div className="flex items-center justify-between gap-3 px-4 pb-2 pt-4 pr-14 md:pr-4">
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-gray-500">
              <Images className="h-4 w-4 text-orange-400" />
              Gallery
            </div>
            <div className="flex gap-1 rounded-full border border-white/10 p-0.5">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={`rounded-full px-3 py-1 text-[11px] transition-colors ${
                    filter === f.key ? "bg-orange-500 text-white" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Main viewer: contain, so portraits and certificates are never cropped */}
          <div className="relative h-56 min-h-0 sm:h-72 md:h-auto md:flex-1">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.src}
                src={current.src}
                alt={current.caption}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 h-full w-full object-contain p-3"
              />
            </AnimatePresence>
            <button
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/70 p-2 text-white transition-colors hover:bg-orange-500"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/70 p-2 text-white transition-colors hover:bg-orange-500"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 px-4 py-2">
            <span className="truncate text-xs text-gray-300">{current.caption}</span>
            <span className="shrink-0 font-mono text-[10px] text-gray-500">
              {safeIdx + 1}/{items.length}
            </span>
          </div>

          <div
            ref={thumbsRef}
            className="relative flex gap-2 overflow-x-auto px-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((g, i) => (
              <button
                key={g.src}
                onClick={() => setIdx(i)}
                aria-label={g.caption}
                className={`h-14 w-20 shrink-0 overflow-hidden rounded-md border-2 transition-all ${
                  i === safeIdx ? "border-orange-500 opacity-100" : "border-transparent opacity-50 hover:opacity-90"
                }`}
              >
                <img src={g.src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Story */}
        <div className="min-h-0 flex-1 overflow-y-auto p-6 md:p-8 [scrollbar-color:#f9731655_transparent] [scrollbar-width:thin]">
          <div className="mb-5 flex items-center gap-4 pr-10">
            <img src={IMG("profile.webp")} alt="Sahil Hirve" className="h-14 w-14 rounded-full border border-orange-500/40 object-cover" />
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-orange-400">More about me</div>
              <h3 className="text-2xl font-bold text-white">Sahil Hirve</h3>
              <p className="text-xs text-gray-400">Associate Business Analyst · Aurochs Solutions & Incentius</p>
            </div>
          </div>

          <div className="mb-6 grid grid-cols-2 gap-2">
            {FACTS.map((f) => (
              <div key={f.label} className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2">
                <div className="text-[10px] uppercase tracking-wider text-gray-500">{f.label}</div>
                <div className="text-sm font-semibold text-gray-200">{f.value}</div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            {BIO.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.15 + i * 0.08, ease: EASE }}
                className="text-sm leading-relaxed text-gray-300"
              >
                {para}
              </motion.p>
            ))}
          </div>

          <div className="mt-6 border-t border-white/10 pt-5">
            <div className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-gray-500">Off the clock</div>
            <div className="flex flex-wrap gap-2">
              {INTERESTS.map((x) => (
                <span key={x} className="rounded-full border border-orange-500/25 bg-orange-500/5 px-3 py-1 text-xs text-gray-300">
                  {x}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
};

// --- Section pieces ---------------------------------------------------------
const ProfileCard = ({ onOpen }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={VIEW}
    transition={{ duration: 0.6, ease: EASE }}
    className="group relative flex h-full flex-col items-center overflow-hidden rounded-xl border border-white/10 bg-black/70 p-6 text-center transition-colors duration-300 hover:border-orange-500/30 md:p-8"
  >
    <div className="relative mb-5">
      <div
        className="absolute -inset-6 -z-10 rounded-full opacity-70 transition-opacity group-hover:opacity-100"
        style={{ background: "radial-gradient(circle, rgba(249,115,22,0.35), transparent 70%)" }}
      />
      <div className="h-36 w-36 overflow-hidden rounded-full border-2 border-white/10 transition-colors group-hover:border-orange-500/60 md:h-44 md:w-44">
        <img
          src={IMG("profile.webp")}
          alt="Sahil Hirve"
          className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
        />
      </div>
    </div>

    <h3 className="text-2xl font-bold text-white">Sahil Hirve</h3>
    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-orange-400">Associate Business Analyst</p>

    <div className="mt-4 flex flex-wrap justify-center gap-2 text-[11px] text-gray-400">
      <span className="flex items-center gap-1 rounded-full border border-white/10 px-2.5 py-1">
        <Briefcase className="h-3 w-3 text-orange-400" /> Aurochs Solutions & Incentius
      </span>
      <span className="flex items-center gap-1 rounded-full border border-white/10 px-2.5 py-1">
        <MapPin className="h-3 w-3 text-orange-400" /> Pune, India
      </span>
    </div>

    <p className="mt-5 text-sm leading-relaxed text-gray-400">
      Product-minded analyst turning client needs into clear specs, shipped work and trustworthy data, with an AI and
      computer vision research background.
    </p>

    {/* Gallery teaser */}
    <button onClick={onOpen} className="mt-6 w-full text-left" aria-label="Open the gallery">
      <div className="grid grid-cols-4 gap-1.5">
        {GALLERY.slice(1, 5).map((g, i) => (
          <div key={g.src} className="relative aspect-square overflow-hidden rounded-md border border-white/10">
            <img src={g.src} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            {i === 3 && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/70 text-sm font-bold text-white">
                +{GALLERY.length - 4}
              </div>
            )}
          </div>
        ))}
      </div>
    </button>

    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onOpen}
      className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-orange-500/40 bg-orange-500/10 py-2.5 text-sm font-semibold text-orange-300 transition-colors hover:bg-orange-500 hover:text-white"
    >
      More about me <ArrowUpRight className="h-4 w-4" />
    </motion.button>
  </motion.div>
);

const SocialNode = ({ social, index }) => {
  const Icon = social.icon;
  return (
    <motion.a
      href={social.link}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEW}
      transition={{ duration: 0.45, delay: index * 0.05, ease: EASE }}
      className="group flex items-center justify-between rounded-xl border border-white/10 bg-black/70 p-3 transition-colors duration-300 hover:border-orange-500/40"
    >
      <div className="flex items-center gap-3">
        <span
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] transition-colors group-hover:border-orange-500/40"
          style={{ color: social.color }}
        >
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <div className="text-sm font-semibold text-gray-200 transition-colors group-hover:text-white">{social.name}</div>
          <div className="text-[11px] text-gray-500">{social.handle}</div>
        </div>
      </div>
      <ArrowUpRight className="h-4 w-4 text-gray-600 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-400" />
    </motion.a>
  );
};

const inputCls =
  "w-full rounded-lg border border-white/10 bg-white/[0.03] py-3 pl-10 pr-4 text-sm text-gray-200 placeholder:text-gray-600 transition-colors focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500/40";

// --- Main Component ---------------------------------------------------------
const Contact = ({ addToRefs }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const formRef = useRef();

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const backgroundX = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  const handleRef = (el) => {
    if (el) {
      containerRef.current = el;
      if (typeof addToRefs === "function") addToRefs(el);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSend = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY);
      setIsLoading(false);
      setIsSent(true);
      setTimeout(() => setIsSent(false), 5000);
      setFormData({ name: "", email: "", message: "" });
      e.target.reset();
    } catch (error) {
      console.error("Email failed:", error);
      setIsLoading(false);
      alert("Failed to send message via EmailJS.");
    }
  };

  return (
    <section id="about" ref={handleRef} className="relative min-h-screen overflow-hidden py-24 selection:bg-orange-500/30">
      <AnimatePresence>{isModalOpen && <AboutModal onClose={() => setIsModalOpen(false)} />}</AnimatePresence>

      {/* Background (same artwork as before) */}
      <div className="absolute inset-0 -z-50 bg-[#050505]" />
      <motion.div
        className="pointer-events-none absolute inset-y-0 left-0 -z-40 h-full w-[150%] opacity-40"
        style={{ x: backgroundX, willChange: "transform" }}
      >
        <div className="absolute inset-0 bg-[url('https://media.gettyimages.com/id/1449327718/video/social-media-chart-inside.jpg?s=640x640&k=20&c=sepkMlGU0dl7bx3kp-xOr12VVVI_uo-oVcgmbytnMog=')] bg-cover bg-center" />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 -z-30 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-900/20 via-[#050505]/80 to-[#050505] opacity-80" />

      <div className="container relative z-10 mx-auto px-4 md:px-10">
        <SectionTitle
          left="About"
          right="Contact"
          subtitle="Building something, hiring, or just want to talk product, data or AI? My inbox is open."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Profile */}
          <div className="flex flex-col lg:col-span-5">
            <SubHeading icon={User} kicker="Who I am" title="About me" />
            <div className="mt-6 flex-1">
              <ProfileCard onOpen={() => setIsModalOpen(true)} />
            </div>
          </div>

          {/* Network + form */}
          <div className="flex flex-col gap-10 lg:col-span-7">
            <div>
              <SubHeading icon={Share2} kicker="Find me" title="Network" hint="Opens in a new tab." />
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SOCIAL_LINKS.map((social, idx) => (
                  <SocialNode key={social.name} social={social} index={idx} />
                ))}
              </div>
            </div>

            <div className="flex flex-grow flex-col">
              <SubHeading icon={MessageSquare} kicker="Say hello" title="Contact me" />
              <motion.form
                ref={formRef}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEW}
                transition={{ duration: 0.6, ease: EASE }}
                onSubmit={handleSend}
                className="relative mt-6 flex flex-grow flex-col gap-4 overflow-hidden rounded-xl border border-white/10 bg-black/70 p-6 transition-colors hover:border-orange-500/30 md:p-8"
              >
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="space-y-1.5">
                    <span className="ml-1 text-[10px] font-semibold uppercase tracking-wider text-gray-500">Name</span>
                    <div className="relative">
                      <User className="absolute left-3 top-3.5 h-4 w-4 text-gray-600" />
                      <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your name" required className={inputCls} />
                    </div>
                  </label>
                  <label className="space-y-1.5">
                    <span className="ml-1 text-[10px] font-semibold uppercase tracking-wider text-gray-500">Email</span>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3.5 h-4 w-4 text-gray-600" />
                      <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" required className={inputCls} />
                    </div>
                  </label>
                </div>

                <label className="flex flex-grow flex-col space-y-1.5">
                  <span className="ml-1 text-[10px] font-semibold uppercase tracking-wider text-gray-500">Message</span>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="What would you like to talk about?"
                    required
                    className={`${inputCls.replace("pl-10", "pl-4")} h-32 flex-grow resize-none md:h-auto md:min-h-[140px]`}
                  />
                </label>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isLoading}
                  className={`mt-1 flex w-full items-center justify-center gap-2 rounded-lg py-3 text-sm font-bold text-white transition-colors ${
                    isSent ? "bg-green-600 hover:bg-green-500" : "bg-orange-600 hover:bg-orange-500"
                  }`}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                    </>
                  ) : isSent ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" /> Sent, thank you!
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" /> Send message
                    </>
                  )}
                </motion.button>
              </motion.form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
