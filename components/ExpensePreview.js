"use client"

import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight, RotateCcw, Home, Star, Menu, X, Search, Globe } from "lucide-react"
import styles from "./ChromeBrowser.module.css"

export default function ExpensePreview({ url: initialUrl = "https://xpense-tracking.vercel.app", title = "Expense Tracker" }) {
  const targetUrl = initialUrl + (initialUrl.includes("?") ? "&v=" : "?v=") + Date.now()
  const [url, setUrl] = useState(targetUrl)
  const [inputUrl, setInputUrl] = useState(targetUrl.replace(/^https?:\/\//, ""))
  const [isLoading, setIsLoading] = useState(true)
  const [history, setHistory] = useState([targetUrl])
  const [historyIndex, setHistoryIndex] = useState(0)
  const browserContentRef = useRef(null)
  const iframeRef = useRef(null)

  useEffect(() => {
    if (url.startsWith("https://")) {
      setInputUrl(url.replace("https://", ""))
    } else if (url.startsWith("http://")) {
      setInputUrl(url.replace("http://", ""))
    } else {
      setInputUrl(url)
    }
  }, [url])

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

  const handleUrlSubmit = (e) => {
    e.preventDefault()
    setIsLoading(true)
    let newUrl = inputUrl
    if (!newUrl.startsWith("http://") && !newUrl.startsWith("https://")) {
      newUrl = "https://" + newUrl
    }
    setUrl(newUrl)
    if (newUrl !== history[historyIndex]) {
      const newHistory = history.slice(0, historyIndex + 1)
      newHistory.push(newUrl)
      setHistory(newHistory)
      setHistoryIndex(newHistory.length - 1)
    }
  }

  const goBack = () => {
    if (historyIndex > 0) {
      setIsLoading(true)
      setHistoryIndex(historyIndex - 1)
      setUrl(history[historyIndex - 1])
    }
  }

  const goForward = () => {
    if (historyIndex < history.length - 1) {
      setIsLoading(true)
      setHistoryIndex(historyIndex + 1)
      setUrl(history[historyIndex + 1])
    }
  }

  const reload = () => {
    setIsLoading(true)
    if (iframeRef.current) {
      iframeRef.current.src = iframeRef.current.src
    }
  }

  const goHome = () => {
    setIsLoading(true)
    setUrl(targetUrl)
    const newHistory = history.slice(0, historyIndex + 1)
    newHistory.push(targetUrl)
    setHistory(newHistory)
    setHistoryIndex(newHistory.length - 1)
  }

  const getDomain = (url) => {
    try {
      return new URL(url).hostname
    } catch (e) {
      return url
    }
  }

  const currentDomain = getDomain(url)

  const handleIframeLoad = () => {
    setIsLoading(false)
  }

  return (
    <div className={styles.browser}>
      <div className={styles.toolbar}>
        <div className={styles.tabBar}>
          <div className={styles.tab}>
            <div className={styles.favicon}>
              <Globe size={16} color="#5f6368" />
            </div>
            <span className={styles.tabTitle}>{currentDomain}</span>
            <X size={14} className={styles.closeTab} />
          </div>
          <div className={styles.newTab}>+</div>
        </div>
      </div>

      <div className={styles.addressBar}>
        <div className={styles.navigationButtons}>
          <button className={styles.navButton} onClick={goBack} disabled={historyIndex <= 0}>
            <ArrowLeft size={16} />
          </button>
          <button className={styles.navButton} onClick={goForward} disabled={historyIndex >= history.length - 1}>
            <ArrowRight size={16} />
          </button>
          <button className={styles.navButton} onClick={reload}>
            <RotateCcw size={16} />
          </button>
        </div>

        <form onSubmit={handleUrlSubmit} className={styles.urlForm}>
          <div className={styles.urlBar}>
            <Search size={14} className={styles.searchIcon} />
            <input
              type="text"
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              className={styles.urlInput}
            />
          </div>
        </form>

        <div className={styles.browserActions}>
          <button className={styles.actionButton}>
            <Star size={16} />
          </button>
          <button className={styles.actionButton} onClick={goHome}>
            <Home size={16} />
          </button>
          <button className={styles.actionButton}>
            <Menu size={16} />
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
            src={url}
            className={styles.iframe}
            onLoad={handleIframeLoad}
            title={title}
            sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
            scrolling="yes"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  )
}