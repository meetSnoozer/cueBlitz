import type { Metadata } from "next";
import Link from "next/link";
import MethodPicker from "./MethodPicker";
import styles from "./dashboard.module.css";

export const metadata: Metadata = {
  title: "Dashboard | Mnemo",
  description: "Choose how you want to memorize today.",
};

// Placeholder name: keep in sync with the other pages.
const BRAND = "Mnemo";

// TODO: replace these sample numbers with the signed-in user's real data.
const STATS = [
  { label: "Due today", value: "12" },
  { label: "Day streak", value: "5" },
  { label: "Items learned", value: "148" },
];

export default function DashboardPage() {
  // TODO: read the signed-in user's name from your auth.
  const userName = "";

  return (
    <>
      {/* ---------- Top bar ---------- */}
      <header className={styles.nav}>
        <div className={`${styles.container} ${styles.navInner}`}>
          <Link href="/" className={styles.brand}>
            <span className={styles.logo} aria-hidden="true" />
            {BRAND}
          </Link>

          <nav className={styles.navLinks} aria-label="Primary">
            <Link href="/dashboard" aria-current="page" className={styles.navActive}>
              Dashboard
            </Link>
            <Link href="/library">Library</Link>
            <Link href="/progress">Progress</Link>
          </nav>

          {/* Replace with your account menu */}
          <span className={styles.avatar} aria-hidden="true">
            {userName ? userName.charAt(0).toUpperCase() : "U"}
          </span>
        </div>
      </header>

      <main className={styles.container}>
        {/* ---------- Greeting ---------- */}
        <section className={styles.welcome}>
          <p className={styles.eyebrow}>Dashboard</p>
          <h1 className={styles.h1}>
            {userName ? `Welcome back, ${userName}.` : "Welcome back."}{" "}
            <span className={styles.h1Accent}>What will you memorize today?</span>
          </h1>
        </section>

        {/* ---------- Stats + due reviews ---------- */}
        <section className={styles.overview} aria-label="Your progress today">
          <dl className={styles.stats}>
            {STATS.map((s) => (
              <div className={styles.stat} key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className={styles.due}>
            <div>
              <h2 className={styles.dueTitle}>You have reviews waiting</h2>
              <p className={styles.dueText}>
                Quick reviews keep what you've already learned from fading.
              </p>
            </div>
            <Link href="/review" className={styles.dueBtn}>
              Start review
            </Link>
          </div>
        </section>

        {/* ---------- Pick a method ---------- */}
        <MethodPicker />
      </main>
    </>
  );
}
