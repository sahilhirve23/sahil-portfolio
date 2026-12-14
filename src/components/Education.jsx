
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  GraduationCap,
  Briefcase,
  ArrowUpRight,
  Users,
  Workflow,
  Database,
  Presentation,
  Sparkles,
  Building2,
  CheckCircle2,
  Target,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const education = [
  {
    id: "btech",
    degree: "B.Tech in Computer Engineering",
    institution: "Pimpri Chinchwad College of Engineering",
    location: "Pune, India",
    period: "2022 — 2026",
    featured: true,
    description:
      "An engineering foundation shaped by computer science, data, intelligent systems and applied research.",
    highlights: [
      "Core foundations in DSA, DBMS, OOPS and Software Engineering.",
      "Exploring Data Science, Analytics, AI/ML and Computer Vision.",
      "Research interests in Image Restoration and Computer Vision.",
      "Vice President, PCCOE ACM Student Chapter.",
    ],
    tags: ["Computer Engineering", "AI / ML", "Computer Vision", "Research"],
  },
  {
    id: "diploma",
    degree: "Diploma in Computer Engineering",
    institution: "Cusrow Wadia Institute of Technology",
    location: "Pune, India",
    period: "2020 — 2023",
    featured: false,
    description:
      "Built an early foundation in programming, software development and computer engineering.",
    highlights: [
      "Diploma in Computer Engineering with 92.7% aggregate.",
      "Foundation in programming and software development.",
    ],
    tags: ["Java", "C", "Web Development"],
  },
];

const experience = [
  {
    id: "current-role",
    company: "Aurochs Solutions & Incentius",
    role: "Associate Business Analyst",
    period: "June 2026 — Present",
    type: "Full-time · Cross-company responsibility",
    featured: true,
    summary:
      "Working across two sister companies, managing client engagements and coordinating business and technology delivery across multiple concurrent workstreams.",
    capabilities: [
      {
        icon: Workflow,
        title: "Project & Delivery Coordination",
        description:
          "Coordinate client engagements across onboarding, requirements, implementation, validation, production releases and ongoing delivery.",
      },
      {
        icon: Users,
        title: "Requirements & Stakeholder Management",
        description:
          "Translate business needs into functional specifications, change requests and impact assessments, aligning client decisions with technical execution.",
      },
      {
        icon: Database,
        title: "Business Logic & Data Validation",
        description:
          "Work with incentive compensation models, crediting logic, quotas, eligibility, payout calculations and production reconciliation.",
      },
      {
        icon: Presentation,
        title: "Dashboards & Reporting",
        description:
          "Coordinate enterprise reporting, performance dashboards, payout reports and management presentations.",
      },
    ],
    highlights: [],
    tags: [
      "Project Coordination",
      "Client Management",
      "Business Analysis",
      "ICM",
      "SQL",
      "Data Analytics",
    ],
  },
  {
    id: "aurochs-intern",
    company: "Aurochs Solutions",
    role: "Business Analyst Intern",
    period: "August 2025 — June 2026",
    type: "Internship",
    summary:
      "Contributed to incentive compensation implementations and analytics for U.S. pharmaceutical clients.",
    highlights: [
      "Analysed business data and incentive compensation requirements.",
      "Automated data workflows and supported monthly analytics across multiple business units.",
      "Worked with client requirements, reporting and dashboard workflows.",
    ],
    tags: ["Business Analytics", "SQL", "Excel", "Reporting"],
  },
  {
    id: "incentius-intern",
    company: "Incentius",
    role: "Business Analyst Intern",
    period: "November 2025 — June 2026",
    type: "Internship",
    summary:
      "Worked on sales compensation analytics, performance measurement and implementation support.",
    highlights: [
      "Analysed incentive compensation data for 2,100+ sales employees.",
      "Tracked KPIs and payout trends using SQL, Excel and dashboard visualisations.",
      "Supported requirements gathering, implementation and UAT with business stakeholders.",
    ],
    tags: ["SQL", "Excel", "Sales Analytics", "UAT"],
  },
];

