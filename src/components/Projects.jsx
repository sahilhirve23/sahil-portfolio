import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  motion,
  AnimatePresence,
  MotionConfig,
  animate,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, ChevronDown, FileText, Layers, X } from "lucide-react";

import { RESEARCH, PROJECTS } from "../data/work.js";
import SectionTitle from "./SectionTitle.jsx";

/* ------------------------------------------------------------------ */
/*  SMALL PIECES (shared look with the Education section)              */
/* ------------------------------------------------------------------ */

function Tag({ children }) {
  return (
    <span className="inline-flex rounded-full border border-orange-500/20 bg-orange-500/[0.07] px-2.5 py-0.5 text-[10px] text-orange-200/80">
      {children}
    </span>
  );
}

function StatusPill({ status }) {
  const accepted = status === "Published" || status === "Accepted";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
        accepted
          ? "border-orange-500/40 bg-orange-500/10 text-orange-300"
          : "border-white/15 bg-white/[0.04] text-gray-400"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${accepted ? "bg-orange-400" : "bg-gray-500"}`} />
      {status}
    </span>
  );
}

/* ---------- scroll-reveal presets ---------- */
const EASE = [0.22, 1, 0.36, 1];
const VIEW = { once: true, margin: "-80px" };

const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEW,
  transition: { duration: 0.6, delay: i * 0.08, ease: EASE },
});

// Featured paper: rises, sharpens and settles to full size.
const riseSharpen = {
  // No filter: blur() here; animating a blur repaints the whole card every frame.
  initial: { opacity: 0, y: 48, scale: 0.96 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: VIEW,
  transition: { duration: 0.85, ease: EASE },
};

// Paper rows slide in from the right, one after another.
const slideInRight = (i = 0) => ({
  initial: { opacity: 0, x: 48 },
  whileInView: { opacity: 1, x: 0 },
  viewport: VIEW,
  transition: { duration: 0.65, delay: 0.15 + i * 0.12, ease: EASE },
});

// Project cards tilt up into place.
const tiltUp = (i = 0) => ({
  initial: { opacity: 0, y: 40, rotateX: 12 },
  whileInView: { opacity: 1, y: 0, rotateX: 0 },
  viewport: VIEW,
  transition: { duration: 0.7, delay: i * 0.1, ease: EASE },
});

/* Counts a metric up from zero the first time it scrolls into view.
   Handles values such as "95.2%", "1,408-D", "38.6 FPS" or "12"; anything
   that doesn't start with a number (e.g. "Vol. 16") is shown as is. */
function CountUp({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const match = /^(\d[\d,]*(?:\.\d+)?)(.*)$/.exec(String(value));
  const target = match ? parseFloat(match[1].replace(/,/g, "")) : 0;
  const decimals = match && match[1].includes(".") ? match[1].split(".")[1].length : 0;
  const useCommas = Boolean(match && match[1].includes(","));
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!match || !inView) return;
    const controls = animate(0, target, { duration: 1.3, ease: EASE, onUpdate: setN });
    return () => controls.stop();
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!match) return <span ref={ref}>{value}</span>;
  const shown = useCommas
    ? n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
    : n.toFixed(decimals);
  return (
    <span ref={ref}>
      {shown}
      {match[2]}
    </span>
  );
}

/* Sub-section heading with a rule that draws itself in on scroll. */
function SubHeading({ icon: Icon, kicker, title, hint }) {
  return (
    <div className="mb-3">
      <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
        <motion.div {...fadeUp(0)} className="flex items-center gap-3">
          <Icon className="h-5 w-5 text-orange-400" />
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gray-500">
              {kicker}
            </div>
            <h3 className="text-xl font-bold text-white md:text-2xl">{title}</h3>
          </div>
        </motion.div>
        <motion.p {...fadeUp(1)} className="max-w-sm text-xs text-gray-500">
          {hint}
        </motion.p>
      </div>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEW}
        transition={{ duration: 1.1, ease: EASE }}
        className="mt-3 h-px origin-left bg-gradient-to-r from-orange-500/70 via-white/10 to-transparent"
      />
    </div>
  );
}

function ShowMore({ open, hiddenCount, total, noun, onToggle }) {
  if (hiddenCount === 0) return null;
  return (
    <div className="mt-4 flex justify-center">
      <button
        type="button"
        onClick={onToggle}
        className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs font-semibold text-gray-300 transition-colors hover:border-orange-500/50 hover:text-orange-300"
      >
        {open ? `Show fewer ${noun}` : `Show all ${total} ${noun}`}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  RESEARCH (the star)                                                */
/* ------------------------------------------------------------------ */

function FeaturedPaper({ paper, onOpen }) {
  return (
    <motion.button
      type="button"
      {...riseSharpen}
      onClick={() => onOpen(paper)}
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-orange-500/30 bg-gradient-to-br from-orange-500/[0.10] via-black/70 to-black/80 p-5 text-left transition-colors duration-300 hover:border-orange-500/70 md:p-7"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.14),transparent_70%)]" />

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-orange-400">
          Featured paper
        </span>
        <span className="text-gray-700">·</span>
        <StatusPill status={paper.status} />
        <span className="text-[10px] uppercase tracking-widest text-gray-500">{paper.venue}</span>
      </div>

      <h4 className="mt-3 text-xl font-bold leading-snug text-white md:text-2xl">
        {paper.title}
      </h4>

      <p className="mt-2 text-base font-medium text-orange-200/90 md:text-lg">{paper.pitch}</p>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-400">{paper.why}</p>

      <div className="mt-5 grid grid-cols-3 gap-2 md:gap-3">
        {(paper.metrics || []).slice(0, 3).map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEW}
            transition={{ duration: 0.5, delay: 0.35 + i * 0.12, ease: EASE }}
            className="rounded-xl border border-white/10 bg-black/40 p-3"
          >
            <div className="text-xl font-bold tracking-tight text-orange-500 md:text-3xl">
              <CountUp value={m.value} />
            </div>
            <div className="mt-0.5 text-[10px] uppercase tracking-wider text-gray-500">
              {m.label}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
        <div className="flex flex-wrap gap-1.5">
          {(paper.tags || []).map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-orange-400 transition-transform duration-300 group-hover:translate-x-1">
          Read the breakdown <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </motion.button>
  );
}

function PaperRow({ paper, index, onOpen }) {
  return (
    <motion.button
      type="button"
      layout
      {...slideInRight(index)}
      exit={{ opacity: 0, y: -8 }}
      onClick={() => onOpen(paper)}
      className="group flex w-full flex-col rounded-xl border border-white/10 bg-black/70 p-4 text-left transition-colors duration-300 hover:border-orange-500/50 md:p-5"
    >
      <div className="flex flex-wrap items-center gap-2">
        <StatusPill status={paper.status} />
        <span className="text-[10px] uppercase tracking-widest text-gray-500">{paper.venue}</span>
      </div>
      <h4 className="mt-2 text-sm font-bold leading-snug text-white transition-colors group-hover:text-orange-100 md:text-base">
        {paper.title}
      </h4>
      <p className="mt-1 text-xs leading-relaxed text-orange-200/80 md:text-sm">{paper.pitch}</p>
      <div className="mt-3 flex items-center justify-between gap-3">
        {paper.metrics?.length ? (
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            {paper.metrics.slice(0, 2).map((m) => (
              <div key={m.label} className="flex items-baseline gap-1.5">
                <span className="text-lg font-bold text-orange-500">
                  <CountUp value={m.value} />
                </span>
                <span className="text-[10px] uppercase tracking-wider text-gray-500">{m.label}</span>
              </div>
            ))}
          </div>
        ) : (
          <span />
        )}
        <ArrowUpRight className="h-4 w-4 text-gray-600 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-orange-400" />
      </div>
    </motion.button>
  );
}

/* ------------------------------------------------------------------ */
/*  PROJECTS (supporting act)                                          */
/* ------------------------------------------------------------------ */

function ProjectCard({ project, index, onOpen }) {
  const Icon = project.icon;
  return (
    <motion.button
      type="button"
      layout
      {...tiltUp(index)}
      exit={{ opacity: 0, scale: 0.97 }}
      onClick={() => onOpen(project)}
      className="group flex h-full w-full flex-col rounded-xl border border-white/10 bg-black/70 p-4 text-left transition-colors duration-300 hover:border-orange-500/50 md:p-5"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="rounded-md border border-white/10 bg-white/[0.04] p-1.5">
            <Icon className="h-4 w-4 text-orange-400" />
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-500">
            {project.role}
          </span>
        </div>
        <ArrowUpRight className="h-4 w-4 text-gray-600 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-orange-400" />
      </div>

      <h4 className="mt-3 text-base font-bold leading-snug text-white transition-colors group-hover:text-orange-100">
        {project.title}
      </h4>
      <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{project.pitch}</p>

      <div className="mt-auto pt-4">
        <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-white/[0.06] pt-3">
          {project.metrics?.length
            ? project.metrics.slice(0, 3).map((m) => (
                <div key={m.label} className="flex items-baseline gap-1">
                  <span className="text-sm font-bold text-orange-500">
                    <CountUp value={m.value} />
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-gray-500">{m.label}</span>
                </div>
              ))
            : (project.tech || []).slice(0, 4).map((t) => (
                <span key={t} className="text-[10px] uppercase tracking-wider text-gray-500">
                  {t}
                </span>
              ))}
        </div>
      </div>
    </motion.button>
  );
}

/* ------------------------------------------------------------------ */
/*  DETAIL PANEL (kept from the old structure, restyled)               */
/* ------------------------------------------------------------------ */

function DetailPanel({ item, onClose }) {
  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const isPaper = Boolean(item.venue);

  return (
    <motion.aside
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", stiffness: 300, damping: 32 }}
      className="fixed inset-y-0 right-0 z-[9999] flex w-full flex-col border-l border-white/10 bg-[#0b0b0b] shadow-[0_0_60px_rgba(0,0,0,0.8)] md:w-[560px]"
      role="dialog"
      aria-label={item.title}
    >
      <div className="border-b border-white/10 p-5 md:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              {isPaper ? (
                <>
                  <StatusPill status={item.status} />
                  <span className="text-[10px] uppercase tracking-widest text-gray-500">
                    {item.venue}
                  </span>
                </>
              ) : (
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-orange-400">
                  {item.role}
                </span>
              )}
            </div>
            <h2 className="text-xl font-bold leading-snug text-white md:text-2xl">{item.title}</h2>
            <p className="mt-2 text-sm font-medium text-orange-200/90">{item.pitch}</p>
            {item.links?.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {item.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-orange-500/40 bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-300 transition-colors hover:bg-orange-500/20"
                  >
                    {l.label} <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-2 text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="flex-grow overflow-y-auto overscroll-contain p-5 md:p-7" data-lenis-prevent="true">
        {item.metrics?.length > 0 && (
          <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {item.metrics.map((m) => (
              <div key={m.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <div className="text-lg font-bold text-orange-500">{m.value}</div>
                <div className="text-[10px] uppercase tracking-wider text-gray-500">{m.label}</div>
              </div>
            ))}
          </div>
        )}

        {item.why && (
          <div className="rounded-xl border-l-2 border-orange-500 bg-orange-500/[0.06] p-4">
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-orange-400">
              Why it matters
            </div>
            <p className="mt-1 text-sm leading-relaxed text-gray-300">{item.why}</p>
          </div>
        )}

        <div className="mt-6 space-y-5 pb-8">
          {(item.sections || []).map((s) => (
            <div key={s.header}>
              <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-orange-400">
                {s.header}
              </h3>
              <p className="whitespace-pre-line text-sm leading-relaxed text-gray-400">{s.content}</p>
            </div>
          ))}

          <div className="flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
            {(item.tags || item.tech || []).map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </div>
      </div>
    </motion.aside>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION                                                            */
/* ------------------------------------------------------------------ */

export default function Projects({ addToRefs }) {
  const sectionRef = useRef(null);
  const [selected, setSelected] = useState(null);
  const [showAllResearch, setShowAllResearch] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (sectionRef.current && addToRefs) addToRefs(sectionRef.current);
  }, [addToRefs]);

  const [featured, ...otherPapers] = RESEARCH;
  const visiblePapers = showAllResearch ? otherPapers : otherPapers.filter((p) => p.onLinkedIn);
  const hiddenPapers = otherPapers.filter((p) => !p.onLinkedIn).length;

  const visibleProjects = showAllProjects ? PROJECTS : PROJECTS.filter((p) => p.onLinkedIn);
  const hiddenProjects = PROJECTS.filter((p) => !p.onLinkedIn).length;

  // Scroll-linked motion across the whole section.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  // Parallax background (kept from the old design): the image slides right-to-left
  // as you scroll down.
  const backgroundX = useTransform(scrollYProgress, [0, 1], ["40%", "-40%"]);
  // The header drifts a little slower than the page and fades as it leaves.
  const headerY = useTransform(scrollYProgress, [0, 0.45], [40, -20]);
  // Soft orange glow that travels down the section with the scroll.
  const glowY = useTransform(scrollYProgress, [0, 1], [-100, 1400]);

  return (
    // reducedMotion="user": visitors who ask their OS for less motion get none of this.
    <MotionConfig reducedMotion="user">
    <section
      id="projects"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[#090909] text-gray-200"
    >
      {/* 1. Parallax image layer (wider than the section so the edges never show) */}
      <motion.div
        className="pointer-events-none absolute inset-y-0 left-[-40%] -z-20 h-full w-[180%]"
        // will-change: the browser keeps this on its own GPU layer and only
        // moves it, instead of repainting the image each scroll frame.
        style={{ x: backgroundX, willChange: "transform" }}
      >
        <div
          className="h-full w-full bg-cover bg-center"
          style={{
            // Original artwork in the repo, generated by scripts/make_bgs.py
            backgroundImage: `url(${import.meta.env.BASE_URL}images/research-bg.svg)`,
          }}
        />
      </motion.div>

      {/* 2. Overlays: darken for legibility, travelling glow, grid (as in Education) */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[#090909]/30" />
      <motion.div
        // Moved with a transform (not `top`, which forces a layout every frame)
        // and drawn as a gradient (not a blur filter, which is costly to repaint).
        className="pointer-events-none absolute right-[-10%] top-0 -z-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.10),transparent_70%)]"
        style={{ y: glowY, willChange: "transform" }}
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/40 via-transparent to-black/70" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:72px_72px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-12 pt-20 md:px-10 md:pb-16 md:pt-24">
        {/* Same heading style as Achievements & Certifications; it drifts
            slightly slower than the page as you scroll. */}
        <motion.header style={{ y: headerY }}>
          <SectionTitle
            left="Research"
            right="Projects"
            subtitle="I start from the problem and the people who have it, then measure what changed. Research that proves an idea, and products that put it to work."
          />
        </motion.header>

        {/* ---------------- Research ---------------- */}
        <SubHeading
          icon={FileText}
          kicker={`Publications · ${String(RESEARCH.length).padStart(2, "0")}`}
          title="Research"
          hint="Select a paper to read the problem, approach and results."
        />

        <div className="grid gap-3 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <FeaturedPaper paper={featured} onOpen={setSelected} />
          <div className="flex flex-col gap-3">
            <AnimatePresence initial={false}>
              {visiblePapers.map((p, i) => (
                <PaperRow key={p.id} paper={p} index={i} onOpen={setSelected} />
              ))}
            </AnimatePresence>
          </div>
        </div>
        <ShowMore
          open={showAllResearch}
          hiddenCount={hiddenPapers}
          total={RESEARCH.length}
          noun="papers"
          onToggle={() => setShowAllResearch((v) => !v)}
        />

        {/* ---------------- Projects ---------------- */}
        <div className="mt-14">
          <SubHeading
            icon={Layers}
            kicker={`Beyond research · ${String(PROJECTS.length).padStart(2, "0")}`}
            title="Projects"
            hint="Products built end to end: who they serve and what they changed."
          />
        </div>

        <motion.div
          layout
          className="grid gap-3 md:grid-cols-2 lg:grid-cols-3"
          style={{ perspective: 1000 }}
        >
          <AnimatePresence initial={false}>
            {visibleProjects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i % 3} onOpen={setSelected} />
            ))}
          </AnimatePresence>
        </motion.div>
        <ShowMore
          open={showAllProjects}
          hiddenCount={hiddenProjects}
          total={PROJECTS.length}
          noun="projects"
          onToggle={() => setShowAllProjects((v) => !v)}
        />
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <>
                <motion.div
                  key="backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelected(null)}
                  className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm"
                />
                <DetailPanel key="panel" item={selected} onClose={() => setSelected(null)} />
              </>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
    </MotionConfig>
  );
}
