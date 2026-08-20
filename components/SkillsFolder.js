"use client"
import styles from "./FolderContent.module.css"

export default function SkillsFolder() {
  return (
    <div className={styles.folderContainer}>
      <h1 className={styles.folderTitle}>Skills</h1>

      <div className={styles.skillsGrid}>
        <div className={styles.skillCategory}>
          <h2>Frontend</h2>
          <ul className={styles.skillList}>
            <li>React</li>
            <li>Next.js</li>
            <li>TypeScript</li>
            <li>Tailwind CSS</li>
            <li>Sass</li>
          </ul>
        </div>

        <div className={styles.skillCategory}>
          <h2>Backend</h2>
          <ul className={styles.skillList}>
            <li>Node.js</li>
            <li>Express</li>
            <li>PostgreSQL</li>
            <li>MongoDB</li>
            <li>PHP</li>
          </ul>
        </div>

        <div className={styles.skillCategory}>
          <h2>Tools</h2>
          <ul className={styles.skillList}>
            <li>Git & GitHub</li>
            <li>Docker</li>
            <li>Postman</li>
            <li>Prisma</li>
            <li>Mongoose</li>
          </ul>
        </div>

        <div className={styles.skillCategory}>
          <h2>Other Skills</h2>
          <ul className={styles.skillList}>
            <li>REST APIs</li>
            <li>Responsive Design</li>
            <li>Accessibility</li>
            <li>Component Design</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
