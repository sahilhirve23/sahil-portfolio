import React, { useState, useRef, useMemo } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  Mic,
  Music,
  Users,
  Waves,
  Flower2,
  Globe,
  Sparkles,
  Compass,
  ClipboardList,
  MessagesSquare,
  CalendarCheck,
  FileCheck2,
  Database,
  FileSpreadsheet,
  PieChart,
  Workflow,
  Brain,
  Eye,
  Bot,
  Code2,
  Layout,
  Flame,
  Trophy,
  Star,
  ExternalLink,
} from "lucide-react";
import SectionTitle from "./SectionTitle.jsx";
import SubHeading from "./SubHeading.jsx";

const EASE = [0.22, 1, 0.36, 1];
const VIEW = { once: true, margin: "-80px" };

// --- Configuration & Data -------------------------------------------------
// Four quadrants of the diamond, ordered around the product-owner profile:
// delivery first, then the data and AI depth that backs it, then engineering.
const SKILL_CATEGORIES = {
  PRODUCT: { label: "Product & Delivery", color: "#f97316", angleStart: 180, angleEnd: 270 }, // Top Left
  DATA: { label: "Data & Analytics", color: "#3b82f6", angleStart: 270, angleEnd: 360 },      // Top Right
  AI: { label: "AI & ML", color: "#8b5cf6", angleStart: 0, angleEnd: 90 },                    // Bottom Right
  ENG: { label: "Engineering", color: "#10b981", angleStart: 90, angleEnd: 180 },             // Bottom Left
};

const SKILLS_DATA = [
  { id: "p1", name: "Requirements", category: "PRODUCT", level: 90, icon: ClipboardList, details: "Gathering, functional specs, change requests" },
  { id: "p2", name: "Stakeholders", category: "PRODUCT", level: 90, icon: MessagesSquare, details: "Client calls, impact assessments, alignment" },
  { id: "p3", name: "Delivery", category: "PRODUCT", level: 85, icon: CalendarCheck, details: "Project coordination, timelines, follow-through" },
  { id: "p4", name: "UAT & Validation", category: "PRODUCT", level: 85, icon: FileCheck2, details: "Business-logic and data validation (ICM)" },
  { id: "d1", name: "SQL", category: "DATA", level: 80, icon: Database, details: "Querying, validation, reconciliation" },
  { id: "d2", name: "Excel", category: "DATA", level: 95, icon: FileSpreadsheet, details: "Microsoft Office Specialist (AIR 5)" },
  { id: "d3", name: "Power BI / Tableau", category: "DATA", level: 85, icon: PieChart, details: "Dashboards, DAX, reporting" },
  { id: "d4", name: "ETL", category: "DATA", level: 75, icon: Workflow, details: "Data pipelines and transformation" },
  { id: "a1", name: "Machine Learning", category: "AI", level: 80, icon: Brain, details: "PyTorch, TensorFlow, Scikit-learn" },
  { id: "a2", name: "Computer Vision", category: "AI", level: 90, icon: Eye, details: "YOLO, diffusion inpainting, OCR" },
  { id: "a3", name: "AI Workflows", category: "AI", level: 85, icon: Bot, details: "20+ reusable AI skills built for the team" },
  { id: "e1", name: "Python", category: "ENG", level: 85, icon: Code2, details: "Data science, ML, automation" },
  { id: "e2", name: "Java / C++", category: "ENG", level: 70, icon: Code2, details: "OOP and DSA foundations" },
  { id: "e3", name: "React / Node", category: "ENG", level: 65, icon: Layout, details: "Full-stack web apps" },
];

const HOBBIES_DATA = [
  { id: "HOB-01", name: "Singing", icon: Mic, desc: "Singing is my soul's language; I simply love to express myself through song." },
  { id: "HOB-02", name: "Instruments", icon: Music, desc: "Playing instruments is how I calm my mind and find my rhythm in chaos." },
  { id: "HOB-03", name: "Event Mgmt", icon: Users, desc: "I absolutely love the thrill of managing the Behind-The-Scenes of any event." },
  { id: "HOB-04", name: "Swimming", icon: Waves, desc: "There is nothing quite like the feeling of diving straight into the water." },
  { id: "HOB-05", name: "Yoga", icon: Flower2, desc: "Yoga has become my daily escape to reset and find my inner balance." },
];

