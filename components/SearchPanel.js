"use client"

import { useEffect, useRef, useState } from "react"
import { Search, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { searchIndex } from "@/data/searchIndex"
import styles from "./SearchPanel.module.css"

const CATEGORY_ORDER = ["Apps", "Projects", "Skills", "Contact", "Education"]

/**
 * SearchPanel — Windows-style search overlay that floats above the taskbar.
 *
 * Props:
 *   open       : boolean — whether the panel is visible
 *   onClose    : () => void — called when the user dismisses the panel
 *   openWindow : (app) => void — opens a portfolio window
 */
export default function SearchPanel({ open, onClose, openWindow }) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState([])
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)

  // Focus input whenever panel opens
  useEffect(() => {
    if (open) {
      setQuery("")
      setResults([])
      setActiveIndex(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open])

  // Re-run search on every keystroke
  useEffect(() => {
    setResults(searchIndex(query))
    setActiveIndex(0)
  }, [query])

  // Group results by category, preserving CATEGORY_ORDER
  const grouped = CATEGORY_ORDER.reduce((acc, cat) => {
    const items = results.filter((r) => r.category === cat)
    if (items.length) acc.push({ category: cat, items })
    return acc
  }, [])

  // Flat list for keyboard navigation
  const flat = results

  const handleSelect = (entry) => {
    if (entry?.action?.type === "open" && entry.action.app) {
      openWindow(entry.action.app)
    }
    onClose()
  }

  const handleKeyDown = (e) => {
    if (e.key === "Escape") { onClose(); return }
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setActiveIndex((i) => Math.min(i + 1, flat.length - 1))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActiveIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === "Enter" && flat[activeIndex]) {
      handleSelect(flat[activeIndex])
    }
  }

  // Close on click outside
  const panelRef = useRef(null)
  useEffect(() => {
    if (!open) return
    const handler = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        onClose()
      }
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          className={styles.panel}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* ── Search input ── */}
          <div className={styles.inputRow}>
            <Search size={16} className={styles.inputIcon} />
            <input
              ref={inputRef}
              className={styles.input}
              type="text"
              placeholder="Type here to search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              spellCheck={false}
            />
            {query && (
              <button
                className={styles.clearBtn}
                onClick={() => { setQuery(""); inputRef.current?.focus() }}
                tabIndex={-1}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* ── Results ── */}
          <div className={styles.results}>
            {!query && (
              <div className={styles.emptyHint}>
                <Search size={28} className={styles.emptyIcon} />
                <p>Search apps, projects, skills, contact, and more</p>
              </div>
            )}

            {query && results.length === 0 && (
              <div className={styles.noResults}>
                <p>No results for <strong>&ldquo;{query}&rdquo;</strong></p>
              </div>
            )}

            {query && grouped.length > 0 && (() => {
              let globalIdx = 0
              return grouped.map(({ category, items }) => (
                <div key={category} className={styles.group}>
                  <div className={styles.groupLabel}>{category}</div>
                  {items.map((entry) => {
                    const idx = globalIdx++
                    const isActive = idx === activeIndex
                    return (
                      <button
                        key={`${entry.label}-${entry.category}`}
                        className={`${styles.resultItem} ${isActive ? styles.active : ""}`}
                        onClick={() => handleSelect(entry)}
                        onMouseEnter={() => setActiveIndex(idx)}
                        tabIndex={-1}
                      >
                        <span className={styles.resultIcon}>{entry.icon}</span>
                        <span className={styles.resultText}>
                          <span className={styles.resultLabel}>{entry.label}</span>
                          <span className={styles.resultDesc}>{entry.description}</span>
                        </span>
                      </button>
                    )
                  })}
                </div>
              ))
            })()}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
