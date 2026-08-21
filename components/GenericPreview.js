"use client"

import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight, RotateCcw, Home, Star, Menu, X, Search, Globe } from "lucide-react"
import styles from "./ChromeBrowser.module.css"

export default function GenericPreview({ url, name }) {
  const [currentUrl, setCurrentUrl] = useState(url || "")
  const [inputUrl, setInputUrl] = useState(url ? url.replace(/^https?:\/\//, "") : "")
  const [isLoading, setIsLoading] = useState(true)
  const browserContentRef = useRef(null)
  const iframeRef = useRef(null)

  useEffect(() => {
    const handleWheel = (e) => {
      e.stopPropagation()
    }
    const browserContent = browserContentRef.current
    if (browserContent) {
      browserContent.addEventListener("wheel", handleWheel, { passive: true })
    }
    return () => {
      if (browserContent) {
        browserContent.removeEventListener("wheel", handleWheel)
      }
    }
  }, [])

  const reload = () => {
    setIsLoading(true)
    if (iframeRef.current) {
      iframeRef.current.src = iframeRef.current.src
    }
  }

  const handleIframeLoad = () => {
    setIsLoading(false)
  }

  const getDomain = (u) => {
    try { return new URL(u).hostname } catch { return u }
  }

  return (
    <div className={styles.browser}>
      <div className={styles.toolbar}>
        <div className={styles.tabBar}>
          <div className={styles.tab}>
            <div className={styles.favicon}>
              <Globe size={16} color="#5f6368" />
            </div>
            <span className={styles.tabTitle}>{name || getDomain(currentUrl)}</span>
            <X size={14} className={styles.closeTab} />
          </div>
          <div className={styles.newTab}>+</div>
        </div>
      </div>

      <div className={styles.addressBar}>
        <div className={styles.navigationButtons}>
          <button className={styles.navButton} onClick={reload}>
            <RotateCcw size={16} />
          </button>
        </div>
        <div className={styles.urlForm}>
          <div className={styles.urlBar}>
            <Search size={14} className={styles.searchIcon} />
            <span className={styles.urlInput}>{inputUrl}</span>
          </div>
        </div>
        <div className={styles.browserActions}>
          <button className={styles.actionButton}>
            <Star size={16} />
          </button>
        </div>
      </div>

      <div ref={browserContentRef} className={styles.browserContent}>
        {isLoading && (
          <div className={styles.loadingIndicator}>
            <motion.div
              className={styles.loadingBar}
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5 }}
            />
          </div>
        )}
        <div className={styles.iframeWrapper}>
          <iframe
            ref={iframeRef}
            src={currentUrl}
            className={styles.iframe}
            onLoad={handleIframeLoad}
            title={name || "Preview"}
            sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
            scrolling="yes"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  )
}