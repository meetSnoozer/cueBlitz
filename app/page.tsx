import Link from "next/link";
import FlashcardDemo from "./FlashcardDemo";
import styles from "./page.module.css";

// Placeholder name: find and replace "Mnemo" with your product's name.
const BRAND = "CueBLITZ";

function Icon({ children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const STEPS = [
  {
    title: "Add what you want to remember",
    text: "Type it in, paste your notes, or build a deck. Vocabulary, formulas, dates, scripts, anything.",
  },
  {
    title: "Review a little each day",
    text: `${BRAND} shows you each item right before you'd forget it, so every review counts.`,
  },
  {
    title: "Watch it stick",
    text: "Items you know come back less often. Items you miss come back sooner. Your time goes where it's needed.",
  },
];

const FEATURES = [
  {
    title: "Smart scheduling",
    text: "Reviews are spaced out automatically, so you don't have to plan what to study today.",
    icon: (
      <Icon>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M8 3v4M16 3v4M3 10h18" />
      </Icon>
    ),
  },
  {
    title: "Active recall",
    text: "You answer from memory instead of re-reading, which is the harder, more effective way to learn.",
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17h.01" />
      </Icon>
    ),
  },
  {
    title: "Any subject",
    text: "Languages, exams, code, speeches, names and faces. If you can write it down, you can memorize it.",
    icon: (
      <Icon>
        <path d="M12 3 3 8l9 5 9-5-9-5z" />
        <path d="m3 13 9 5 9-5" />
      </Icon>
    ),
  },
  {
    title: "Streaks and goals",
    text: "Set a daily target and keep a streak going. Small, steady sessions beat last-minute cramming.",
    icon: (
      <Icon>
        <path d="M12 3c1 3 4 4.5 4 8.5a4 4 0 0 1-8 0c0-1.5.7-2.5 1.5-3.5.3 1 .9 1.5 1.5 1.5C11 7 11 5 12 3z" />
      </Icon>
    ),
  },
  {
    title: "Clear progress",
    text: "See what you've mastered, what's shaky, and how much is due, without digging through menus.",
    icon: (
      <Icon>
        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
      </Icon>
    ),
  },
  {
    title: "Study anywhere",
    text: "Quick sessions fit into a commute, a queue, or a coffee break on your phone or laptop.",
    icon: (
      <Icon>
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <path d="M11 18h2" />
      </Icon>
    ),
  },
];

const FAQS = [
  {
    q: "What is spaced repetition?",
    a: "It's a study method where you review information at increasing intervals. You see something again just as it starts to fade, which strengthens the memory with far fewer reviews than cramming.",
  },
  {
    q: "How much time do I need each day?",
    a: "A few minutes is enough to start. Sessions are short, and the amount due each day depends on how much you're learning.",
  },
  {
    q: "Do I have to write all my own cards?",
    a: "You can create your own, which is a great way to learn them. [Replace with your real answer about imports, templates or shared decks.]",
  },
  {
    q: "Is it free?",
    a: "[Replace with your pricing details.]",
  },
];

export default function Home() {
  return (
    <>
      {/* ---------- Nav ---------- */}
      <header className={styles.nav}>
        <div className={`${styles.container} ${styles.navInner}`}>
          <Link href="/" className={styles.brand}>
            <span className={styles.logo} aria-hidden="true" />
            {BRAND}
          </Link>
          <nav className={styles.navLinks} aria-label="Primary">
            <a href="#how">How it works</a>
            <a href="#why">Why it works</a>
            <a href="#features">Features</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className={styles.navCta}>
            <Link href="/login" className={styles.linkBtn}>
              Log in
            </Link>
            <Link href="/signup" className={`${styles.btn} ${styles.btnPrimary}`}>
              Get started
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* ---------- Hero ---------- */}
        <section className={styles.hero}>
          <div className={`${styles.container} ${styles.heroInner}`}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>Memorization, made lasting</p>
              <h1 className={styles.h1}>
                Remember what you learn.{" "}
                <span className={styles.h1Accent}>For good.</span>
              </h1>
              <p className={styles.lead}>
                {BRAND} turns anything you want to memorize into short daily
                reviews, timed to the moment you're about to forget it.
              </p>
              <div className={styles.ctaRow}>
                <Link href="/signup" className={`${styles.btn} ${styles.btnPrimary} ${styles.btnLg}`}>
                  Start memorizing
                </Link>
                <a href="#how" className={`${styles.btn} ${styles.btnGhost} ${styles.btnLg}`}>
                  See how it works
                </a>
              </div>
              <p className={styles.note}>A few minutes a day. No cramming.</p>
            </div>

            <FlashcardDemo />
          </div>
        </section>

        {/* ---------- How it works ---------- */}
        <section className={styles.section} id="how">
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <p className={styles.eyebrow}>How it works</p>
              <h2 className={styles.h2}>Three steps. Then it runs itself.</h2>
            </div>
            <ol className={styles.steps}>
              {STEPS.map((s, i) => (
                <li className={styles.step} key={s.title}>
                  <span className={styles.stepNum}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className={styles.h3}>{s.title}</h3>
                  <p className={styles.muted}>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Why it works ---------- */}
        <section className={`${styles.section} ${styles.tinted}`} id="why">
          <div className={`${styles.container} ${styles.whyGrid}`}>
            <div>
              <p className={styles.eyebrow}>Why it works</p>
              <h2 className={styles.h2}>We forget fast. Timing fixes that.</h2>
              <p className={`${styles.muted} ${styles.whyText}`}>
                Memory fades quickly after you first learn something. Reviewing
                it just before it slips away resets the clock, and each review
                makes the memory last longer. That's the idea behind spaced
                repetition, and it's what {BRAND} schedules for you.
              </p>
              <ul className={styles.legend}>
                <li>
                  <span className={`${styles.dot} ${styles.dotMuted}`} /> Without review, memory keeps fading
                </li>
                <li>
                  <span className={`${styles.dot} ${styles.dotAccent}`} /> With spaced reviews, it lasts longer each time
                </li>
              </ul>
            </div>

            <figure className={styles.chart}>
              <svg
                viewBox="0 0 480 250"
                role="img"
                aria-label="Illustration: memory fades steadily without review, but is restored by each spaced review and lasts longer each time."
              >
                <line x1="40" y1="20" x2="40" y2="215" className={styles.axis} />
                <line x1="40" y1="215" x2="450" y2="215" className={styles.axis} />
                <text x="14" y="30" className={styles.axisLabel}>High</text>
                <text x="14" y="210" className={styles.axisLabel}>Low</text>
                <text x="40" y="238" className={styles.axisLabel}>Memory over time →</text>

                <path
                  d="M40 40 C120 130, 200 185, 440 205"
                  className={styles.curveMuted}
                />
                <path
                  d="M40 40 C70 70, 90 95, 110 105 L110 40 C150 65, 180 80, 200 85 L200 40 C250 58, 290 66, 320 70 L320 40 C370 52, 410 56, 440 58"
                  className={styles.curveAccent}
                />
                {[110, 200, 320].map((x) => (
                  <circle key={x} cx={x} cy="40" r="6" className={styles.review} />
                ))}
              </svg>
              <figcaption className={styles.chartCap}>
                Dots mark reviews. Illustrative, not real data.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ---------- Features ---------- */}
        <section className={styles.section} id="features">
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <p className={styles.eyebrow}>Features</p>
              <h2 className={styles.h2}>Everything you need to make it stick</h2>
            </div>
            <div className={styles.features}>
              {FEATURES.map((f) => (
                <article className={styles.feature} key={f.title}>
                  <span className={styles.icon}>{f.icon}</span>
                  <h3 className={styles.h3}>{f.title}</h3>
                  <p className={styles.muted}>{f.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className={`${styles.section} ${styles.tinted}`} id="faq">
          <div className={`${styles.container} ${styles.faqWrap}`}>
            <div className={styles.sectionHead}>
              <p className={styles.eyebrow}>FAQ</p>
              <h2 className={styles.h2}>Good questions</h2>
            </div>
            <div className={styles.faq}>
              {FAQS.map((f) => (
                <details className={styles.faqItem} key={f.q}>
                  <summary>{f.q}</summary>
                  <p className={styles.muted}>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Final CTA ---------- */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.band}>
              <h2 className={styles.bandTitle}>Start remembering more, with less effort.</h2>
              <p className={styles.bandText}>
                Add your first few items and get your first review in minutes.
              </p>
              <Link href="/signup" className={`${styles.btn} ${styles.btnLight} ${styles.btnLg}`}>
                Create your free account
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className={styles.footer}>
        <div className={`${styles.container} ${styles.footerInner}`}>
          <span className={styles.brand}>
            <span className={styles.logo} aria-hidden="true" />
            {BRAND}
          </span>
          <nav className={styles.footerLinks} aria-label="Footer">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <p className={styles.muted}>© {new Date().getFullYear()} {BRAND}</p>
        </div>
      </footer>
    </>
  );
}
