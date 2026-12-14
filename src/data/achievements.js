// Content for the "Achievements & Certifications" section (components/Achievements.jsx).
//
// Images live in public/images/achievements/ and are referenced by file name, so
// the site never depends on links that expire. LinkedIn and Instagram image links
// are signed and stop working after a few weeks; that is what broke the
// Best Paper and ACM images.
//
// Fields
//   images  file names in public/images/achievements/ (first one is the cover)
//   source  where the original lives (post or Drive file), shown as "View source"

import { Cpu, FileText, ShieldCheck, Terminal, Trophy, Users, Award } from "lucide-react";

export const AWARDS = [
  {
    id: "best-paper",
    title: "Best Paper Award",
    category: "Research",
    icon: FileText,
    organization: "ICCUBEA 2025",
    year: "2025",
    desc: "Won Best Paper at ICCUBEA 2025 for “Enhancing Text-Specific Inpainting Using Diffusion Models and OCR”, which pairs OCR text localisation with diffusion-based inpainting for automated redaction.",
    stats: [
      { label: "Domain", value: "CV / AI" },
      { label: "Year", value: "2025" },
    ],
    images: ["best-paper-1.webp", "best-paper-2.webp"], // award photo, certificate
    source: "https://www.linkedin.com/posts/sahil-hirve_research-icubeca2025-computervision-activity-7365337940140474368-GpQS",
    sourceLabel: "LinkedIn post",
  },
  {
    id: "acm-chapter",
    title: "Outstanding ACM Chapter Award",
    category: "Leadership",
    icon: Users,
    organization: "ACM India",
    year: "2024",
    desc: "Received under my leadership as Vice President of the PCCOE ACM Student Chapter for exceptional community impact.",
    stats: [
      { label: "Role", value: "Vice President" },
      { label: "Scope", value: "National" },
    ],
    images: ["acm-chapter-award-1.webp"],
    source: "https://www.instagram.com/p/DHOObtnISzW/",
    sourceLabel: "Instagram post",
  },
  {
    id: "acm-winter-school",
    title: "ACM Winter School: Explainable AI",
    category: "Education / AI",
    icon: Cpu,
    organization: "ACM India",
    desc: "Selected for the ACM India Winter School on Explainable AI (XAI), working with modern interpretability frameworks.",
    stats: [
      { label: "Topic", value: "XAI" },
      { label: "Status", value: "Selected" },
    ],
    images: ["acm-winter-school-1.webp", "acm-winter-school-2.webp", "acm-winter-school-3.webp"],
    source: "https://drive.google.com/file/d/17FCz3A2sDbNWxHxuHshA6Z8vu5nW-m27/view",
    sourceLabel: "Google Drive",
  },
  {
    id: "mos-excel",
    title: "Microsoft Office Specialist: Excel",
    category: "Competition",
    icon: Trophy,
    organization: "Microsoft / Sankalp",
    desc: "Secured All India Rank 5 in the Microsoft Office Specialist Championship, demonstrating advanced data-management skill in Excel.",
    stats: [
      { label: "Rank", value: "AIR 5" },
      { label: "Level", value: "National" },
    ],
    images: ["mos-excel.webp"],
    source: "https://drive.google.com/file/d/1IAbsaC1BNA9x95c3lKRLBvFUL9b0Ul4x/view",
    sourceLabel: "Google Drive",
  },
];

export const HIGHLIGHTS = [
  { label: "HackerRank C++", value: "5 Star", sub: "Problem solving", icon: Terminal },
  { label: "National Winner", value: "My India Campaign", sub: "Pilot Pen campaign", icon: Award },
  { label: "ACM Student Chapter", value: "Vice President", sub: "Leadership role", icon: Users },
  { label: "NPTEL Certification", value: "Silver", sub: "Petroleum Data Analytics", icon: ShieldCheck },
];

const drive = (id) => `https://drive.google.com/file/d/${id}/view`;

export const CERTIFICATIONS = [
  { id: "google-da", title: "Google Data Analytics", issuer: "Google", image: "cert-google-data-analytics.webp", source: drive("1oRnZ5FVQsZVejwAKcIc96vizIlH1upV7") },
  { id: "cdac-ai", title: "AI Bootcamp", issuer: "CDAC Pune", image: "cert-cdac-ai-bootcamp.webp", source: drive("1u5ygd_5jMqcV87wRjOnMu4HGPUHDf_L1") },
  { id: "aws-intern", title: "AWS Internship", issuer: "Oytie Ltd / Red Hat", image: "cert-aws-internship.webp", source: drive("1I-9AEEQwFSpxcoOxTF7GyLIRd_lh3bCj") },
  { id: "python-ds", title: "Python for Data Science", issuer: "Udemy / Pierian Data", image: "cert-python-data-science.webp", source: drive("143NKYZEgfO7NjtL-QBjipRC-nBhoIDs_") },
  { id: "spring", title: "Spring Boot & Hibernate", issuer: "Udemy / Chad Darby", image: "cert-spring-hibernate.webp", source: drive("1a-V6qIY2EuNUlhCXlMyTQ0Jytw_Gdt-d") },
  { id: "acm-ws", title: "ACM Winter School", issuer: "ACM India", image: "cert-acm-winter-school.webp", source: drive("1j51cwHlvxZ3fFCSqIxaW9w4V5rGYI05e") },
  { id: "ms-cit", title: "MS-CIT Certification", issuer: "MSBTE", image: "cert-ms-cit.webp", source: drive("1w-LAlBJsf3F__n8cshUEQnjbwS-aNCAx") },
  { id: "aws-fund", title: "AWS Fundamentals", issuer: "Udemy", image: "cert-aws-fundamentals.webp", source: drive("18tsGw2lq2NAhNOKGvcuYuMCaZp64H0_s") },
  { id: "nptel", title: "Petroleum Data Analytics", issuer: "NPTEL", image: "cert-nptel-petroleum.webp", source: drive("19ghWhU2Vv5s0E91kVDpahEbdPMRv9133") },
];