const impact = [
  {
    value: "06",
    label: "Client engagements",
    category: "CLIENT DELIVERY",
    headline: "Managing multiple engagements.",
    description:
      "Coordinating parallel client workstreams from discovery through implementation and ongoing delivery.",
    points: [
      "Client onboarding and requirement discovery",
      "Implementation planning and coordination",
      "Change requests and impact assessments",
      "Production validation and client delivery",
    ],
    icon: Briefcase,
  },
  {
    value: "05",
    label: "Industries",
    category: "CROSS-INDUSTRY EXPERIENCE",
    headline: "Adapting to different businesses.",
    description:
      "Applying business analysis and delivery practices across different industries and operating models.",
    points: [
      "Pharmaceuticals and biotechnology",
      "Retail and sales compensation",
      "Insurance and financial services",
      "Adapting workflows to different business needs",
    ],
    icon: Building2,
  },
  {
    value: "20+",
    label: "Reusable AI skills",
    category: "AUTOMATION & PROCESS IMPROVEMENT",
    headline: "Making repeatable work smarter.",
    description:
      "Building reusable AI-assisted workflows and delivery playbooks to support analysis and operational productivity.",
    points: [
      "Reusable AI-assisted workflows",
      "Standardised delivery playbooks",
      "Process documentation and knowledge reuse",
      "Productivity improvements across recurring tasks",
    ],
    icon: Sparkles,
  },
  {
    value: "500K+",
    label: "Payout-grid rows",
    category: "DATA & OPERATIONAL SCALE",
    headline: "Working at operational scale.",
    description:
      "Supporting high-volume payout-grid preparation, processing, reconciliation and production quality checks.",
    points: [
      "Large-scale data preparation",
      "Payout-grid processing",
      "Data reconciliation and validation",
      "Production quality checks",
    ],
    icon: Database,
  },
];

function Eyebrow({ children }) {
  return (
    <div className="mb-2 flex items-center gap-3">
      <span className="h-px w-8 bg-orange-500" />
      <span className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-400">
        {children}
      </span>
    </div>
  );
}

function Tag({ children }) {
  return (
    <span className="inline-flex rounded-full border border-orange-500/20 bg-orange-500/[0.07] px-2.5 py-0.5 text-[10px] text-orange-200/80 transition-colors duration-300 hover:border-orange-400/60 hover:bg-orange-500/15">
      {children}
    </span>
  );
}

function TimelineDot({ active = false }) {
  return (
    <span
      className={`absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full ${
        active
          ? "bg-orange-500 shadow-[0_0_14px_rgba(249,115,22,0.8)]"
          : "bg-gray-600 ring-4 ring-[#111111]"
      }`}
    />
  );
}

// Horizontal row -> vertical rail morph. Slow enough to be seen, eased in and
// out, and staggered so the cards travel one after another.
const KPI_MORPH = { duration: 0.95, ease: [0.65, 0, 0.35, 1] };
const KPI_STAGGER = 0.08;
// The journey columns appear once the cards have (nearly) landed in the rail.
const COLUMNS_DELAY = KPI_MORPH.duration * 0.6 + KPI_STAGGER * 3;