const LANGUAGES_DATA = [
  { name: "English", level: "Professional", code: "EN" },
  { name: "Hindi", level: "Native", code: "HI" },
  { name: "Marathi", level: "Native", code: "MR" },
  { name: "Spanish", level: "Beginner (A2)", code: "ES" },
];

const DUOLINGO = {
  username: "SahilHirve",
  streak: 1095,
  totalXp: 23596,
  league: "Emerald",
  top3Finishes: 7,
  course: "Spanish",
  progress: 68,
};

const MINI_STATS = [
  { value: "4", label: "Published papers" },
  { value: "9", label: "Certifications" },
  { value: "50+", label: "Events managed" },
];

// --- Diamond math ---------------------------------------------------------
const degToRad = (deg) => (deg * Math.PI) / 180;
const getDiamondRadiusAtAngle = (angleDeg, maxRadius) => {
  const a = degToRad(angleDeg);
  return maxRadius / (Math.abs(Math.cos(a)) + Math.abs(Math.sin(a)));
};
const getCoordinates = (angleDeg, value, maxRadius, center) => {
  const a = degToRad(angleDeg);
  const r = (value / 100) * getDiamondRadiusAtAngle(angleDeg, maxRadius);
  return { x: center + r * Math.cos(a), y: center + r * Math.sin(a) };
};

