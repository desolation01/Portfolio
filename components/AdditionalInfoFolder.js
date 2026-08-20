"use client"
import styles from "./FolderContent.module.css"

export default function AdditionalInfoFolder() {
  return (
    <div className={styles.folderContainer}>
      <h1 className={styles.folderTitle}>Additional Information</h1>

      <div className={styles.additionalInfo}>
        <div className={styles.infoSection}>
          <h2>Work Experience</h2>
          <div className={styles.workExperience}>
            <h3>Full Stack & Blockchain Development</h3>
            <p className={styles.workDuration}>2022 — Present</p>
            <p className={styles.workDescription}>
              Independent builds, applied experimentation, and practical software delivery.
            </p>
            <ul className={styles.workResponsibilities}>
              <li>Built interfaces, services, and data models as connected product systems.</li>
              <li>Explored decentralized application patterns and contract integration.</li>
              <li>Improved validation, structure, and maintainability across app flows.</li>
              <li>Worked with Git-based iteration and deployment-minded development habits.</li>
            </ul>
          </div>
        </div>

        <div className={styles.infoSection}>
          <h2>Working Style</h2>
          <p className={styles.workDescription}>
            I'm most effective where a project needs both interface judgment and implementation
            follow-through — translating rough ideas into screens with structure, then carrying
            the work through APIs, validation, data flow, and polish instead of stopping at mockups.
          </p>
        </div>

        <div className={styles.infoSection}>
          <h2>Interests</h2>
          <ul className={styles.interestsList}>
            <li>Web Development</li>
            <li>UI/UX Design</li>
            <li>Blockchain</li>
            <li>Open Source</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
