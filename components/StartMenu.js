"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Power, User, X } from "lucide-react"
import styles from "./StartMenu.module.css"
import { allApps } from "@/data/apps"
import { desktopApps } from "@/data/desktopApps"
import { searchIndex } from "@/data/searchIndex"

const CATEGORY_ORDER = ["Apps", "Projects", "Skills", "Contact", "Education"]

export default function StartMenu({ openWindow, onLogout }) {
  const [query, setQuery] = useState("")

  const menuVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 300, damping: 30 },
    },
  }

  const handleAppClick = (e, app) => {
    e.stopPropagation()
    openWindow(app)
  }

  const handleLogout = (e) => {
    e.stopPropagation()
    onLogout()
  }

  const handleResultClick = (e, entry) => {
    e.stopPropagation()
    if (entry?.action?.type === "open" && entry.action.app) {
      openWindow(entry.action.app)
    }
  }

  const results = searchIndex(query)
  const grouped = CATEGORY_ORDER.reduce((acc, cat) => {
    const items = results.filter((r) => r.category === cat)
    if (items.length) acc.push({ category: cat, items })
    return acc
  }, [])

  return (
    <motion.div
      className={styles.startMenu}
      initial="hidden"
      animate="visible"
      variants={menuVariants}
      onClick={(e) => e.stopPropagation()}
    >
      {/* ── Search bar ── */}
      <div className={styles.searchBar}>
        <Search size={16} />
        <input
          type="text"
          placeholder="Type here to search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoComplete="off"
          spellCheck={false}
        />
        {query && (
          <button
            className={styles.clearBtn}
            onClick={() => setQuery("")}
            tabIndex={-1}
            aria-label="Clear"
          >
            <X size={13} />
          </button>
        )}
      </div>

      {/* ── Search results (shown when query is active) ── */}
      <AnimatePresence>
        {query ? (
          <motion.div
            key="search-results"
            className={styles.searchResults}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
          >
            {results.length === 0 && (
              <div className={styles.noResults}>No results for &ldquo;{query}&rdquo;</div>
            )}
            {grouped.map(({ category, items }) => (
              <div key={category} className={styles.resultGroup}>
                <div className={styles.resultGroupLabel}>{category}</div>
                {items.map((entry) => (
                  <motion.button
                    key={`${entry.label}-${entry.category}`}
                    className={styles.resultItem}
                    onClick={(e) => handleResultClick(e, entry)}
                    whileHover={{ backgroundColor: "rgba(255,255,255,0.08)" }}
                  >
                    <span className={styles.resultIcon}>{entry.icon}</span>
                    <span className={styles.resultText}>
                      <span className={styles.resultLabel}>{entry.label}</span>
                      <span className={styles.resultDesc}>{entry.description}</span>
                    </span>
                  </motion.button>
                ))}
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="pinned-apps"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
          >
            {/* ── Pinned apps ── */}
            <div className={styles.pinnedApps}>
              <h3>Pinned</h3>
              <div className={styles.appGrid}>
                {allApps
                  .filter((app) => !desktopApps.some((desktopApp) => desktopApp.id === app.id))
                  .slice(0, 12)
                  .map((app) => (
                    <motion.div
                      key={app.id}
                      className={styles.appTile}
                      onClick={(e) => handleAppClick(e, app)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className={styles.appIcon}>{app.icon}</div>
                      <div className={styles.appName}>{app.name}</div>
                    </motion.div>
                  ))}
              </div>
            </div>

            {/* ── All apps ── */}
            <div className={styles.allApps}>
              <h3>All apps</h3>
              <div className={styles.appList}>
                {allApps.map((app) => (
                  <motion.div
                    key={app.id}
                    className={styles.appListItem}
                    onClick={(e) => handleAppClick(e, app)}
                    whileHover={{ backgroundColor: "#f0f0f0" }}
                  >
                    <div className={styles.appListIcon}>{app.icon}</div>
                    <div className={styles.appListName}>{app.name}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Footer ── */}
      <div className={styles.footer}>
        <div className={styles.userProfile}>
          <User size={24} />
          <span>Tristan Namingit</span>
        </div>
        <button className={styles.powerButton} onClick={handleLogout}>
          <Power size={20} />
        </button>
      </div>
    </motion.div>
  )
}
