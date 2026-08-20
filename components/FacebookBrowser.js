"use client"
import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight, RotateCcw, Star, X, Globe, ExternalLink } from "lucide-react"
import styles from "./SocialBrowser.module.css"

const FACEBOOK_URL = "https://web.facebook.com/profile.php?id=61581862737689"

export default function FacebookBrowser() {
  const [isLoading, setIsLoading] = useState(true)
  const browserContentRef = useRef(null)

  // Simulate loading
  setTimeout(() => {
    setIsLoading(false)
  }, 800)

  return (
    <div className={styles.browser} onClick={(e) => e.stopPropagation()}>
      <div className={styles.toolbar}>
        <div className={styles.tabBar}>
          <div className={styles.tab}>
            <div className={styles.favicon}>
              <img src="/facebook-logo.png" alt="Facebook" width={16} height={16} />
            </div>
            <span className={styles.tabTitle}>Facebook - Tristan Namingit</span>
            <X size={14} className={styles.closeTab} onClick={(e) => e.stopPropagation()} />
          </div>
        </div>
      </div>

      <div className={styles.addressBar}>
        <div className={styles.navigationButtons}>
          <button className={styles.navButton}>
            <ArrowLeft size={16} />
          </button>
          <button className={styles.navButton}>
            <ArrowRight size={16} />
          </button>
          <button className={styles.navButton}>
            <RotateCcw size={16} />
          </button>
        </div>

        <div className={styles.urlBar}>
          <Globe size={14} className={styles.urlIcon} />
          <span className={styles.urlText}>web.facebook.com/profile</span>
        </div>

        <div className={styles.browserActions}>
          <button className={styles.actionButton}>
            <Star size={16} />
          </button>
        </div>
      </div>

      <div ref={browserContentRef} className={styles.browserContent}>
        {isLoading ? (
          <div className={styles.loadingIndicator}>
            <motion.div
              className={styles.loadingBar}
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5 }}
            />
          </div>
        ) : (
          <div className={styles.externalSitePrompt}>
            <div className={styles.externalSiteIcon}>
              <svg height="68" viewBox="0 0 36 36" width="68">
                <path
                  fill="#1877F2"
                  d="M36 18c0-9.94-8.06-18-18-18S0 8.06 0 18c0 8.98 6.58 16.43 15.19 17.79V23.2h-4.57V18h4.57v-3.97c0-4.51 2.69-7 6.79-7 1.97 0 4.02.35 4.02.35v4.43h-2.27c-2.23 0-2.93 1.39-2.93 2.81V18h4.99l-.8 5.2h-4.19v12.59C29.42 34.43 36 26.98 36 18z"
                ></path>
              </svg>
            </div>
            <h2 className={styles.externalSiteTitle}>Facebook Profile</h2>
            <p className={styles.externalSiteDescription}>
              Due to security restrictions, Facebook cannot be displayed in this window.
            </p>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.externalSiteButton}
            >
              <ExternalLink size={16} className={styles.externalLinkIcon} />
              Open Facebook Profile
            </a>
          </div>
        )}
      </div>
    </div>
  )
}