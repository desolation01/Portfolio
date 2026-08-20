"use client"
import styles from "./Experience.module.css"

export default function Experience() {
  return (
    <div className={styles.experienceContainer}>
      <div className={styles.resumeHeader}>
        <h1>Tristan Jeriz T. Namingit</h1>
        <div className={styles.contactInfo}>
          <p>San Jose del Monte, Bulacan</p>
          <p>Email: tristan.namingit@gmail.com</p>
          <p>Phone: 0956 387 1212</p>
          <p>
            <a href="https://www.linkedin.com/in/tristan-namingit-542498429/" target="_blank" rel="noopener noreferrer">
              LinkedIn: /in/tristannamingit
            </a>
          </p>
          <p>
            <a href="https://github.com/desolation01" target="_blank" rel="noopener noreferrer">
              Github: @desolation01
            </a>
          </p>
        </div>
      </div>

      <section className={styles.resumeSection}>
        <h2>Summary</h2>
        <p>
          Full stack developer who spends most of their time in React, Next.js, Node, and SQL.
          I like turning messy requirements into interfaces, APIs, and data models that actually
          hold up in production.
        </p>
      </section>

      <section className={styles.resumeSection}>
        <h2>Work Experience</h2>
        <div className={styles.experienceItem}>
          <div className={styles.jobHeader}>
            <h3>Full Stack & Blockchain Development</h3>
            <span className={styles.date}>2022 — Present</span>
          </div>
          <p>Independent builds, applied experimentation, and practical software delivery.</p>
          <ul>
            <li>Built interfaces, services, and data models as connected product systems.</li>
            <li>Explored decentralized application patterns and contract integration.</li>
            <li>Improved validation, structure, and maintainability across app flows.</li>
            <li>Worked inside Git-based iteration and deployment-minded development habits.</li>
          </ul>
        </div>
      </section>

      <section className={styles.resumeSection}>
        <h2>Projects</h2>

        <div className={styles.projectItem}>
          <h3>Expense Tracker</h3>
          <ul>
            <li>A finance management app built around clarity: daily logging, dashboard summaries, and real synchronization logic.</li>
            <li>Persistent, backend-connected records with a clear reporting flow.</li>
            <li>Interactive capture built around repeated use, not one-time demos.</li>
          </ul>
        </div>

        <div className={styles.projectItem}>
          <h3>FastHaul Ops</h3>
          <ul>
            <li>A trucking operations ERP: trip management, diesel distribution, driver payroll, vehicle maintenance.</li>
            <li>Commission-based payroll with driver/helper profit splits.</li>
            <li>Role-based auth (owner, staff, accountant) with per-owner isolation.</li>
          </ul>
        </div>

        <div className={styles.projectItem}>
          <h3>Batch Mailer</h3>
          <ul>
            <li>A job application assistant that sends tailored resumes and cover letters via AI.</li>
            <li>AI-powered cover letter generation per job description.</li>
            <li>Gmail OAuth integration for sending.</li>
          </ul>
        </div>
      </section>

      <section className={styles.resumeSection}>
        <h2>Skills</h2>
        <ul className={styles.skillsList}>
          <li><strong>Frontend:</strong> React, Next.js, TypeScript, Tailwind CSS, Sass</li>
          <li><strong>Backend:</strong> Node.js, Express, PostgreSQL, MongoDB, PHP</li>
          <li><strong>Tools:</strong> Git, Docker, Postman, Prisma, Mongoose</li>
          <li><strong>Other:</strong> REST APIs, Responsive Design, Accessibility, Component Design</li>
        </ul>
      </section>

      <section className={styles.resumeSection}>
        <h2>Education</h2>
        <div className={styles.educationItem}>
          <h3>BS in Information Technology — Cum Laude</h3>
          <span className={styles.date}>2022-2026</span>
          <p>STI College San Jose del Monte, Bulacan</p>
        </div>
        <div className={styles.educationItem}>
          <h3>Senior High School — With High Honors</h3>
          <span className={styles.date}>2020-2022</span>
          <p>City of San Jose del Monte National Science High School</p>
        </div>
        <div className={styles.educationItem}>
          <h3>Junior High School — With High Honors</h3>
          <span className={styles.date}>2017-2020</span>
          <p>City of San Jose del Monte National Science High School</p>
        </div>
      </section>
    </div>
  )
}
