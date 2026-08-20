import {
  Mail,
  Briefcase,
  User,
  Phone,
  GraduationCap,
  Award,
  Info,
  Github,
  Linkedin,
  Instagram,
} from "lucide-react"

// Desktop icons arranged as two columns: projects/resume/contact | facebook/linkedin/github
export const desktopApps = [
  {
    id: "projects",
    name: "Projects",
    icon: <img src="/folder.png" alt="Projects" width={32} height={32} />,
    initialPath: "Projects",
  },
  {
    id: "resume-pdf",
    name: "Resume",
    icon: <img src="/resume.png" alt="Resume" width={32} height={32} />,
  },
  {
    id: "contact",
    name: "Contact",
    icon: <Phone size={32} color="#0078d7" />,
  },
  {
    id: "facebook",
    name: "Facebook",
    icon: <img src="/facebook-logo.png" alt="Facebook" width={32} height={32} />,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    icon: <Linkedin size={32} color="#0A66C2" />,
  },
  {
    id: "github",
    name: "GitHub",
    icon: <Github size={32} color="#333" />,
  },
]

// Portfolio-related apps for the Start Menu
const portfolioApps = [
  {
    id: "personal-info",
    name: "Personal Info",
    icon: <User size={24} color="#0078d7" />,
  },
  {
    id: "contact",
    name: "Contact",
    icon: <Phone size={24} color="#0078d7" />,
  },
  {
    id: "skills",
    name: "Skills",
    icon: <Briefcase size={24} color="#0078d7" />,
  },
  {
    id: "education",
    name: "Education",
    icon: <GraduationCap size={24} color="#0078d7" />,
  },
  // {
  //   id: "certifications",
  //   name: "Certifications",
  //   icon: <Award size={24} color="#0078d7" />,
  // },
  // {
  //   id: "additional-info",
  //   name: "Additional Info",
  //   icon: <Info size={24} color="#0078d7" />,
  // },
  {
    id: "instagram",
    name: "Instagram",
    icon: <Instagram size={24} color="#E4405F" />,
  },
]

// Essential Windows apps to keep in the Start Menu
const essentialWindowsApps = [
  {
    id: "file-explorer",
    name: "File Explorer",
    icon: <img src="/windows-explorer.png" alt="File Explorer" width={24} height={24} style={{ borderRadius: 4 }} />,
  },
  {
    id: "mail",
    name: "Mail",
    icon: <Mail size={24} color="#0078d7" />,
  },
]

// Combine portfolio apps and essential Windows apps for the Start Menu
export const allApps = [...desktopApps, ...portfolioApps, ...essentialWindowsApps]
