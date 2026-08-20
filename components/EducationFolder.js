"use client"
import styles from "./FolderContent.module.css"

export default function EducationFolder() {
  return (
    <div className={styles.folderContainer}>
      <h1 className={styles.folderTitle}>Education</h1>

      <div className={styles.educationItem}>
        <div className={styles.educationHeader}>
          <h2>BS in Information Technology</h2>
          <span className={styles.educationYear}>2022-2026</span>
        </div>
        <p className={styles.educationInstitution}>STI College San Jose del Monte, Bulacan</p>
        <p className={styles.educationHonors}>Cum Laude</p>
      </div>

      <div className={styles.educationItem}>
        <div className={styles.educationHeader}>
          <h2>Senior High School</h2>
          <span className={styles.educationYear}>2020-2022</span>
        </div>
        <p className={styles.educationInstitution}>City of San Jose del Monte National Science High School</p>
        <p className={styles.educationHonors}>With High Honors</p>
      </div>

      <div className={styles.educationItem}>
        <div className={styles.educationHeader}>
          <h2>Junior High School</h2>
          <span className={styles.educationYear}>2017-2020</span>
        </div>
        <p className={styles.educationInstitution}>City of San Jose del Monte National Science High School</p>
        <p className={styles.educationHonors}>With High Honors</p>
      </div>
    </div>
  )
}
