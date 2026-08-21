"use client"
import { useState } from "react"
import { File, ChevronRight, HardDrive, Download, Users, Github, Linkedin, ComputerIcon as Desktop } from "lucide-react"
import styles from "./FileExplorer.module.css"

export default function FileExplorer({ openWindow, initialPath }) {
  const [currentPath, setCurrentPath] = useState(initialPath || "Documents")

  const handleItemClick = (itemType, itemName) => {
    if (itemType === "folder") {
      const projectApps = {
        "Expense Tracker": {
          id: "expense-tracker",
          name: "Expense Tracker",
          icon: <img src="/folder.png" alt="Folder" width={16} height={16} />,
        },
        "FastHaul Ops": {
          id: "preview-fasthaul-ops",
          name: "FastHaul Ops",
          icon: <img src="/folder.png" alt="Folder" width={16} height={16} />,
          url: "https://trucking-records.vercel.app",
        },
        "Snap2Email": {
          id: "preview-snap2email",
          name: "Snap2Email",
          icon: <img src="/folder.png" alt="Folder" width={16} height={16} />,
          url: "https://snap2email.vercel.app",
        },
      }
      if (projectApps[itemName]) {
        openWindow(projectApps[itemName])
      } else if (itemName === "Projects") {
        // Open the Projects folder in the file explorer
        openWindow({
          id: "projects",
          name: "Projects",
          icon: <img src="/folder.png" alt="Folder" width={16} height={16} />,
          initialPath: "Projects",
        })
      } else {
        // Update the current path when clicking on a folder
        setCurrentPath(itemName)
      }
    } else if (itemType === "file" && itemName === "Resume.pdf") {
      // Open the resume PDF viewer
      const resumeApp = {
        id: "resume-pdf",
        name: "Resume.pdf",
        icon: <img src="/resume.png" alt="Resume" width={16} height={16} />,
      }
      openWindow(resumeApp)
    }
  }

  return (
    <div className={styles.fileExplorer}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarButtons}>
          <button className={styles.toolbarButton}>File</button>
          <button className={styles.toolbarButton}>Home</button>
          <button className={styles.toolbarButton}>Share</button>
          <button className={styles.toolbarButton}>View</button>
        </div>
        <div className={styles.searchContainer}>
          <input type="text" placeholder="Search" className={styles.searchInput} />
        </div>
      </div>

      <div className={styles.explorerContent}>
        <div className={styles.sidebar}>
          <div className={styles.sidebarSection}>
            <div className={styles.sidebarHeader}>Quick access</div>
            <div className={styles.sidebarItem} onClick={() => setCurrentPath("Desktop")}>
              <Desktop size={16} className={styles.sidebarIcon} />
              <span>Desktop</span>
            </div>
            <div className={styles.sidebarItem} onClick={() => setCurrentPath("Downloads")}>
              <Download size={16} className={styles.sidebarIcon} />
              <span>Downloads</span>
            </div>
            <div className={styles.sidebarItem} onClick={() => setCurrentPath("Documents")}>
              <Users size={16} className={styles.sidebarIcon} />
              <span>Documents</span>
            </div>
          </div>

          <div className={styles.sidebarSection}>
            <div className={styles.sidebarHeader}>This PC</div>
            <div className={styles.sidebarItem} onClick={() => setCurrentPath("Desktop")}>
              <Desktop size={16} className={styles.sidebarIcon} />
              <span>Desktop</span>
            </div>
            <div className={styles.sidebarItem} onClick={() => setCurrentPath("Documents")}>
              <Users size={16} className={styles.sidebarIcon} />
              <span>Documents</span>
            </div>
            <div className={styles.sidebarItem} onClick={() => setCurrentPath("Downloads")}>
              <Download size={16} className={styles.sidebarIcon} />
              <span>Downloads</span>
            </div>
            <div className={styles.sidebarItem} onClick={() => setCurrentPath("C:")}>
              <HardDrive size={16} className={styles.sidebarIcon} />
              <span>Local Disk (C:)</span>
            </div>
          </div>
        </div>

        <div className={styles.fileList}>
          <div className={styles.breadcrumb}>
            <span>This PC</span>
            <ChevronRight size={14} />
            <span>{currentPath}</span>
          </div>

          <div className={styles.files}>
            {currentPath === "Documents" && (
              <>
                <div className={styles.fileItem} onClick={(e) => { e.stopPropagation(); handleItemClick("folder", "Projects") }}>
                  <img src="/folder.png" alt="Folder" width={40} height={40} />
                  <span>Projects</span>
                </div>
                <div className={styles.fileItem} onClick={() => handleItemClick("folder", "Resume")}>
                  <img src="/folder.png" alt="Folder" width={40} height={40} />
                  <span>Resume</span>
                </div>
                <div className={styles.fileItem} onClick={(e) => { e.stopPropagation(); handleItemClick("file", "Resume.pdf") }}>
                  <img src="/resume.png" alt="Resume" width={40} height={40} />
                  <span>Resume.pdf</span>
                </div>
                {/* Hidden: Certificates folder */}
                {/* <div className={styles.fileItem} onClick={() => handleItemClick("folder", "Certificates")}>
                  <img src="/folder.png" alt="Folder" width={40} height={40} />
                  <span>Certificates</span>
                </div> */}
                {/* Hidden: Personal folder */}
                {/* <div className={styles.fileItem} onClick={() => handleItemClick("folder", "Personal")}>
                  <img src="/folder.png" alt="Folder" width={40} height={40} />
                  <span>Personal</span>
                </div> */}
              </>
            )}

            {currentPath === "Projects" && (
              <>
                <div className={styles.fileItem} onClick={(e) => { e.stopPropagation(); handleItemClick("folder", "Expense Tracker") }}>
                  <img src="/folder.png" alt="Folder" width={40} height={40} />
                  <span>Expense Tracker</span>
                </div>
                <div className={styles.fileItem} onClick={(e) => { e.stopPropagation(); handleItemClick("folder", "FastHaul Ops") }}>
                  <img src="/folder.png" alt="Folder" width={40} height={40} />
                  <span>FastHaul Ops</span>
                </div>
                <div className={styles.fileItem} onClick={(e) => { e.stopPropagation(); handleItemClick("folder", "Snap2Email") }}>
                  <img src="/folder.png" alt="Folder" width={40} height={40} />
                  <span>Snap2Email</span>
                </div>
              </>
            )}

            {currentPath === "Resume" && (
              <>
                <div className={styles.fileItem} onClick={(e) => { e.stopPropagation(); handleItemClick("file", "Resume.pdf") }}>
                  <img src="/resume.png" alt="Resume" width={40} height={40} />
                  <span>Resume.pdf</span>
                </div>
                <div className={styles.fileItem} onClick={() => handleItemClick("file", "Cover Letter.docx")}>
                  <File size={40} color="#2b579a" />
                  <span>Cover Letter.docx</span>
                </div>
              </>
            )}

            {currentPath === "Certificates" && (
              <>
                <div className={styles.fileItem}>
                  <File size={40} color="#0078d7" />
                  <span>Web Development.pdf</span>
                </div>
                <div className={styles.fileItem}>
                  <File size={40} color="#0078d7" />
                  <span>React.pdf</span>
                </div>
                <div className={styles.fileItem}>
                  <File size={40} color="#0078d7" />
                  <span>Node.js.pdf</span>
                </div>
              </>
            )}

            {currentPath === "Desktop" && (
              <>
                <div className={styles.fileItem} onClick={(e) => { e.stopPropagation(); handleItemClick("folder", "Projects") }}>
                  <img src="/folder.png" alt="Folder" width={40} height={40} />
                  <span>Projects</span>
                </div>
                <div className={styles.fileItem} onClick={(e) => { e.stopPropagation(); handleItemClick("file", "Resume.pdf") }}>
                  <img src="/resume.png" alt="Resume" width={40} height={40} />
                  <span>Resume.pdf</span>
                </div>
                <div
                  className={styles.fileItem}
                  onClick={(e) => {
                    e.stopPropagation()
                    openWindow({ id: "github", name: "GitHub", icon: <Github size={40} color="#333" /> })
                  }}
                >
                  <Github size={40} color="#333" />
                  <span>GitHub</span>
                </div>
                <div
                  className={styles.fileItem}
                  onClick={(e) => {
                    e.stopPropagation()
                    openWindow({ id: "linkedin", name: "LinkedIn", icon: <Linkedin size={40} color="#0A66C2" /> })
                  }}
                >
                  <Linkedin size={40} color="#0A66C2" />
                  <span>LinkedIn</span>
                </div>
              </>
            )}

            {currentPath === "Downloads" && (
              <>
                <div className={styles.fileItem} onClick={(e) => { e.stopPropagation(); handleItemClick("file", "Resume.pdf") }}>
                  <img src="/resume.png" alt="Resume" width={40} height={40} />
                  <span>Resume.pdf</span>
                </div>
                {/* Hidden: Project Documentation */}
                {/* <div className={styles.fileItem}>
                  <File size={40} color="#0078d7" />
                  <span>Project Documentation.pdf</span>
                </div> */}
              </>
            )}

            {currentPath === "C:" && (
              <>
                <div className={styles.fileItem}>
                  <img src="/folder.png" alt="Folder" width={40} height={40} />
                  <span>Program Files</span>
                </div>
                <div className={styles.fileItem}>
                  <img src="/folder.png" alt="Folder" width={40} height={40} />
                  <span>Users</span>
                </div>
                <div className={styles.fileItem}>
                  <img src="/folder.png" alt="Folder" width={40} height={40} />
                  <span>Windows</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className={styles.statusBar}>
        <div className={styles.statusItem}>
          {currentPath === "Documents"
            ? "3 items"
            : currentPath === "Projects"
              ? "3 items"
              : currentPath === "Resume"
                ? "2 items"
                : currentPath === "Certificates"
                  ? "3 items"
: currentPath === "Desktop"
                      ? "4 items"
                    : currentPath === "Downloads"
                      ? "1 items"
                      : currentPath === "C:"
                        ? "3 items"
                        : "0 items"}
        </div>
      </div>
    </div>
  )
}
