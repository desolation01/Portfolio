"use client"
import styles from "./FolderContent.module.css"

export default function CertificationsFolder() {
  return (
    <div className={styles.folderContainer}>
      <h1 className={styles.folderTitle}>Certifications</h1>
      <div className={styles.certificationsList}>
        <div className={styles.certificationItem}>
          <h2>Full Stack Web Development</h2>
          <p className={styles.certificationIssuer}>Self-taught · Hands-on projects</p>
          <p className={styles.certificationDate}>React, Next.js, Node.js, PostgreSQL</p>
        </div>
      </div>
    </div>
  )
}
