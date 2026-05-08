import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ArrowRightLeft,
  BookOpen,
  BriefcaseBusiness,
  Globe,
  GraduationCap,
  HeartPulse,
  Languages,
  Plane,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

export type Metric = {
  value: number;
  suffix: string;
  label: string;
};

export type Program = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Education Programs", href: "/education-programs" },
  { label: "Medical Tourism", href: "/medical-tourism" },
  { label: "Impact Stories", href: "/impact-stories" },
  { label: "Blog", href: "/blog" },
  { label: "Donate", href: "/donate" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "Contact", href: "/contact" },
];

export const trustMetrics: Metric[] = [
  { value: 12500, suffix: "+", label: "Students Supported" },
  { value: 4800, suffix: "+", label: "Patients Assisted" },
  { value: 160, suffix: "+", label: "Partner Institutions" },
  { value: 28, suffix: "", label: "Countries Reached" },
];

export const educationPrograms: Program[] = [
  {
    title: "Study Abroad Assistance",
    description:
      "End-to-end counseling for students pursuing global education opportunities.",
    icon: Globe,
  },
  {
    title: "Scholarships",
    description:
      "Need-based and merit grants that reduce financial barriers for deserving learners.",
    icon: GraduationCap,
  },
  {
    title: "Career Guidance",
    description:
      "Mentorship, profiling, and admissions strategy built around each student journey.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Language Training",
    description:
      "Academic language coaching and test preparation for international mobility.",
    icon: Languages,
  },
  {
    title: "Skill Development",
    description:
      "Industry-aligned skills in healthcare, technology, and professional communication.",
    icon: BookOpen,
  },
  {
    title: "International Mobility",
    description:
      "Visa, onboarding, and transition support for students and families abroad.",
    icon: Plane,
  },
];

export const medicalPillars: Program[] = [
  {
    title: "Affordable Healthcare Access",
    description:
      "Trusted pathways to high-quality and cost-effective treatment in India.",
    icon: HeartPulse,
  },
  {
    title: "International Patient Support",
    description:
      "Multilingual assistance from pre-arrival consultation to post-care follow-up.",
    icon: Stethoscope,
  },
  {
    title: "Hospital Partnership Network",
    description:
      "Curated collaborations with reputed hospitals and specialty centers.",
    icon: ShieldCheck,
  },
  {
    title: "Visa & Travel Guidance",
    description:
      "Medical visa coordination, travel planning, accommodation, and logistics.",
    icon: ArrowRightLeft,
  },
];

export const impactStories = [
  {
    quote:
      "The foundation supported my scholarship, visa process, and mentorship. I am now pursuing data science in the UK with confidence.",
    name: "Niharika R.",
    role: "Scholarship Beneficiary",
  },
  {
    quote:
      "Our family traveled from Kenya for cardiac care. Every step was coordinated compassionately, from airport pickup to recovery support.",
    name: "Daniel O.",
    role: "International Patient Family",
  },
  {
    quote:
      "Amaravati Foundation helped us launch rural health camps that screened over 3,000 people in three districts.",
    name: "Dr. Pranav Menon",
    role: "Healthcare Partner",
  },
];

export const partnerLogos = [
  "Global Health Connect",
  "EduBridge International",
  "CarePoint Hospitals",
  "ScholarNet Alliance",
  "Future Skills Forum",
  "Rural Impact Coalition",
];

export const blogPosts = [
  {
    title: "Affordable Healthcare in India: A Global Patient Guide",
    excerpt:
      "How international families can access accredited hospitals, specialist care, and transparent treatment pathways.",
    category: "Healthcare Access",
    date: "March 14, 2026",
  },
  {
    title: "Scholarships for International Students: What Matters Most",
    excerpt:
      "A practical framework for shortlisting scholarship opportunities and crafting a compelling profile.",
    category: "Education",
    date: "February 21, 2026",
  },
  {
    title: "Medical Tourism in 2026: Quality, Cost, and Continuity of Care",
    excerpt:
      "The trends shaping patient decisions and how trust, outcomes, and affordability intersect.",
    category: "Medical Tourism",
    date: "January 30, 2026",
  },
  {
    title: "From Rural Classroom to Global University: A Student Story",
    excerpt:
      "An impact narrative on mentorship, donor support, and long-term educational mobility.",
    category: "Impact Story",
    date: "January 10, 2026",
  },
];

export const donationTiers = [
  {
    amount: "₹5,000",
    impact: "Funds diagnostic screenings for 10 rural patients.",
  },
  {
    amount: "₹15,000",
    impact: "Supports one student with admissions and language preparation.",
  },
  {
    amount: "₹50,000",
    impact: "Sponsors treatment logistics for an international patient family.",
  },
  {
    amount: "₹1,00,000",
    impact: "Enables a full scholarship and mentorship cycle for one student.",
  },
];

export const whyDonatePoints = [
  {
    title: "Transparent Stewardship",
    description:
      "Regular impact updates, financial accountability, and measurable outcomes.",
    icon: ShieldCheck,
  },
  {
    title: "Human-Centered Programs",
    description:
      "Each contribution directly supports students, patients, and vulnerable communities.",
    icon: Activity,
  },
  {
    title: "Scalable Social Impact",
    description:
      "Cross-sector partnerships multiply the effect of every donation and CSR initiative.",
    icon: Globe,
  },
];