function KpiCard({ item, index, active, onHover, onSelect, compact }) {
  const Icon = item.icon;

  return (
    <motion.button
      layout
      layoutId={`journey-kpi-${index}`}
      // The rail copy must NOT fade in: it inherits the intro card's position
      // through layoutId and should visibly travel from there.
      initial={compact ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      type="button"
      onMouseEnter={onHover}
      onFocus={onHover}
      onClick={onSelect}
      aria-pressed={active}
      whileHover={{ x: 5 }}
      transition={{ duration: 0.2, layout: { ...KPI_MORPH, delay: index * KPI_STAGGER } }}
      // transition-colors (not transition-all): a CSS transform transition
      // fights Framer's layout transforms and makes the morph stutter/snap.
      className={`group w-full rounded-xl border p-4 text-left transition-colors duration-300 md:p-5 ${
        active
          ? "border-orange-500/80 bg-orange-500/[0.11] shadow-[0_0_28px_rgba(249,115,22,0.08)]"
          : "border-white/10 bg-white/[0.035] hover:border-orange-500/40"
      }`}
    >
      {/* layout="position" keeps the text from stretching while the card resizes */}
      <motion.div layout="position" transition={{ ...KPI_MORPH, delay: index * KPI_STAGGER }}>
      <div className="flex items-center justify-between">
        <Icon
          className={`h-4 w-4 ${
            active ? "text-orange-400" : "text-gray-500 group-hover:text-orange-400"
          }`}
        />
        <span className="text-[10px] tracking-widest text-gray-600">
          0{index + 1} / 04
        </span>
      </div>

      <div
        className={`mt-2 text-2xl font-bold tracking-tight md:text-3xl ${
          active ? "text-orange-500" : "text-gray-400"
        }`}
      >
        {item.value}
      </div>

      <div className="mt-1 text-xs font-semibold text-white md:text-sm">
        {item.label}
      </div>

      <div className="mt-3 h-[2px] overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full bg-orange-500"
          animate={{ width: active ? "100%" : "0%" }}
          transition={{ duration: 0.3 }}
        />
      </div>
      </motion.div>
    </motion.button>
  );
}

function Spotlight({ item, index }) {
  const Icon = item.icon;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={item.value}
        initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -10, filter: "blur(3px)" }}
        transition={{ duration: 0.3 }}
        className="grid gap-7 lg:grid-cols-[0.85fr_1.15fr]"
      >
        <div>
          <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-orange-400">
            <Icon className="h-4 w-4" />
            {item.category}
          </div>

          <h4 className="mt-4 text-2xl font-bold text-white md:text-3xl">
            <span className="text-orange-500">{item.value}</span>
            <br />
            {item.headline}
          </h4>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-gray-400">
            {item.description}
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-black/35 p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <span className="text-[10px] uppercase tracking-[0.18em] text-gray-500">
              What this involves
            </span>
            <span className="text-xs text-orange-400">
              0{index + 1} / 04
            </span>
          </div>

          <ul className="space-y-4">
            {item.points.map((point, i) => (
              <motion.li
                key={point}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06, duration: 0.25 }}
                className="flex items-start gap-3 text-sm text-gray-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                {point}
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function EducationItem({ item }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55 }}
      className={`relative border-l pl-7 ${
        item.featured ? "border-orange-500/50 pb-5" : "border-white/10 pb-1"
      }`}
    >
      <TimelineDot active={item.featured} />
      <span className="text-xs font-medium text-orange-400">{item.period}</span>

      <h4 className={`mt-1.5 font-bold text-white ${item.featured ? "text-lg md:text-xl" : "text-base"}`}>
        {item.degree}
      </h4>
      <p className="mt-1 text-sm text-gray-300">{item.institution}</p>
      <p className="mt-1 text-xs text-gray-500">{item.location}</p>
      <p className="mt-2 text-xs leading-relaxed text-gray-400">{item.description}</p>

      <ul className="mt-2 space-y-1.5">
        {item.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-2 text-xs leading-relaxed text-gray-400">
            <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
            {highlight}
          </li>
        ))}
      </ul>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {item.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
      </div>
    </motion.article>
  );
}