// --- Interactive diamond matrix ------------------------------------------
const CompetencyMatrix = ({ data, activeCategory, setActiveCategory, activeSkill, setActiveSkill }) => {
  const size = 340;
  const center = size / 2;
  const radius = 130;

  const corner = {
    top: { x: center, y: center - radius },
    right: { x: center + radius, y: center },
    bottom: { x: center, y: center + radius },
    left: { x: center - radius, y: center },
  };
  const edges = { 270: ["top", "right"], 0: ["right", "bottom"], 90: ["bottom", "left"], 180: ["left", "top"] };

  const quadrants = useMemo(
    () =>
      Object.entries(SKILL_CATEGORIES).map(([key, cfg]) => {
        const [a, b] = edges[cfg.angleStart].map((k) => corner[k]);
        return { key, pathData: `M ${center} ${center} L ${a.x} ${a.y} L ${b.x} ${b.y} Z`, ...cfg };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [center, radius]
  );

  const skillPoints = useMemo(() => {
    const grouped = {};
    data.forEach((s) => (grouped[s.category] ||= []).push(s));
    return data.map((skill) => {
      const cfg = SKILL_CATEGORIES[skill.category];
      const siblings = grouped[skill.category];
      const step = (cfg.angleEnd - cfg.angleStart) / (siblings.length + 1);
      const angle = cfg.angleStart + step * (siblings.indexOf(skill) + 1);
      return { ...skill, ...getCoordinates(angle, skill.level, radius, center) };
    });
  }, [data, center, radius]);

  const gridPaths = [33, 66, 100].map((p) => {
    const r = (p / 100) * radius;
    return `M ${center} ${center - r} L ${center + r} ${center} L ${center} ${center + r} L ${center - r} ${center} Z`;
  });

  return (
    <div className="flex w-full flex-col-reverse items-center justify-center gap-8 md:flex-row">
      {/* Legend */}
      <div className="flex w-full min-w-[160px] flex-col gap-2 md:w-auto">
        {Object.entries(SKILL_CATEGORIES).map(([key, cat]) => {
          const isActive = activeCategory === key;
          const isDimmed = activeCategory && !isActive;
          const count = data.filter((s) => s.category === key).length;
          return (
            <div
              key={key}
              className="flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 transition-all duration-300"
              style={{
                borderColor: isActive ? cat.color : "rgba(255,255,255,0.06)",
                backgroundColor: isActive ? "rgba(255,255,255,0.04)" : "transparent",
                opacity: isDimmed ? 0.35 : 1,
                transform: isActive ? "translateX(4px)" : "none",
              }}
              onMouseEnter={() => setActiveCategory(key)}
              onMouseLeave={() => setActiveCategory(null)}
            >
              <div className="h-2.5 w-2.5 rotate-45" style={{ backgroundColor: cat.color }} />
              <span className="flex-1 text-xs font-semibold uppercase tracking-wide text-gray-300">{cat.label}</span>
              <span className="font-mono text-[10px] text-gray-500">{count}</span>
            </div>
          );
        })}
      </div>

      {/* Diamond */}
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
          {quadrants.map((quad) => {
            const isActive = activeCategory === quad.key;
            const isDimmed = activeCategory && !isActive;
            return (
              <motion.path
                key={quad.key}
                d={quad.pathData}
                fill={quad.color}
                stroke={quad.color}
                initial={false}
                animate={{
                  scale: isActive ? 1.05 : 1,
                  fillOpacity: isActive ? 0.28 : 0.06,
                  strokeOpacity: isActive ? 1 : 0.4,
                  strokeWidth: isActive ? 2 : 1,
                }}
                transition={{ duration: 0.3 }}
                style={{ transformOrigin: `${center}px ${center}px`, cursor: "pointer", opacity: isDimmed ? 0.3 : 1 }}
                onMouseEnter={() => setActiveCategory(quad.key)}
                onMouseLeave={() => setActiveCategory(null)}
              />
            );
          })}

          {gridPaths.map((path, i) => (
            <path key={i} d={path} fill="none" stroke="#333" strokeDasharray="3 3" strokeWidth="1" className="pointer-events-none" />
          ))}

          {skillPoints.map((point) => {
            const color = SKILL_CATEGORIES[point.category].color;
            const isHovered = activeSkill === point.name;
            const inActiveCat = activeCategory === point.category;
            const isDimmed = (activeSkill && !isHovered) || (activeCategory && !inActiveCat);
            const labelW = Math.max(90, point.name.length * 7 + 20);
            return (
              <g key={point.id}>
                <motion.line
                  x1={center} y1={center} x2={point.x} y2={point.y}
                  stroke={color} strokeWidth="1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isHovered || inActiveCat ? 0.45 : 0 }}
                />
                {isHovered && <circle cx={point.x} cy={point.y} r="12" fill={color} fillOpacity="0.2" className="pointer-events-none" />}
                <motion.circle
                  cx={point.x} cy={point.y}
                  r={isHovered ? 6 : 4}
                  fill={color}
                  stroke="white"
                  strokeWidth={isHovered ? 2 : 0}
                  initial={false}
                  animate={{ scale: isHovered ? 1.4 : inActiveCat ? 1.2 : 1, opacity: isDimmed ? 0.3 : 1 }}
                  style={{ cursor: "pointer" }}
                  onMouseEnter={() => { setActiveSkill(point.name); setActiveCategory(point.category); }}
                  onMouseLeave={() => { setActiveSkill(null); setActiveCategory(null); }}
                />
                <AnimatePresence>
                  {isHovered && (
                    <motion.g
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      style={{ pointerEvents: "none" }}
                    >
                      <rect x={point.x - labelW / 2} y={point.y - 40} width={labelW} height="26" rx="6" fill="#0a0a0a" stroke={color} strokeWidth="1" />
                      <text x={point.x} y={point.y - 23} textAnchor="middle" fill="white" fontSize="11" fontWeight="600">
                        {point.name}
                      </text>
                    </motion.g>
                  )}
                </AnimatePresence>
              </g>
            );
          })}
        </svg>
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-orange-500/60 bg-black" />
      </div>
    </div>
  );
};

// --- Skill row ------------------------------------------------------------
const SkillBar = ({ skill, index, activeCategory, activeSkill, setActiveSkill, setActiveCategory }) => {
  const color = SKILL_CATEGORIES[skill.category].color;
  const isHovered = activeSkill === skill.name;
  const isLit = isHovered || activeCategory === skill.category;
  const isDimmed = (activeCategory && activeCategory !== skill.category) || (activeSkill && !isHovered);
  const Icon = skill.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEW}
      transition={{ duration: 0.5, delay: (index % 8) * 0.04, ease: EASE }}
      className="cursor-pointer rounded-lg border px-3 py-2.5 transition-all duration-300"
      style={{
        borderColor: isLit ? color : "rgba(255,255,255,0.06)",
        backgroundColor: isLit ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.35)",
        opacity: isDimmed ? 0.35 : 1,
      }}
      onMouseEnter={() => { setActiveSkill(skill.name); setActiveCategory(skill.category); }}
      onMouseLeave={() => { setActiveSkill(null); setActiveCategory(null); }}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <Icon className="h-4 w-4 shrink-0 transition-colors" style={{ color: isLit ? color : "#9ca3af" }} />
          <span className="truncate text-sm font-semibold text-gray-200">{skill.name}</span>
        </div>
        <span className="font-mono text-[11px]" style={{ color: isLit ? color : "rgba(249,115,22,0.8)" }}>
          {skill.level}%
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: skill.level / 100 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
          className="h-full w-full origin-left rounded-full"
          style={{ backgroundColor: color, willChange: "transform" }}
        />
      </div>
      <div className="mt-1.5 truncate text-[10px] text-gray-500">{skill.details}</div>
    </motion.div>
  );
};

