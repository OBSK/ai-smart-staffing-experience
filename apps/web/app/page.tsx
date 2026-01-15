import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.shell}>
        <header className={styles.topbar}>
          <div className={styles.brand}>
            <div className={styles.logoMark} aria-hidden>
              <span />
              <span />
              <span />
              <span />
            </div>
            <span className={styles.brandName}>SSX-AI</span>
          </div>
          <nav className={styles.nav} aria-label="Primary">
            <a className={styles.navActive} href="#">
              Projects
            </a>
            <a href="#">Candidates</a>
            <a href="#">Analytics</a>
            <a href="#">Settings</a>
          </nav>
          <div className={styles.topActions}>
            <button className={styles.themeToggle} type="button" aria-label="Toggle theme">
              <span className={styles.themeKnob} />
            </button>
            <div className={styles.user}>
              <div className={styles.userInfo}>
                <span className={styles.userName}>Alex Sterling</span>
                <span className={styles.userRole}>Client Admin</span>
              </div>
              <div className={styles.avatar}>AS</div>
            </div>
          </div>
        </header>

        <main className={styles.main}>
          <section className={styles.hero}>
            <p className={styles.kicker}>Smart staffing request</p>
            <h1 className={styles.title}>
              What talent does your <span>project</span> need today?
            </h1>
            <div className={styles.searchCard} role="search">
              <button className={styles.iconButton} type="button" aria-label="Add attachment">
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path
                    d="M12 5v14M5 12h14"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                  />
                </svg>
              </button>
              <input
                className={styles.searchInput}
                type="text"
                placeholder="Describe your requirement or drop files..."
                aria-label="Project requirements"
              />
              <button className={styles.micButton} type="button" aria-label="Voice input">
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path
                    d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M7 11a5 5 0 0 0 10 0M12 16v4M9 20h6"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="1.8"
                  />
                </svg>
              </button>
              <button className={styles.sparkButton} type="button" aria-label="Generate suggestions">
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path
                    d="M12 4l1.7 4.2L18 10l-4.3 1.8L12 16l-1.7-4.2L6 10l4.3-1.8L12 4Z"
                    fill="currentColor"
                  />
                </svg>
              </button>
            </div>
            <div className={styles.chips}>
              <button type="button" className={styles.chip}>
                <span className={styles.chipIcon}>
                  <svg viewBox="0 0 24 24" aria-hidden>
                    <path
                      d="M4 15a4 4 0 0 1 4-4h7a3 3 0 1 1 0 6H9"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="1.6"
                    />
                  </svg>
                </span>
                Build a Cloud Native Architecture
              </button>
              <button type="button" className={styles.chip}>
                <span className={styles.chipIcon}>
                  <svg viewBox="0 0 24 24" aria-hidden>
                    <path
                      d="M5 9h14M7 5h10M7 13h10M9 17h6"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="1.6"
                    />
                  </svg>
                </span>
                Modernize Legacy Banking Systems
              </button>
              <button type="button" className={styles.chip}>
                <span className={styles.chipIcon}>
                  <svg viewBox="0 0 24 24" aria-hidden>
                    <path
                      d="M12 4l6 3v5c0 4-3 7-6 8-3-1-6-4-6-8V7l6-3Z"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="1.6"
                    />
                  </svg>
                </span>
                Audit for PCI-DSS Compliance
              </button>
            </div>
          </section>

          <button type="button" className={styles.uploadCard}>
            <div className={styles.uploadIcon}>
              <svg viewBox="0 0 24 24" aria-hidden>
                <path
                  d="M12 16V6M8 10l4-4 4 4M6 18h12"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="1.8"
                />
              </svg>
            </div>
            <div className={styles.uploadText}>
              <span>Upload project documentation</span>
              <span>Drop SOW, RFP, or Job Description PDF</span>
            </div>
          </button>
        </main>

        <div className={styles.footerBadges}>
          <span>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path
                d="M12 3l7 3v6c0 4-3.5 7-7 9-3.5-2-7-5-7-9V6l7-3Z"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.6"
              />
            </svg>
            Enterprise secure
          </span>
          <span>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path
                d="M12 3l3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6Z"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.6"
              />
            </svg>
            AI-native engine
          </span>
          <span>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path
                d="M5 12h10M13 6l6 6-6 6"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.6"
              />
            </svg>
            Instant matching
          </span>
        </div>
      </div>
    </div>
  );
}