function ExperienceItem({ item, index, highlighted }) {
  return (
    <motion.article
      id={item.id}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay: index * 0.05 }}
      className={`relative border-l pl-7 transition-colors duration-500 ${
        item.featured ? "border-orange-500/60 pb-5" : "border-white/10 pb-4"
      }`}
    >
      <TimelineDot active={item.featured || highlighted} />

      <div
        className={`rounded-xl transition-all duration-500 ${
          highlighted
            ? "bg-orange-500/[0.06] ring-1 ring-orange-500/30 -ml-3 p-3"
            : ""
        }`}
      >
        <span className="text-xs font-medium text-orange-400">{item.period}</span>

        <h4 className={`mt-1.5 font-bold text-white ${item.featured ? "text-lg md:text-xl" : "text-base"}`}>
          {item.role}
        </h4>
        <p className="mt-1 text-sm text-gray-300">{item.company}</p>
        <p className="mt-1 text-xs text-gray-500">{item.type}</p>
        <p className="mt-2 text-xs leading-relaxed text-gray-400">{item.summary}</p>

        {item.capabilities && (
          <div className="mt-3 grid grid-cols-2 gap-2">
            {item.capabilities.map((capability) => {
              const Icon = capability.icon;
              return (
                <motion.div
                  key={capability.title}
                  whileHover={{ y: -4 }}
                  className="rounded-lg border border-white/[0.08] bg-white/[0.025] p-2.5 transition-colors hover:border-orange-500/40"
                >
                  <Icon className="mb-1.5 h-4 w-4 text-orange-400" />
                  <h5 className="mb-1 text-xs font-semibold text-white">
                    {capability.title}
                  </h5>
                  <p className="text-[10px] leading-snug text-gray-400">
                    {capability.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        )}

        {item.highlights?.length > 0 && (
          <ul className="mt-3 space-y-1.5">
            {item.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-2 text-xs leading-relaxed text-gray-400">
                <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                {highlight}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-3 flex flex-wrap gap-1.5">
          {item.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
        </div>
      </div>
    </motion.article>
  );
}

export default function Education({ addToRefs }) {
  const sectionRef = useRef(null);
  const backgroundRef = useRef(null);
  const introKpisRef = useRef(null);
  const [hasTransformed, setHasTransformed] = useState(false);
  const transitionFiredRef = useRef(false);
  const [activeKpi, setActiveKpi] = useState(0);
  const [lockedKpi, setLockedKpi] = useState(null);

  const chooseKpi = (index) => {
    if (lockedKpi === index) {
      setLockedKpi(null);
      setActiveKpi(0);
    } else {
      setLockedKpi(index);
      setActiveKpi(index);
    }
  };
  const previewKpi = (index) => setActiveKpi(index);
  const clearPreview = () => setActiveKpi(lockedKpi ?? 0);

  useEffect(() => {
    if (sectionRef.current && addToRefs) addToRefs(sectionRef.current);
  }, [addToRefs]);

  useEffect(() => {
    const section = sectionRef.current;
    const background = backgroundRef.current;
    const intro = introKpisRef.current;
    if (!section || !background || !intro) return;

    // A fresh mount/page load always begins with the horizontal KPI row.
    // The transition itself is intentionally one-way for this mount.
    transitionFiredRef.current = false;
    setHasTransformed(false);

    let lastScrollY = window.scrollY;

    const ctx = gsap.context(() => {
      // Keep GSAP only for the decorative background parallax.
      gsap.to(background, {
        backgroundPosition: "100% center",
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    // Use a native scroll listener for the one-time layout switch.
    // This avoids depending on ScrollTrigger progress/direction while the
    // intro node is being replaced by the transformed layout.
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const movingDown = currentScrollY > lastScrollY + 1;
      lastScrollY = currentScrollY;

      if (!movingDown || transitionFiredRef.current) return;

      const introTop = intro.getBoundingClientRect().top;
      const activationLine = window.innerHeight * 0.72;

      // Trigger only after the visitor scrolls down far enough for the KPI
      // row to enter the main viewing area.
      if (introTop <= activationLine) {
        transitionFiredRef.current = true;
        window.removeEventListener("scroll", handleScroll);
        setHasTransformed(true);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("scroll", handleScroll);
      ctx.revert();
    };
  }, []);

  const renderKpis = (compact = false) => (
    <div
      className={compact
        ? "grid grid-cols-2 gap-2 sm:grid-cols-1"
        : "grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4"}
      onMouseLeave={clearPreview}
    >
      {impact.map((item, index) => (
        <KpiCard
          key={`${compact ? "rail" : "intro"}-${item.value}`}
          item={item}
          index={index}
          active={activeKpi === index}
          onHover={() => previewKpi(index)}
          onSelect={() => chooseKpi(index)}
          compact={compact}
        />
      ))}
    </div>
  );

  const renderColumns = () => (
    <div className="grid min-w-0 gap-4 xl:grid-cols-2">
      <motion.div
        key="education-column"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: COLUMNS_DELAY }}
        className="journey-column min-w-0 rounded-xl border border-white/10 bg-black/40 p-4 backdrop-blur-md md:p-5"
      >
        <div className="mb-3 flex items-center gap-3">
          <GraduationCap className="h-5 w-5 text-orange-400" />
          <div>
            <Eyebrow>04 / The foundation</Eyebrow>
            <h3 className="text-xl font-bold text-white">Education</h3>
          </div>
        </div>
        <div className="ml-1">
          {education.map((item) => <EducationItem key={item.id} item={item} />)}
        </div>
      </motion.div>

      <motion.div
        key="experience-column"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: COLUMNS_DELAY + 0.1 }}
        className="journey-column min-w-0 rounded-xl border border-white/10 bg-black/40 p-4 backdrop-blur-md md:p-5"
      >
        <div className="mb-3 flex items-center gap-3">
          <Briefcase className="h-5 w-5 text-orange-400" />
          <div>
            <Eyebrow>05 / The experience</Eyebrow>
            <h3 className="text-xl font-bold text-white">Experience</h3>
          </div>
        </div>
        <div className="ml-1">
          {experience.map((item, index) => {
            const highlighted =
              (activeKpi === 0 && item.id === "current-role") ||
              (activeKpi === 1 && item.id !== "current-role") ||
              (activeKpi >= 2 && item.id === "current-role");
            return (
              <ExperienceItem
                key={item.id}
                item={item}
                index={index}
                highlighted={highlighted}
              />
            );
          })}
        </div>
      </motion.div>
    </div>
  );

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative isolate bg-[#090909] text-gray-200"
    >
      <div
        ref={backgroundRef}
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}images/education-bg.png)`,
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
        }}
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[#090909]/85" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:72px_72px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-12 pt-20 md:px-10 md:pb-16 md:pt-24">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-7 max-w-3xl"
        >
          <Eyebrow>02 / The journey</Eyebrow>
          <h2 className="text-4xl font-bold leading-[1.08] tracking-tight text-white md:text-6xl">
            Education <span className="text-orange-500">&</span> Experience
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-400 md:text-base">
            From engineering foundations to business analysis and delivery ownership — connecting people, processes and technology.
          </p>
        </motion.header>

        <LayoutGroup id="education-kpi-transition">
        {/* popLayout: the outgoing row is lifted out of the flow at once, so the
            new layout doesn't wait for it and nothing jumps when it leaves. */}
        <AnimatePresence initial={false} mode="popLayout">
          {!hasTransformed ? (
            <motion.div
              key="horizontal-kpis"
              initial={{ opacity: 1 }}
              // Opacity only: a transform on this parent would skew the
              // starting point the cards morph from.
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="relative"
            >
              {/* introKpisRef lives on an inner div: in framer-motion 10.x,
                  popLayout overwrites the ref of its direct child, which left
                  the scroll trigger with no element and the section never
                  switched to the rail layout. */}
              <div ref={introKpisRef}>
              <div className="mb-3 flex flex-col justify-between gap-2 md:flex-row md:items-end">
                <div>
                  <Eyebrow>03 / Beyond the job title</Eyebrow>
                  <h3 className="text-xl font-bold text-white md:text-2xl">The scale behind the journey.</h3>
                </div>
                <p className="max-w-sm text-xs text-gray-500">Hover or select a metric to explore the work behind it.</p>
              </div>
              {renderKpis(false)}
              <div className="mt-3 text-[10px] uppercase tracking-[0.2em] text-gray-600">
                Scroll to explore <span className="ml-1 text-orange-500">↓</span>
              </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="vertical-rail-layout"
              // No fade on this wrapper: it would hide the cards while they
              // travel. The rail labels and the columns fade in on their own.
              className="grid min-w-0 items-start gap-4 lg:grid-cols-[150px_minmax(0,1fr)] xl:grid-cols-[165px_minmax(0,1fr)]"
            >
              <aside className="lg:sticky lg:top-24">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: COLUMNS_DELAY }}
                  className="mb-2 hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-orange-400 lg:block"
                >
                  Explore impact
                </motion.div>
                {renderKpis(true)}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: COLUMNS_DELAY }}
                  className="mt-2 hidden text-[9px] leading-relaxed text-gray-600 lg:block"
                >
                  Hover to preview · Click to lock
                </motion.p>
              </aside>
              {renderColumns()}
            </motion.div>
          )}
        </AnimatePresence>
        </LayoutGroup>

        {hasTransformed && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: COLUMNS_DELAY + 0.3 }}
            className="mt-3 text-[10px] leading-relaxed text-gray-600"
          >
            Client engagements and delivery metrics are presented in aggregate to respect confidentiality.
          </motion.p>
        )}
      </div>
    </section>
  );
}