// --- Extracurriculars -----------------------------------------------------
const HobbyCard = ({ hobby, index }) => {
  const Icon = hobby.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEW}
      transition={{ duration: 0.5, delay: index * 0.06, ease: EASE }}
      className="group relative flex cursor-default flex-col gap-3 overflow-hidden rounded-xl border border-white/10 bg-black/70 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-orange-500/0 to-orange-500/5 opacity-0 transition-opacity group-hover:opacity-100" />
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-orange-500/20 bg-orange-500/10 text-orange-400 transition-colors group-hover:border-orange-500/50">
          <Icon className="h-5 w-5" />
        </span>
        <h4 className="text-base font-bold text-white">{hobby.name}</h4>
      </div>
      <p className="text-xs leading-relaxed text-gray-400">{hobby.desc}</p>
    </motion.div>
  );
};

const LanguageRow = ({ lang, index }) => (
  <motion.div
    initial={{ opacity: 0, x: -10 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={VIEW}
    transition={{ duration: 0.4, delay: index * 0.06, ease: EASE }}
    className="group flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2.5 transition-colors hover:border-orange-500/40"
  >
    <div className="flex items-center gap-3">
      <span className="flex h-8 w-8 items-center justify-center rounded-md border border-white/10 font-mono text-[10px] font-bold text-gray-400 transition-colors group-hover:border-orange-500/40 group-hover:text-orange-400">
        {lang.code}
      </span>
      <span className="text-sm font-semibold text-gray-200">{lang.name}</span>
    </div>
    <span className="text-xs text-orange-400">{lang.level}</span>
  </motion.div>
);

const DuolingoCard = () => {
  const d = DUOLINGO;
  const stats = [
    { icon: <Star className="h-4 w-4 text-yellow-400" />, label: "Total XP", value: d.totalXp.toLocaleString() },
    { icon: <Trophy className="h-4 w-4 text-blue-400" />, label: "League", value: d.league },
    { icon: <span className="text-[11px] font-bold text-purple-400">#3</span>, label: "Top 3", value: d.top3Finishes },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEW}
      transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
      className="relative overflow-hidden rounded-xl border border-[#58cc02]/30 bg-black/70 p-4 transition-colors duration-300 hover:border-[#58cc02]/70"
    >
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(88,204,2,0.18), transparent 70%)" }}
      />
      <div className="relative">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#58cc02]/15 text-2xl">🦉</div>
            <div>
              <div className="text-sm font-bold text-white">Duolingo</div>
              <a
                href={`https://www.duolingo.com/profile/${d.username}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-xs text-gray-400 transition-colors hover:text-[#58cc02]"
              >
                @{d.username}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-1.5 rounded-lg border border-orange-500/30 px-2 py-1">
              <Flame className="h-5 w-5 fill-orange-500 text-orange-500" />
              <span className="font-mono text-xl font-bold text-white">{d.streak.toLocaleString()}</span>
            </div>
            <span className="mt-1 text-[9px] uppercase tracking-wider text-gray-500">Day streak</span>
          </div>
        </div>

        <div className="mb-4 grid grid-cols-3 gap-2">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-1 rounded-lg border border-white/5 bg-white/[0.02] p-2 text-center">
              {s.icon}
              <span className="text-[10px] text-gray-500">{s.label}</span>
              <span className="text-xs font-bold text-white">{s.value}</span>
            </div>
          ))}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-end justify-between text-[10px]">
            <span className="text-gray-500">
              Learning <span className="text-white">{d.course}</span>
            </span>
            <span className="text-[#58cc02]">Level A2</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: d.progress / 100 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: EASE }}
              className="h-full w-full origin-left rounded-full bg-[#58cc02]"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// --- Section --------------------------------------------------------------
const Skills = ({ addToRefs }) => {
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeSkill, setActiveSkill] = useState(null);

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const backgroundX = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  const handleRef = (el) => {
    if (el) {
      containerRef.current = el;
      if (typeof addToRefs === "function") addToRefs(el);
    }
  };

  return (
    <section id="skills" ref={handleRef} className="relative min-h-screen overflow-hidden py-24 selection:bg-orange-500/30">
      <div className="absolute inset-0 -z-50 bg-[#050505]" />
      <div className="pointer-events-none absolute inset-0 -z-40 overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 w-[115%] bg-cover bg-center"
          style={{
            x: backgroundX,
            willChange: "transform",
            backgroundImage: `url(${import.meta.env.BASE_URL}images/skills-bg.svg)`,
          }}
        />
      </div>
      <div className="pointer-events-none absolute inset-0 -z-30 bg-[#090909]/30" />

      <div className="container relative z-10 mx-auto px-4 md:px-10">
        <SectionTitle
          left="Skills"
          right="Interests"
          subtitle="Product delivery backed by hands-on data, AI and engineering depth."
        />

        {/* Skill map + skill list */}
        <SubHeading
          icon={Compass}
          kicker="Toolkit"
          title="What I bring to a product team"
          hint="Hover the diamond, the legend or any skill to cross-reference them."
        />
        <div className="mb-20 mt-8 grid gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEW}
            transition={{ duration: 0.7, ease: EASE }}
            className="relative flex min-h-[460px] flex-col items-center justify-center rounded-xl border border-white/10 bg-black/70 p-6 transition-colors duration-300 hover:border-orange-500/30 lg:col-span-6"
          >
            <div className="absolute left-6 right-6 top-5 flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gray-500">Skill map</span>
              <span className="text-[10px] text-gray-600">{SKILLS_DATA.length} skills · 4 areas</span>
            </div>
            <div className="mt-6 w-full">
              <CompetencyMatrix
                data={SKILLS_DATA}
                activeCategory={activeCategory}
                setActiveCategory={setActiveCategory}
                activeSkill={activeSkill}
                setActiveSkill={setActiveSkill}
              />
            </div>
          </motion.div>

          <div className="flex flex-col lg:col-span-6">
            <div className="grid gap-2.5 sm:grid-cols-2">
              {SKILLS_DATA.map((skill, i) => (
                <SkillBar
                  key={skill.id}
                  skill={skill}
                  index={i}
                  activeCategory={activeCategory}
                  activeSkill={activeSkill}
                  setActiveCategory={setActiveCategory}
                  setActiveSkill={setActiveSkill}
                />
              ))}
            </div>
            <div className="mt-6 grid grid-cols-3 divide-x divide-white/10 rounded-xl border border-white/10 bg-black/70 py-4">
              {MINI_STATS.map((s) => (
                <div key={s.label} className="group cursor-default text-center">
                  <div className="text-2xl font-bold text-white transition-colors group-hover:text-orange-400">{s.value}</div>
                  <div className="text-[10px] uppercase tracking-wider text-gray-500">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hobbies & languages */}
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SubHeading icon={Sparkles} kicker="Off the clock" title="Extracurriculars" hint="What keeps me curious and grounded." />
            <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {HOBBIES_DATA.map((hobby, i) => (
                <HobbyCard key={hobby.id} hobby={hobby} index={i} />
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <SubHeading icon={Globe} kicker="Communication" title="Languages" />
            <div className="mt-6 flex flex-col gap-2 rounded-xl border border-white/10 bg-black/70 p-3">
              {LANGUAGES_DATA.map((lang, i) => (
                <LanguageRow key={lang.code} lang={lang} index={i} />
              ))}
            </div>
            <div className="mt-3">
              <DuolingoCard />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
