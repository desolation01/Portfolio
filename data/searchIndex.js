import {
  User,
  Phone,
  GraduationCap,
  Briefcase,
  Mail,
  Github,
  Linkedin,
  Instagram,
  Folder,
  FileText,
} from "lucide-react"

/**
 * Flat search index — every entry has:
 *   label      : display title in results
 *   description: subtitle / preview text
 *   category   : "Apps" | "Projects" | "Skills" | "Contact" | "Education"
 *   icon       : JSX element
 *   action     : { type: "open", app: <app object> }
 *                Opens a window just like clicking a desktop icon does.
 *
 * Keep this file in sync with the folder components whenever content changes.
 */

// ── Helper — icon shorthand ────────────────────────────────────────────────
const icon = (el) => el

// ── Apps ──────────────────────────────────────────────────────────────────
export const APP_ENTRIES = [
  {
    label: "Personal Info",
    description: "Name, location, status, stack",
    category: "Apps",
    icon: icon(<User size={16} color="#0078d7" />),
    action: {
      type: "open",
      app: { id: "personal-info", name: "Personal Info", icon: <User size={24} color="#0078d7" /> },
    },
  },
  {
    label: "Contact",
    description: "Email, phone, location",
    category: "Apps",
    icon: icon(<Phone size={16} color="#0078d7" />),
    action: {
      type: "open",
      app: { id: "contact", name: "Contact", icon: <Phone size={24} color="#0078d7" /> },
    },
  },
  {
    label: "Skills",
    description: "Frontend, backend, tools",
    category: "Apps",
    icon: icon(<Briefcase size={16} color="#0078d7" />),
    action: {
      type: "open",
      app: { id: "skills", name: "Skills", icon: <Briefcase size={24} color="#0078d7" /> },
    },
  },
  {
    label: "Education",
    description: "Degrees and academic history",
    category: "Apps",
    icon: icon(<GraduationCap size={16} color="#0078d7" />),
    action: {
      type: "open",
      app: { id: "education", name: "Education", icon: <GraduationCap size={24} color="#0078d7" /> },
    },
  },
  {
    label: "Projects",
    description: "Portfolio projects folder",
    category: "Apps",
    icon: icon(<img src="/folder.png" alt="Projects" width={16} height={16} />),
    action: {
      type: "open",
      app: {
        id: "projects",
        name: "Projects",
        icon: <img src="/folder.png" alt="Projects" width={32} height={32} />,
        initialPath: "Projects",
      },
    },
  },
  {
    label: "Resume",
    description: "View PDF resume",
    category: "Apps",
    icon: icon(<img src="/resume.png" alt="Resume" width={16} height={16} />),
    action: {
      type: "open",
      app: {
        id: "resume-pdf",
        name: "Resume",
        icon: <img src="/resume.png" alt="Resume" width={32} height={32} />,
      },
    },
  },
  {
    label: "File Explorer",
    description: "Browse portfolio files",
    category: "Apps",
    icon: icon(<img src="/windows-explorer.png" alt="File Explorer" width={16} height={16} style={{ borderRadius: 3 }} />),
    action: {
      type: "open",
      app: {
        id: "file-explorer",
        name: "File Explorer",
        icon: <img src="/windows-explorer.png" alt="File Explorer" width={24} height={24} style={{ borderRadius: 4 }} />,
      },
    },
  },
  {
    label: "Mail",
    description: "Send me an email",
    category: "Apps",
    icon: icon(<Mail size={16} color="#0078d7" />),
    action: {
      type: "open",
      app: { id: "mail", name: "Mail", icon: <Mail size={24} color="#0078d7" /> },
    },
  },
  {
    label: "GitHub",
    description: "github.com/desolation01",
    category: "Apps",
    icon: icon(<Github size={16} color="#333" />),
    action: {
      type: "open",
      app: { id: "github", name: "GitHub", icon: <Github size={32} color="#333" /> },
    },
  },
  {
    label: "LinkedIn",
    description: "linkedin.com/in/tristannamingit",
    category: "Apps",
    icon: icon(<Linkedin size={16} color="#0A66C2" />),
    action: {
      type: "open",
      app: { id: "linkedin", name: "LinkedIn", icon: <Linkedin size={32} color="#0A66C2" /> },
    },
  },
  {
    label: "Instagram",
    description: "Instagram profile",
    category: "Apps",
    icon: icon(<Instagram size={16} color="#E4405F" />),
    action: {
      type: "open",
      app: { id: "instagram", name: "Instagram", icon: <Instagram size={24} color="#E4405F" /> },
    },
  },
]

