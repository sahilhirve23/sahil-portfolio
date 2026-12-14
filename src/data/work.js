// Content for the "Research & Product Work" section (components/Projects.jsx).
//
// Source: publications-and-projects-sahil-hirve.md (Dec 2026) plus the projects
// already on the old version of this section. Facts are taken from those notes
// only; nothing here is estimated.
//
// Fields
//   onLinkedIn  true  -> shown up front (the item is on the LinkedIn profile)
//               false -> revealed by "Show all"
//   pitch       the one-line sell
//   why         why it matters (optional)
//   metrics     [{ value, label }] (optional); the first three are shown on cards
//   sections    the detail-panel breakdown (optional)
//   links       [{ label, href }] (optional), shown in the detail panel
//   tags/tech   chips (optional)
//
// To add a paper: add an object to RESEARCH. The first entry is the featured one.

import {
  BarChart3,
  Car,
  Code,
  Cpu,
  Eye,
  Globe,
  ShieldCheck,
  Trophy,
} from "lucide-react";

export const RESEARCH = [
  {
    id: "multimodal-person-search",
    onLinkedIn: true,
    status: "Published",
    venue: "Scientific Reports · Nature Portfolio · 2026",
    title: "An End-to-End Multi-Modal Pipeline for Person Search in Unconstrained CCTV Environments",
    pitch: "Find a person in CCTV even when their clothes, pose or the crowd get in the way.",
    why: "Single-cue re-identification breaks under occlusion, pose changes and look-alike clothing. Fusing appearance, face and gait into one identity makes the search hold up in real footage.",
    metrics: [
      { value: "3", label: "fused modalities" },
      { value: "1,408-D", label: "identity descriptor" },
      { value: "Vol. 16", label: "Scientific Reports" },
    ],
    tags: ["OSNet", "MTCNN + FaceNet", "GaitSet", "Multi-modal fusion"],
    sections: [
      {
        header: "The problem",
        content:
          "Person search in unconstrained CCTV is unreliable when it depends on appearance alone: occlusion, changing pose and people in similar clothing all cause mismatches.",
      },
      {
        header: "The approach",
        content:
          "Three feature streams: global appearance (OSNet), facial biometrics (MTCNN + FaceNet) and gait (GaitSet). They are fused at feature level into a 1,408-dimensional identity descriptor. MTCNN gates face alignment, so faces contribute only when they are usable.",
      },
      {
        header: "The contribution",
        content:
          "MTCNN-gated face alignment, multi-modal feature-level fusion, and better robustness in hard CCTV conditions: occlusion, pose changes and similar clothing.",
      },
      {
        header: "Authors",
        content:
          "Swati Shinde, Sahil Hirve, Tushar Badlani, Shashank Dudhane, Saurabh Dhakite, Lubna A. Gabralla, Tanupriya Choudhury and Minakshi.",
      },
    ],
    links: [
      { label: "Read the paper", href: "https://www.nature.com/articles/s41598-026-69393-7" },
      { label: "DOI", href: "https://doi.org/10.1038/s41598-026-69393-7" },
      { label: "Code", href: "https://github.com/tushar-badlani/Project" },
    ],
  },
  {
    id: "realtime-reid",
    onLinkedIn: true,
    status: "Published",
    venue: "IEEE ICESST 2026",
    title: "Real-Time Person Re-Identification in CCTV Using YOLOv8, ByteTrack and OSNet",
    pitch: "Find one person across a whole CCTV network, at video speed.",
    why: "Turns hours of manual footage review into a single query: detect, track and match a person across cameras that never overlap.",
    metrics: [
      { value: "95.2%", label: "Rank-1 · Market-1501" },
      { value: "89.1%", label: "mAP · Market-1501" },
      { value: "38.6 FPS", label: "detect + track" },
      { value: "71.5%", label: "IDF1 · MOT17" },
      { value: "61.3%", label: "MOTA · MOT17" },
      { value: "9.5 ms", label: "embedding per crop" },
    ],
    tags: ["YOLOv8n", "ByteTrack", "OSNet-x1.0", "PyTorch"],
    sections: [
      {
        header: "The problem",
        content:
          "Following an individual across non-overlapping CCTV views is slow, manual work, and detection, tracking and re-identification usually live in separate tools.",
      },
      {
        header: "The approach",
        content:
          "A two-pass pipeline. Pass 1: YOLOv8n detects people and ByteTrack links them into tracks. Pass 2: OSNet-x1.0 extracts appearance embeddings per track, matched to the query identity by cosine similarity.",
      },
      {
        header: "The results",
        content:
          "Detection + tracking: 61.3% MOTA and 71.5% IDF1 on MOT17 at 38.6 FPS. Re-identification: 89.1% mAP and 95.2% Rank-1 on Market-1501, at 9.5 ms feature extraction per crop.",
      },
    ],
    links: [
      { label: "IEEE Xplore", href: "https://ieeexplore.ieee.org/document/11582899" },
      { label: "DOI", href: "https://doi.org/10.1109/ICESST69086.2026.11582899" },
    ],
  },
  {
    id: "text-inpainting",
    onLinkedIn: true,
    status: "Published",
    venue: "IEEE ICCUBEA 2025",
    links: [
      { label: "IEEE Xplore", href: "https://ieeexplore.ieee.org/document/11284109" },
      { label: "DOI", href: "https://doi.org/10.1109/ICCUBEA65967.2025.11284109" },
    ],
    title: "Enhancing Text-Specific Inpainting Using Diffusion Models and OCR",
    pitch: "Automated redaction that removes the text and leaves no trace of it.",
    why: "OCR finds the text, diffusion rebuilds what was behind it, so sensitive text disappears without manual masking.",
    metrics: [{ value: "OCR × Diffusion", label: "text-aware inpainting" }],
    tags: ["Stable Diffusion", "Tesseract OCR", "Privacy", "GenAI"],
    sections: [
      {
        header: "The problem",
        content:
          "Removing text from images and documents cleanly. Manual masking doesn't scale, and naive removal leaves visible scars in the background.",
      },
      {
        header: "The approach",
        content:
          "1. Text region detection: Tesseract extracts bounding boxes.\n2. Mask generation: a binary mask for each text region.\n3. Diffusion inpainting: Stable Diffusion fills the masked areas from context.",
      },
      {
        header: "The results",
        content:
          "Effective text removal and replacement on simple backgrounds. Complex textures and distorted fonts remain open, which points future work at better pre-processing and fine-tuned diffusion models.",
      },
    ],
  },
  {
    id: "region-aware-restoration",
    onLinkedIn: true,
    status: "Published",
    venue: "IEEE ICNDIA 2026",
    links: [
      { label: "IEEE Xplore", href: "https://ieeexplore.ieee.org/document/11794191" },
      { label: "DOI", href: "https://doi.org/10.1109/ICNDIA68971.2026.11794191" },
    ],
    title: "Region-Aware Image Restoration through Perception-Based Image Quality Evaluator and Diffusion Modeling",
    pitch: "Repair only the damaged parts of an image, and leave the rest untouched.",
    why: "Restoring a whole image risks altering regions that were fine. Detecting degradation first keeps the clean content intact.",
    metrics: [
      { value: "34.5 dB", label: "PSNR · RePaint" },
      { value: "0.842", label: "SSIM · RePaint" },
      { value: "0.098", label: "LPIPS · RePaint" },
      { value: "4.0 s", label: "fastest · LaMa" },
    ],
    tags: ["BRISQUE", "DCT", "Stable Diffusion / SDXL", "LaMa", "RePaint"],
    sections: [
      {
        header: "The problem",
        content:
          "Generative restoration applied to a whole image can change content that was never degraded.",
      },
      {
        header: "The approach",
        content:
          "Degraded regions are detected from several signals: BRISQUE, Laplacian variance, Wiener-filter noise estimation and DCT-based compression-artefact detection. Ensemble voting builds a degradation mask, which morphological refinement cleans up before it guides localised inpainting.",
      },
      {
        header: "Models compared",
        content:
          "Stable Diffusion 2.0, Stable Diffusion XL, LaMa and RePaint. RePaint scored best on quality (34.5 dB PSNR, 0.842 SSIM, 0.098 LPIPS); LaMa was fastest at 4.0 s per image.",
      },
    ],
  },
];

