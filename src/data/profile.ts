import type { LucideIcon } from "lucide-react";
import {
  Code2, Puzzle, BrainCircuit, GraduationCap, Users, Trophy, Rocket, FlaskConical,
  FileCheck2, Globe2, Award, Crown, Megaphone, HandHeart,
} from "lucide-react";

export const profile = {
  name: "Sadia Zaman",
  designation: "Full-Stack Developer",
  label: "CSE Student · Aspiring Software Engineer",
  headline: "Building thoughtful digital experiences through code.",
  intro:
    "Final-year Computer Science student who enjoys turning ideas into working web applications — from database to interface — and solving problems along the way.",
  roles: ["Full-Stack Developer", "Software Engineer", "AI Research Enthusiast", "Campus Leader"],
  email: "sadiazaman485@gmail.com",
  location: "Dhaka, Bangladesh",
  github: "https://github.com/sadiashova",
  linkedin: "https://www.linkedin.com/in/sadia-zaman-b5861b2ba/",
  about:
    "I'm Sadia Zaman, a final-year Computer Science and Engineering student at Manarat International University, Bangladesh. I'm passionate about full-stack development, software engineering, and creating useful digital products. Alongside building web applications, I'm exploring Artificial Intelligence and Large Language Models through academic research. I enjoy leading and organizing — as a Campus Ambassador for Programming Hero and a volunteer at HeroUnion — and I love programming competitions, hackathons, workshops, and opportunities to learn, collaborate, and solve real-world problems.",
};

/**
 * RESUME: add your PDF to /public (e.g. public/sadia-zaman-resume.pdf)
 * and set this to "/sadia-zaman-resume.pdf". While empty, resume buttons
 * render as disabled "coming soon" buttons instead of a broken link.
 */
export const RESUME_URL = "/Sadia_Zaman_Full-stack-developer_Resume.pdf";

export const highlights: { icon: LucideIcon; label: string }[] = [
  { icon: Code2, label: "Software Development" },
  { icon: Puzzle, label: "Problem-Solving" },
  { icon: Crown, label: "Leadership" },
  { icon: BrainCircuit, label: "AI and LLM Research" },
  { icon: GraduationCap, label: "Academic Growth" },
  { icon: Users, label: "Collaboration & Continuous Learning" },
];

/** Only technologies verified in Sadia's project repositories. Add more as confirmed. */
export const skillGroups: { title: string; items: string[] }[] = [
  { title: "Frontend Development", items: ["HTML", "CSS", "Tailwind CSS", "React", "Next.js", "Chart.js", "Recharts"] },
  { title: "Backend Development", items: ["Node.js", "Express", "REST APIs", "JWT Auth", "Firebase Auth"] },
  { title: "Programming Languages", items: ["JavaScript", "TypeScript", "C++ (Arduino)"] },
  { title: "Databases", items: ["MongoDB", "Mongoose", "Prisma", "SQLite"] },
  { title: "Developer Tools", items: ["Git", "GitHub", "Vercel", "Netlify"] },
  { title: "AI and Research", items: ["Large Language Models", "AI Research"] },
];

export const education = [
  {
    school: "Manarat International University",
    degree: "BSc in Computer Science and Engineering",
    status: "Final Year",
    graduation: "Expected April 2027",
    location: "Bangladesh",
  },
  {
    school: "Jahangirnagar University School & College",
    degree: "Higher Secondary Certificate (HSC) — Science",
    status: "Completed",
    graduation: "2022",
    location: "Bangladesh",
  },
];

export type TimelineItem = {
  icon: LucideIcon;
  kind: string;
  title: string;
  detail: string;
  badge?: string;
};

/** Edit titles/dates here once verified. */
export const timeline: TimelineItem[] = [
  {
    icon: FlaskConical,
    kind: "Undergraduate Thesis",
    title: "Designing Knowledge-Augmented Bangla Domain-specific Question Answering Systems using Large Language Model",
    detail: "Undergraduate thesis research on domain-specific question answering systems for the Bangla language augmented with external knowledge representations and LLMs.",
    badge: "Thesis · Ongoing",
  },
  {
    icon: Globe2,
    kind: "Research Presentation",
    title: "Abstract Accepted — 13th SBAC 2026, Thailand",
    detail: "“Bridging the Youth Skill–Employment Gap Through AI-Based Skill Matching and Personalized Learning Recommendations” accepted for presentation at the 13th Social Business Academia Conference.",
    badge: "SBAC 2026",
  },
  {
    icon: FileCheck2,
    kind: "Research Presentation",
    title: "Abstract Accepted (Oral) — ISRC 2026, Dhaka University",
    detail: "“Interpretable Deep Learning Framework for Low-Resource Code-Mixed Bengali Cyberbullying Detection Using Explainable AI” accepted for oral presentation in Track 1: CS, AI & Data Science.",
    badge: "ISRC 2026",
  },
  {
    icon: Megaphone,
    kind: "Leadership",
    title: "Campus Ambassador — Programming Hero",
    detail: "Represented Programming Hero on campus (March 2025 – October 2025), driving community initiatives and connecting fellow students with technical learning opportunities.",
    badge: "Ambassador",
  },
  {
    icon: HandHeart,
    kind: "Volunteering & Event Operations",
    title: "Lead of Guest Hospitality — HeroUnion 1.0 & 2.0",
    detail: "Led guest hospitality operations for NOVA Team at HeroUnion 1.0 (450+ participants across 64 districts) and coordinated reception management at HeroUnion 2.0 at IUB (800+ attendees).",
    badge: "Lead Volunteer",
  },
  {
    icon: Trophy,
    kind: "Programming Contest",
    title: "4th Place — Team Pixel Jesters",
    detail: "Programming contest organized by the Programming Club, Manarat International University.",
    badge: "4th place",
  },
  {
    icon: Rocket,
    kind: "AI Hackathon",
    title: "Phase 2 Qualifier — Team AI4U",
    detail: "Advanced to the second qualifying stage of the AI4U AI Hackathon.",
    badge: "Phase 2",
  },
  {
    icon: Award,
    kind: "Workshops & Certifications",
    title: "Technical Workshops & Continuous Learning",
    detail: "Participated in hands-on workshops in web development, machine learning, and cloud deployment, earning competitive certificates.",
  },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;
