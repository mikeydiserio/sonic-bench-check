import ThemeToggle from "../components/ThemeToggle";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div className={styles.logoRow}>
          <div className={styles.logoGlow} />
          <div className={styles.logoMark}>⚡</div>
          <div className={styles.logoText}>Sonic Studio</div>
        </div>

        <nav className={styles.nav}>
          <button className={`${styles.navItem} ${styles.navItemActive}`}>Generate</button>
          <button className={styles.navItem}>Collections</button>
          <button className={styles.navItem}>History</button>
          <div className={styles.navDivider} />
          <button className={styles.navItem}>Models</button>
          <button className={styles.navItem}>Settings</button>
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.badge}>Mocked</div>
          <div className={styles.smallText}>No API calls. Design only.</div>
        </div>
      </aside>

      <main className={styles.main}>
        <header className={styles.topbar}>
          <div className={styles.topbarLeft}>
            <div className={styles.title}>Image Generation</div>
            <div className={styles.subtitle}>Craft visuals with AI models</div>
          </div>
          <div className={styles.topbarRight}>
            <ThemeToggle />
            <button className={styles.topButton}>New canvas</button>
            <button className={styles.topButtonSecondary}>Export</button>
            <div className={styles.avatar}>
              <span>JD</span>
            </div>
          </div>
        </header>

        <section className={styles.workspace}>
          <div className={styles.leftPane}>
            <form className={styles.promptCard}>
              <div className={styles.cardHeader}>
                <div className={styles.cardTitle}>Prompt</div>
                <div className={styles.modelPill}>Stable Diffusion XL</div>
              </div>
              <textarea
                className={styles.promptInput}
                placeholder="A neon-lit cyberpunk alley, rain-soaked, reflective puddles, volumetric light, ultra-detailed..."
                rows={5}
              />

              <div className={styles.row}>
                <input className={styles.input} placeholder="Negative prompt (optional)" />
              </div>

              <div className={styles.controlsGrid}>
                <div className={styles.control}>
                  <label>Aspect</label>
                  <div className={styles.segmented}>
                    <button className={styles.segmentActive}>1:1</button>
                    <button>4:5</button>
                    <button>16:9</button>
                  </div>
                </div>
                <div className={styles.control}>
                  <label>CFG</label>
                  <input type="range" min="1" max="15" defaultValue="7" />
                </div>
                <div className={styles.control}>
                  <label>Steps</label>
                  <input type="range" min="10" max="100" defaultValue="30" />
                </div>
                <div className={styles.control}>
                  <label>Seed</label>
                  <div className={styles.inlineRow}>
                    <input className={styles.input} placeholder="Random" />
                    <button className={styles.ghost}>Shuffle</button>
                  </div>
                </div>
              </div>

              <div className={styles.actionRow}>
                <button className={styles.generate}>Generate</button>
                <button className={styles.secondary}>Variations</button>
                <button className={styles.secondary}>Enhance</button>
              </div>
            </form>

            <div className={styles.modelCard}>
              <div className={styles.cardHeader}>
                <div className={styles.cardTitle}>Model & Sampler</div>
              </div>
              <div className={styles.modelGrid}>
                <div className={styles.modelItem}>
                  <div className={styles.modelDot} />
                  SDXL
                </div>
                <div className={styles.modelItem}>
                  <div className={styles.modelDot} />
                  Flux
                </div>
                <div className={styles.modelItem}>
                  <div className={styles.modelDot} />
                  Stable Cascade
                </div>
                <div className={styles.modelItem}>
                  <div className={styles.modelDot} />
                  DALL·E Mock
                </div>
              </div>
            </div>
          </div>

          <div className={styles.rightPane}>
            <div className={styles.gridHeader}>
              <div className={styles.cardTitle}>Outputs</div>
              <div className={styles.gridActions}>
                <button className={styles.ghost}>Grid</button>
                <button className={styles.ghost}>Masonry</button>
                <button className={styles.ghost}>Shuffle</button>
              </div>
            </div>
            <div className={styles.imageGrid}>
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className={styles.imageCard}>
                  <div className={styles.img} />
                  <div className={styles.cardMeta}>
                    <div className={styles.metaLeft}>
                      <div className={styles.dot} />
                      <span>v{i + 1}</span>
                    </div>
                    <div className={styles.metaRight}>
                      <button className={styles.iconBtn}>★</button>
                      <button className={styles.iconBtn}>⇣</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
