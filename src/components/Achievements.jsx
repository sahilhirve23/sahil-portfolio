import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, MotionConfig, motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Award, CheckCircle2, ChevronLeft, ChevronRight, ImageOff, Maximize2, ScrollText, X } from "lucide-react";

import { AWARDS, CERTIFICATIONS, HIGHLIGHTS } from "../data/achievements.js";
import SectionTitle from "./SectionTitle.jsx";
import SubHeading from "./SubHeading.jsx";

const IMG = (file) => `${import.meta.env.BASE_URL}images/achievements/${file}`;

/* ---------- scroll-reveal presets (same feel as Research & Projects) ---------- */
const EASE = [0.22, 1, 0.36, 1];
const VIEW = { once: true, margin: "-80px" };
const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEW,
  transition: { duration: 0.6, delay: i * 0.08, ease: EASE },
});
const tiltUp = (i = 0) => ({
  initial: { opacity: 0, y: 40, rotateX: 10 },
  whileInView: { opacity: 1, y: 0, rotateX: 0 },
  viewport: VIEW,
  transition: { duration: 0.7, delay: i * 0.1, ease: EASE },
});

/* An image that degrades gracefully: if the file is missing it shows a tidy
   placeholder instead of the browser's broken-image icon and alt text. */
function SafeImage({ src, alt, className = "", fallbackLabel = "Image coming soon" }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-orange-500/[0.08] to-white/[0.02] text-gray-500">
        <ImageOff className="h-6 w-6" />
        <span className="text-[10px] uppercase tracking-[0.18em]">{fallbackLabel}</span>
      </div>
    );
  }
  return <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} className={className} />;
}

/* ------------------------------------------------------------------ */
/*  AWARD CARD                                                         */
/* ------------------------------------------------------------------ */