// ── Projects ──────────────────────────────────────────────────────────────
export const PROJECT_ENTRIES = [
  {
    label: "Expense Tracker",
    description: "Finance management app with dashboard, daily logging, and sync",
    category: "Projects",
    icon: icon(<Folder size={16} color="#0078d7" />),
    action: {
      type: "open",
      app: {
        id: "projects",
        name: "Projects",
        icon: <img src="/folder.png" alt="Projects" width={32} height={32} />,
        initialPath: "Projects",
      },
    },
  },
  {
    label: "FastHaul Ops",
    description: "Trucking ERP — trips, payroll, diesel distribution, role-based auth",
    category: "Projects",
    icon: icon(<Folder size={16} color="#0078d7" />),
    action: {
      type: "open",
      app: {
        id: "preview-fasthaul-ops",
        name: "FastHaul Ops",
        icon: <img src="/folder.png" alt="Folder" width={32} height={32} />,
        url: "https://trucking-records.vercel.app",
      },
    },
  },
  {
    label: "Snap2Email",
    description: "Screenshot capture and direct email sending tool",
    category: "Projects",
    icon: icon(<Folder size={16} color="#0078d7" />),
    action: {
      type: "open",
      app: {
        id: "preview-snap2email",
        name: "Snap2Email",
        icon: <img src="/folder.png" alt="Folder" width={32} height={32} />,
        url: "https://snap2email.vercel.app",
      },
    },
  },
]

// ── Skills ────────────────────────────────────────────────────────────────
const skillApp = { id: "skills", name: "Skills", icon: <Briefcase size={24} color="#0078d7" /> }

export const SKILL_ENTRIES = [
  // Frontend
  "React", "Next.js", "TypeScript", "Tailwind CSS", "Sass",
  // Backend
  "Node.js", "Express", "PostgreSQL", "MongoDB", "PHP",
  // Tools
  "Git", "GitHub", "Docker", "Postman", "Prisma", "Mongoose",
  // Other
  "REST APIs", "Responsive Design", "Accessibility", "Component Design",
].map((skill) => ({
  label: skill,
  description: "Skill — click to open Skills window",
  category: "Skills",
  icon: icon(<Briefcase size={16} color="#0078d7" />),
  action: { type: "open", app: skillApp },
}))

// ── Contact ───────────────────────────────────────────────────────────────
const contactApp = { id: "contact", name: "Contact", icon: <Phone size={24} color="#0078d7" /> }

export const CONTACT_ENTRIES = [
  {
    label: "tristan.namingit@gmail.com",
    description: "Email address",
    category: "Contact",
    icon: icon(<Mail size={16} color="#0078d7" />),
    action: { type: "open", app: contactApp },
  },
  {
    label: "0956 387 1212",
    description: "Phone number",
    category: "Contact",
    icon: icon(<Phone size={16} color="#0078d7" />),
    action: { type: "open", app: contactApp },
  },
  {
    label: "San Jose del Monte, Bulacan",
    description: "Location",
    category: "Contact",
    icon: icon(<User size={16} color="#0078d7" />),
    action: { type: "open", app: contactApp },
  },
]

// ── Education ─────────────────────────────────────────────────────────────
const educationApp = { id: "education", name: "Education", icon: <GraduationCap size={24} color="#0078d7" /> }

export const EDUCATION_ENTRIES = [
  {
    label: "BS in Information Technology — Cum Laude",
    description: "STI College San Jose del Monte, Bulacan · 2022–2026",
    category: "Education",
    icon: icon(<GraduationCap size={16} color="#0078d7" />),
    action: { type: "open", app: educationApp },
  },
  {
    label: "Senior High School — With High Honors",
    description: "City of SJDM National Science High School · 2020–2022",
    category: "Education",
    icon: icon(<GraduationCap size={16} color="#0078d7" />),
    action: { type: "open", app: educationApp },
  },
  {
    label: "Junior High School — With High Honors",
    description: "City of SJDM National Science High School · 2017–2020",
    category: "Education",
    icon: icon(<GraduationCap size={16} color="#0078d7" />),
    action: { type: "open", app: educationApp },
  },
]

// ── Full index ────────────────────────────────────────────────────────────
export const SEARCH_INDEX = [
  ...APP_ENTRIES,
  ...PROJECT_ENTRIES,
  ...SKILL_ENTRIES,
  ...CONTACT_ENTRIES,
  ...EDUCATION_ENTRIES,
]

/**
 * Filter the search index by a query string.
 * Returns up to `limit` results, grouped by category.
 * Matching is case-insensitive substring on label + description.
 */
export function searchIndex(query, limit = 20) {
  if (!query || !query.trim()) return []
  const q = query.trim().toLowerCase()
  return SEARCH_INDEX.filter(
    (entry) =>
      entry.label.toLowerCase().includes(q) ||
      entry.description.toLowerCase().includes(q) ||
      entry.category.toLowerCase().includes(q)
  ).slice(0, limit)
}
