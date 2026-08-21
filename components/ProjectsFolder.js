"use client"
import { ExternalLink, Eye } from "lucide-react"
import styles from "./FolderContent.module.css"

const PROJECTS = [
  {
    id: "expense-tracker",
    name: "Expense Tracker",
    liveUrl: "https://xpense-tracking.vercel.app",
    previewUrl: "https://xpense-tracking.vercel.app",
    points: [
      "A finance management app built around clarity: daily logging, dashboard summaries, and real synchronization logic instead of static reporting.",
      "Persistent, backend-connected records with a clear reporting flow.",
      "Interactive capture built around repeated use, not one-time demos.",
      "Dashboard structure designed to feel credible as a real product.",
    ],
  },
  {
    id: "fasthaul-ops",
    name: "FastHaul Ops",
    liveUrl: "https://trucking-records.vercel.app",
    previewUrl: "https://trucking-records.vercel.app",
    tech: "React · TypeScript · Supabase",
    points: [
      "A trucking operations ERP covering trip management, diesel distribution, driver payroll, and vehicle maintenance — end-to-end for a real logistics business.",
      "Commission-based payroll with driver/helper profit splits.",
      "Diesel distribution tracking and editable history.",
      "Role-based auth (owner, staff, accountant) with per-owner isolation.",
    ],
  },
  {
    id: "snap2email",
    name: "Snap2Email",
    liveUrl: "https://snap2email.vercel.app",
    previewUrl: "https://snap2email.vercel.app",
    tech: "React · TypeScript · Email API",
    points: [
      "A tool that captures screenshots and sends them directly via email — quick sharing without saving files.",
      "One-click screenshot capture and email composition.",
      "Clean, minimal interface focused on the core task.",
    ],
  },
]

export default function ProjectsFolder({ project, openWindow }) {
  const projects = project ? PROJECTS.filter((p) => p.id === project) : PROJECTS

  return (
    <div className={styles.folderContainer}>
      <h1 className={styles.folderTitle}>{project ? projects[0]?.name : "Projects"}</h1>

      {projects.map((p) => (
        <div className={styles.projectItem} key={p.id}>
          <h2>{p.name}</h2>
          <div className={styles.projectLinks}>
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.projectLink}>
                <ExternalLink size={14} /> Live Demo
              </a>
            )}
            {p.previewUrl && openWindow && (
              <button
                type="button"
                className={styles.projectLink}
                style={{ border: "none", cursor: "pointer", font: "inherit" }}
                onClick={() =>
                  openWindow({
                    id: "preview-" + p.id,
                    name: p.name,
                    icon: <ExternalLink size={16} />,
                    url: p.previewUrl,
                  })
                }
              >
                <Eye size={14} /> Preview
              </button>
            )}
            {p.tech && <span className={styles.projectLink}>{p.tech}</span>}
          </div>
          <ul>
            {p.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}