function AwardCard({ item, index, onPreview }) {
  const Icon = item.icon;
  const n = item.images.length;

  return (
    <motion.article
      {...tiltUp(index % 2)}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-black/70 transition-colors duration-300 hover:border-orange-500/50"
    >
      {/* top bar */}
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3 md:px-5">
        <div className="flex items-center gap-2">
          <span className="rounded-md border border-white/10 bg-white/[0.04] p-1.5">
            <Icon className="h-4 w-4 text-orange-400" />
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-orange-400">
            {item.category}
          </span>
        </div>
        <span className="text-[10px] uppercase tracking-widest text-gray-500">{item.organization}</span>
      </div>

      <div className="grid flex-1 gap-4 p-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:p-5">
        {/* text */}
        <div className="order-2 flex flex-col md:order-1">
          <h4 className="text-xl font-bold leading-snug text-white transition-colors group-hover:text-orange-100 md:text-2xl">
            {item.title}
          </h4>
          <p className="mt-3 border-l-2 border-orange-500/40 pl-3 text-sm leading-relaxed text-gray-400">
            {item.desc}
          </p>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {item.stats.map((s) => (
              <div key={s.label}>
                <div className="text-base font-bold text-orange-500">{s.value}</div>
                <div className="text-[10px] uppercase tracking-wider text-gray-500">{s.label}</div>
              </div>
            ))}
          </div>

          {item.source && (
            <a
              href={item.source}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex w-fit items-center gap-1 pt-4 text-xs font-semibold text-orange-400 transition-colors hover:text-orange-300"
            >
              View source · {item.sourceLabel} <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        {/* gallery */}
        <AwardGallery item={item} onPreview={onPreview} />
      </div>
    </motion.article>
  );
}

/* One large photo that fills the card's height, with small thumbnails under it
   to switch between photos. Clicking the large photo opens it full size. */
function AwardGallery({ item, onPreview }) {
  const [active, setActive] = useState(0);
  const n = item.images.length;
  const open = () =>
    onPreview({ title: item.title, subtitle: item.organization, images: item.images, index: active, source: item.source });

  return (
    <div className="order-1 flex min-h-0 flex-col gap-2 md:order-2">
      <button
        type="button"
        onClick={open}
        className="group/img relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] md:aspect-auto md:min-h-[240px] md:flex-1"
        aria-label={`Open ${item.title} image ${active + 1} full size`}
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={item.images[active]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0"
          >
            <SafeImage
              src={IMG(item.images[active])}
              alt={`${item.title} ${active + 1}`}
              className="h-full w-full object-cover transition duration-500 group-hover/img:scale-[1.03]"
            />
          </motion.div>
        </AnimatePresence>
        <span className="absolute right-2 top-2 z-10 rounded-md bg-black/60 p-1 opacity-0 transition-opacity group-hover/img:opacity-100">
          <Maximize2 className="h-3.5 w-3.5 text-white" />
        </span>
        {n > 1 && (
          <span className="absolute bottom-2 left-2 z-10 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-gray-300">
            {active + 1} / {n}
          </span>
        )}
      </button>

      {n > 1 && (
        <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
          {item.images.map((file, i) => (
            <button
              type="button"
              key={file}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              aria-label={`Show image ${i + 1}`}
              aria-pressed={active === i}
              className={`relative h-14 overflow-hidden rounded-lg border transition-colors ${
                active === i ? "border-orange-500/80" : "border-white/10 opacity-60 hover:opacity-100"
              }`}
            >
              <SafeImage src={IMG(file)} alt="" fallbackLabel="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  LIGHTBOX (replaces the old preview modal)                          */
/* ------------------------------------------------------------------ */

function Lightbox({ data, onClose }) {
  const [i, setI] = useState(data.index || 0);
  const n = data.images.length;
  const prev = () => setI((v) => (v - 1 + n) % n);
  const next = () => setI((v) => (v + 1) % n);

  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && n > 1) prev();
      if (e.key === "ArrowRight" && n > 1) next();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", onKey);
    };
  }); // eslint-disable-line react-hooks/exhaustive-deps

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[9999] flex flex-col bg-black/90 p-4 md:p-8"
      role="dialog"
      aria-label={data.title}
      data-lenis-prevent="true"
    >
      <div className="mx-auto mb-4 flex w-full max-w-5xl items-start justify-between gap-4" onClick={(e) => e.stopPropagation()}>
        <div className="min-w-0">
          <h2 className="truncate text-base font-bold text-white md:text-xl">{data.title}</h2>
          <div className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-gray-500">
            {data.subtitle}
            {n > 1 && ` · ${i + 1} / ${n}`}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {data.source && (
            <a
              href={data.source}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-orange-500/40 bg-orange-500/10 px-3 py-1.5 text-xs font-semibold text-orange-300 transition-colors hover:bg-orange-500/20"
            >
              Original <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-2 text-gray-400 transition-colors hover:bg-white/10 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="relative mx-auto flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center" onClick={(e) => e.stopPropagation()}>
        {n > 1 && (
          <>
            <button type="button" onClick={prev} aria-label="Previous" className="absolute left-2 z-10 rounded-full border border-white/15 bg-black/60 p-2 text-white transition-colors hover:border-orange-500 hover:text-orange-400 md:-left-14">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={next} aria-label="Next" className="absolute right-2 z-10 rounded-full border border-white/15 bg-black/60 p-2 text-white transition-colors hover:border-orange-500 hover:text-orange-400 md:-right-14">
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
        <AnimatePresence mode="wait">
          <motion.div
            key={data.images[i]}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0b]"
          >
            <SafeImage src={IMG(data.images[i])} alt={`${data.title} ${i + 1}`} className="max-h-full max-w-full object-contain" fallbackLabel="Image not added yet" />
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>,
    document.body
  );
}

/* ------------------------------------------------------------------ */
/*  CUSTOM HORIZONTAL SCROLLBAR                                        */
/*  The native bar is hidden; this thin orange bar mirrors the strip's */
/*  position. Drag the thumb, or click the track to jump.              */
/* ------------------------------------------------------------------ */

function StripScrollbar({ targetRef }) {
  const trackRef = useRef(null);
  const [thumb, setThumb] = useState({ width: 0, left: 0, visible: false });

  useEffect(() => {
    const el = targetRef.current;
    if (!el) return;
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const track = trackRef.current;
        if (!track) return;
        const ratio = el.clientWidth / el.scrollWidth;
        const width = Math.max(ratio * track.clientWidth, 40);
        const max = el.scrollWidth - el.clientWidth;
        const left = max > 0 ? (el.scrollLeft / max) * (track.clientWidth - width) : 0;
        setThumb({ width, left, visible: ratio < 1 });
      });
    };
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [targetRef]);

  const scrollToPointer = (clientX, grabOffset) => {
    const el = targetRef.current;
    const track = trackRef.current;
    if (!el || !track) return;
    const rect = track.getBoundingClientRect();
    const usable = rect.width - thumb.width;
    const pos = Math.min(Math.max(clientX - rect.left - grabOffset, 0), usable);
    el.scrollLeft = usable > 0 ? (pos / usable) * (el.scrollWidth - el.clientWidth) : 0;
  };

  const onThumbDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const grabOffset = e.clientX - e.currentTarget.getBoundingClientRect().left;
    const move = (ev) => scrollToPointer(ev.clientX, grabOffset);
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  if (!thumb.visible) return <div ref={trackRef} className="mx-5 h-1 md:mx-10" />;

  return (
    <div
      ref={trackRef}
      onPointerDown={(e) => scrollToPointer(e.clientX, thumb.width / 2)}
      className="group relative mx-5 mt-2 h-1.5 cursor-pointer rounded-full bg-white/[0.06] md:mx-10"
      role="scrollbar"
      aria-orientation="horizontal"
      aria-label="Scroll certificates"
    >
      <div
        onPointerDown={onThumbDown}
        className="absolute inset-y-0 cursor-grab rounded-full bg-orange-500/60 transition-colors group-hover:bg-orange-500 active:cursor-grabbing"
        style={{ width: thumb.width, transform: `translateX(${thumb.left}px)` }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION                                                            */
/* ------------------------------------------------------------------ */

export default function Achievements({ addToRefs }) {
  const sectionRef = useRef(null);
  const stripRef = useRef(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (sectionRef.current && addToRefs) addToRefs(sectionRef.current);
  }, [addToRefs]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  // Parallax background (kept from the old design), moved by transform.
  const backgroundX = useTransform(scrollYProgress, [0, 1], ["-12%", "0%"]);

  // Certificate strip drifts sideways as the page scrolls (kept from the old
  // design); it can still be scrolled by hand.
  useEffect(() => {
    return scrollYProgress.on("change", (p) => {
      const el = stripRef.current;
      if (!el) return;
      el.scrollLeft = p * (el.scrollWidth - el.clientWidth);
    });
  }, [scrollYProgress]);

  return (
    <MotionConfig reducedMotion="user">
      <section id="achievements" ref={sectionRef} className="relative isolate overflow-hidden bg-[#090909] text-gray-200">
        {/* background: original art (scripts/make_bgs.py), parallax by transform */}
        <motion.div
          className="pointer-events-none absolute inset-y-0 left-0 -z-20 h-full w-[115%]"
          style={{ x: backgroundX, willChange: "transform" }}
        >
          <div
            className="h-full w-full bg-cover bg-center"
            style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/achievements-bg.svg)` }}
          />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[#090909]/35" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/40 via-transparent to-black/70" />
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:72px_72px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 pb-10 pt-20 md:px-10 md:pt-24">
          <SectionTitle
            left="Achievements"
            right="Certifications"
            subtitle="Recognition for research, leadership and craft, and the courses behind the skills."
          />

          {/* ---------------- Awards ---------------- */}
          <SubHeading
            icon={Award}
            kicker={`Recognition · ${String(AWARDS.length).padStart(2, "0")}`}
            title="Achievements"
            hint="Select a photo to view it full size."
          />
          <div className="grid gap-3 lg:grid-cols-2" style={{ perspective: 1000 }}>
            {AWARDS.map((a, i) => (
              <AwardCard key={a.id} item={a} index={i} onPreview={setPreview} />
            ))}
          </div>

          {/* ---------------- Highlights ---------------- */}
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {HIGHLIGHTS.map((h, i) => {
              const Icon = h.icon;
              return (
                <motion.div
                  key={h.label}
                  {...fadeUp(i)}
                  className="group rounded-xl border border-white/10 bg-black/70 p-4 transition-colors duration-300 hover:border-orange-500/50"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-4 w-4 text-gray-500 transition-colors group-hover:text-orange-400" />
                    <span className="text-[10px] tracking-widest text-gray-600">0{i + 1} / 0{HIGHLIGHTS.length}</span>
                  </div>
                  <div className="mt-2 text-lg font-bold leading-tight text-orange-500 md:text-xl">{h.value}</div>
                  <div className="mt-1 text-xs font-semibold text-white">{h.label}</div>
                  <div className="text-[11px] text-gray-500">{h.sub}</div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ---------------- Certifications ---------------- */}
        <div className="relative z-10 pb-14 md:pb-20">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <SubHeading
              icon={ScrollText}
              kicker={`Credentials · ${String(CERTIFICATIONS.length).padStart(2, "0")}`}
              title="Certifications"
              hint="Drifts as you scroll; swipe or drag the bar below to browse."
            />
          </div>

          {/* Native scrollbar hidden in every browser (Firefox, Chromium, Safari);
              overflow-y hidden stops the reveal offset from adding a vertical bar. */}
          <div
            ref={stripRef}
            className="overflow-x-auto overflow-y-hidden py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="flex w-max gap-3 px-5 md:px-10">
              {CERTIFICATIONS.map((c, i) => (
                <motion.button
                  type="button"
                  key={c.id}
                  {...fadeUp(i % 5)}
                  onClick={() => setPreview({ title: c.title, subtitle: c.issuer, images: [c.image], index: 0, source: c.source })}
                  className="group w-[220px] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-black/70 text-left transition-colors duration-300 hover:border-orange-500/50 md:w-[240px]"
                >
                  <div className="relative aspect-video overflow-hidden border-b border-white/[0.06] bg-white/[0.03]">
                    <SafeImage
                      src={IMG(c.image)}
                      alt={c.title}
                      fallbackLabel="Certificate"
                      className="h-full w-full object-cover object-top opacity-70 grayscale transition duration-500 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
                    />
                    <span className="absolute right-2 top-2 rounded-md bg-black/60 p-1 opacity-0 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5 text-white" />
                    </span>
                  </div>
                  <div className="p-3">
                    <h4 className="truncate text-sm font-bold text-white transition-colors group-hover:text-orange-100" title={c.title}>
                      {c.title}
                    </h4>
                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-orange-400">
                        <CheckCircle2 className="h-3 w-3" /> Verified
                      </span>
                      <span className="truncate text-[10px] text-gray-500">{c.issuer}</span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
          <StripScrollbar targetRef={stripRef} />
        </div>

        <AnimatePresence>{preview && <Lightbox data={preview} onClose={() => setPreview(null)} />}</AnimatePresence>
      </section>
    </MotionConfig>
  );
}
