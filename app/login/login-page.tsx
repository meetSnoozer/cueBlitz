import Link from "next/link";
import LoginForm from "./LoginForm";
import styles from "./login.module.css";

export const metadata = {
  title: "Log in | Mnemo",
  description: "Log in to pick up where you left off.",
};

// Placeholder name: keep in sync with the landing page.
const BRAND = "CueBLITZ";

export default function LoginPage() {
  return (
    <main className={styles.page}>
      {/* ---------- Brand side ---------- */}
      <aside className={styles.aside}>
        <Link href="/" className={styles.brand}>
          <span className={styles.logo} aria-hidden="true" />
          {BRAND}
        </Link>

        <div className={styles.asideBody}>
          <h2 className={styles.asideTitle}>
            Welcome back. <span>Your reviews are waiting.</span>
          </h2>
          <p className={styles.asideText}>
            A few minutes today keeps tomorrow's memory strong.
          </p>

          {/* Decorative sample, not real data */}
          <div className={styles.sample} aria-hidden="true">
            <div className={styles.sampleTop}>
              <span className={styles.sampleLabel}>Today's review</span>
              <span className={styles.streak}>5 day streak</span>
            </div>
            <p className={styles.sampleNum}>
              12 <small>cards due</small>
            </p>
            <div className={styles.bar}>
              <span />
            </div>
            <p className={styles.sampleFoot}>Sample progress</p>
          </div>
        </div>
      </aside>

      {/* ---------- Form side ---------- */}
      <section className={styles.formSide}>
        <div className={styles.formWrap}>
          <Link href="/" className={`${styles.brand} ${styles.brandMobile}`}>
            <span className={styles.logo} aria-hidden="true" />
            {BRAND}
          </Link>

          <h1 className={styles.title}>Log in</h1>
          <p className={styles.subtitle}>Pick up right where you left off.</p>

          <LoginForm />

          <p className={styles.switch}>
            New to {BRAND}? <Link href="/signup">Create an account</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
