"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import styles from "./DesktopIcon.module.css"

export default function DesktopIcon({ app, isSelected, onClick, onDoubleClick }) {
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    setIsTouch(
      typeof window !== "undefined" &&
        (navigator.maxTouchPoints > 0 || "ontouchstart" in window)
    )
  }, [])

  const handleClick = (e) => {
    if (isTouch) {
      onDoubleClick()
      return
    }
    onClick(e)
  }

  return (
    <motion.div
      className={`${styles.iconContainer} ${isSelected ? styles.selected : ""}`}
      onClick={handleClick}
      onDoubleClick={(e) => {
        e.stopPropagation()
        onDoubleClick()
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className={styles.icon}>{app.icon}</div>
      <div className={styles.label}>{app.name}</div>
    </motion.div>
  )
}