export const PROJECTS = [
  // ---- Up front ----
  {
    id: "military-yolo",
    onLinkedIn: true,
    icon: Eye,
    role: "Computer vision",
    title: "YOLOv8-Based Automated Military Target Recognition",
    pitch: "Real-time recognition of 12 classes of military assets, built for camouflage and low light.",
    metrics: [
      { value: "0.88", label: "mAP" },
      { value: "0.91", label: "precision" },
      { value: "22 FPS", label: "~45 ms / frame" },
    ],
    tech: ["Python", "YOLOv8", "PyTorch", "OpenCV"],
    sections: [
      {
        header: "The approach",
        content:
          "YOLOv8 fine-tuned on a custom ~3,000-image dataset across 12 classes (soldier, tank, aircraft, missile, warship and more) on NVIDIA T4 GPUs.",
      },
      {
        header: "The results",
        content:
          "mAP 0.88, precision 0.91, recall 0.89 at ~45 ms per frame. Outperformed Faster R-CNN (85 ms latency) and standard CNNs (80% accuracy, no localisation).",
      },
    ],
  },
  {
    id: "godrej-bi",
    onLinkedIn: true,
    icon: BarChart3,
    role: "Product build · Enterprise BI",
    title: "Business Dashboard for a Godrej Construction Plant",
    pitch: "One live source of truth that replaced spreadsheet-and-email site tracking.",
    why: "Schedule slips (like a 72-day finish-date variance) surface the moment they happen, not at the next review meeting.",
    metrics: [
      { value: "12", label: "modules" },
      { value: "Real-time", label: "sync" },
      { value: "3", label: "user roles" },
    ],
    tech: ["Next.js 14", "Supabase", "Postgres", "Shadcn UI", "SWR"],
    sections: [
      {
        header: "The problem",
        content:
          "Site monitoring ran on spreadsheets and emails, with no single source of truth for hindrances, drawings, progress or stock.",
      },
      {
        header: "What shipped",
        content:
          "1. Hindrances & inputs: site-level delays with resolution dates.\n2. Drawings & approvals: drawing logs and procurement requests.\n3. Plan vs actual: progress deviations in RCC pouring and spend.\n4. Tower finish dates: planned vs projected variance.\n5. Steel stock: inventory by diameter and consumption in metric tons.",
      },
      {
        header: "Users & architecture",
        content:
          "Separate Admin, Engineer and Contractor interfaces. Next.js 14, Supabase (Postgres with row-level security) and SWR for real-time sync.",
      },
    ],
  },
  {
    id: "hubble-ae",
    onLinkedIn: true,
    icon: Globe,
    role: "Deep learning",
    title: "Autoencoder Compression of Hubble Telescope Images",
    pitch: "Shrinks Hubble imagery without losing the stars and nebulae that matter.",
    why: "Astronomical archives are huge; neural compression cuts storage while keeping the scientific detail.",
    metrics: [{ value: "MSE + SSIM + VGG", label: "composite loss" }],
    tech: ["TensorFlow", "Keras", "Autoencoders"],
    sections: [
      {
        header: "The approach",
        content:
          "A deep autoencoder trained with a composite loss (MSE, SSIM and VGG perceptual loss), preserving pixel accuracy and structure such as stars and nebulae.",
      },
    ],
  },

  // ---- Behind "Show all" ----
  {
    id: "codemind-lms",
    onLinkedIn: false,
    icon: Cpu,
    role: "Product build · EdTech",
    title: "CodeMind LMS Platform",
    pitch: "A Udemy-style learning platform with instructor and student journeys designed end to end.",
    why: "Two very different users, one product: instructors create and price courses while students browse, buy and track progress.",
    metrics: [
      { value: "2", label: "user journeys" },
      { value: "RBAC", label: "access control" },
    ],
    tech: ["MongoDB", "Express", "React", "Node.js", "Redux"],
    sections: [
      {
        header: "The product",
        content: "A learning management system with video courses, quizzes and instructor-student interaction.",
      },
      {
        header: "Key journeys",
        content:
          "• Instructor dashboard: course creation, video uploads and pricing.\n• Student portal: browsing, purchasing and real-time progress tracking.\n• Security: authentication with role-based access control.",
      },
    ],
  },
  {
    id: "ipl-analysis",
    onLinkedIn: false,
    icon: Trophy,
    role: "Data analytics · Sports",
    title: "IPL Match Data Analysis",
    pitch: "Does home advantage really win IPL matches? The data says: barely.",
    why: "Tests a cricket cliché with statistics instead of opinion, using hypothesis tests rather than headline win counts.",
    metrics: [
      { value: "764", label: "matches" },
      { value: "p = 0.26", label: "home vs away" },
      { value: "52.5 / 53.6%", label: "day / night win rate" },
    ],
    tech: ["R", "dplyr", "ggplot2"],
    sections: [
      {
        header: "The questions",
        content: "Do home teams win more often? Does playing by day or by night change the outcome?",
      },
      {
        header: "The findings",
        content:
          "Home vs non-home (Welch t-test): t = 0.645, p = 0.26, not significant. Home–win correlation: 0.024. Day matches: 217, 52.5% win rate; night matches: 547, 53.6% win rate.",
      },
    ],
  },
  {
    id: "forgery",
    onLinkedIn: false,
    icon: ShieldCheck,
    role: "Image forensics",
    title: "Image Forgery Detection",
    pitch: "Spots spliced and edited images from compression traces invisible to the eye.",
    why: "Passive forensics: no watermark or original image needed, only the artefacts that tampering leaves behind.",
    metrics: [
      { value: "ELA + DCT", label: "forensic signals" },
      { value: "CNN", label: "classifier" },
    ],
    tech: ["Python", "OpenCV", "CNN", "CASIA V2", "MICC-F2000"],
    sections: [
      {
        header: "The problem",
        content: "Detecting malicious edits such as splicing, copy-move and retouching in digital images.",
      },
      {
        header: "The approach",
        content:
          "Error Level Analysis and 2D-DCT analysis expose compression anomalies; a CNN then classifies images as authentic or forged. Datasets: CASIA V2 and MICC-F2000.",
      },
    ],
  },
  {
    id: "dc-ev",
    onLinkedIn: false,
    icon: Car,
    role: "Data analytics",
    title: "Washington, D.C. Electric Vehicle Dataset Analysis",
    pitch: "Exploratory analysis of electric-vehicle data for Washington, D.C. (2024).",
  },
  {
    id: "portfolio",
    onLinkedIn: false,
    icon: Code,
    role: "Frontend",
    title: "Personal Portfolio",
    pitch: "This site: a fast, motion-rich portfolio built mobile-first.",
    tech: ["React", "Vite", "Tailwind CSS", "Framer Motion", "GSAP"],
    links: [{ label: "Source", href: "https://github.com/sahilhirve23/sahil-portfolio" }],
  },
];
