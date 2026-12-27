import Link from "next/link";
import SignupForm from "./SignupForm";
import login from "../login/login.module.css"; // shared layout and form styles
import styles from "./signup.module.css";

export const metadata = {
  title: "Create account | Mnemo",
  description: "Create your account and start remembering more.",
};

// Placeholder name: keep in sync with the landing page.
const BRAND = "Mnemo";

const BENEFITS = [
  "Build your first deck in minutes",
  "Reviews scheduled for you every day",
  "Keep a streak and see your progress",
];

export default function SignupPage() {
  return (
    <main className={login.page}>
      {/* ---------- Brand side ---------- */}
      <aside className={login.aside}>
        <Link href="/" className={login.brand}>
          <span className={login.logo} aria-hidden="true" />
          {BRAND}
        </Link>

        <div className={login.asideBody}>
          <h2 className={login.asideTitle}>
            Start remembering <span>more, with less effort.</span>
          </h2>
          <p className={login.asideText}>
            Create your account and get your first review in minutes.
          </p>

          <ul className={styles.benefits}>
            {BENEFITS.map((b) => (
              <li key={b}>
                <span className={styles.tick} aria-hidden="true">
                  ✓
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* ---------- Form side ---------- */}
      <section className={login.formSide}>
        <div className={login.formWrap}>
          <Link href="/" className={`${login.brand} ${login.brandMobile}`}>
            <span className={login.logo} aria-hidden="true" />
            {BRAND}
          </Link>

          <h1 className={login.title}>Create account</h1>
          <p className={login.subtitle}>It only takes a minute.</p>

          <SignupForm />

          <p className={login.switch}>
            Already have an account? <Link href="/login">Log in</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
