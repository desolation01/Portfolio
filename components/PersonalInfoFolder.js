"use client"
import styles from "./FolderContent.module.css"

export default function PersonalInfoFolder() {
  return (
    <div className={styles.folderContainer}>
      <h1 className={styles.folderTitle}>Personal Information</h1>

      <div className={styles.infoCard}>
        <div className={styles.infoRow}>
          <span className={styles.infoLabel}>Name:</span>
          <span className={styles.infoValue}>Tristan Jeriz T. Namingit</span>
        </div>
        <div className={styles.infoRow}>
          <span className={styles.infoLabel}>Location:</span>
          <span className={styles.infoValue}>San Jose del Monte, Bulacan</span>
        </div>
        <div className={styles.infoRow}>
          <span className={styles.infoLabel}>Status:</span>
          <span className={styles.infoValue}>Open to work</span>
        </div>
        <div className={styles.infoRow}>
          <span className={styles.infoLabel}>Stack:</span>
          <span className={styles.infoValue}>React · Next.js · Node · SQL</span>
        </div>
      </div>
    </div>
  )
}
