"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import login from "../login/login.module.css"; // shared form styles
import styles from "./signup.module.css";

type SignupCredentials = {
  name: string;
  email: string;
  password: string;
};

let supabase: SupabaseClient | undefined;

function getSupabaseClient() {
  if (!supabase) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !anonKey) {
      throw new Error(
        "Supabase isn't configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
      );
    }

    supabase = createClient(url, anonKey);
  }

  return supabase;
}

async function signUp({ name, email, password }: SignupCredentials) {
  const { data, error } = await getSupabaseClient().auth.signUp({
    email,
    password,
    options: { data: { name } },
  });

  if (error) throw new Error(error.message);

  return { requiresEmailConfirmation: !data.session };
}

const MIN_LENGTH = 8;

// Rough guide for the user, not a security guarantee. Enforce real rules on the server.
function getStrength(pw: string): { level: number; label: string } {
  if (!pw) return { level: 0, label: "" };
  if (pw.length < MIN_LENGTH) return { level: 1, label: "Too short" };

  let score = 0;
  if (pw.length >= 12) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;

  if (score <= 1) return { level: 1, label: "Weak" };
  if (score === 2) return { level: 2, label: "Good" };
  return { level: 3, label: "Strong" };
}

export default function SignupForm() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const strength = getStrength(password);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    if (password.length < MIN_LENGTH) {
      setError(`Your password needs at least ${MIN_LENGTH} characters.`);
      return;
    }
    if (!agreed) {
      setError("Please agree to the Terms and Privacy Policy to continue.");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const { requiresEmailConfirmation } = await signUp({
        name: name.trim(),
        email: email.trim(),
        password,
      });

      if (requiresEmailConfirmation) {
        setSuccess(
          "Account created. Check your email to confirm your account before logging in."
        );
        setLoading(false);
        return;
      }

      router.push("/dashboard");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
      setLoading(false);
    }
  };

  return (
    <form className={login.form} onSubmit={handleSubmit}>
      {success && (
        <p className={styles.success} role="status">
          {success}
        </p>
      )}
      {error && (
        <p className={login.error} id="signup-error" role="alert">
          {error}
        </p>
      )}

      <div className={login.field}>
        <label htmlFor="name" className={login.label}>
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          className={login.input}
          placeholder="What should we call you?"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div className={login.field}>
        <label htmlFor="email" className={login.label}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className={login.input}
          placeholder="you@example.com"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div className={login.field}>
        <label htmlFor="password" className={login.label}>
          Password
        </label>
        <div className={login.inputWrap}>
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            className={`${login.input} ${login.inputWithBtn}`}
            placeholder={`At least ${MIN_LENGTH} characters`}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-describedby="password-hint"
            required
          />
          <button
            type="button"
            className={login.toggle}
            onClick={() => setShowPassword((s) => !s)}
            aria-pressed={showPassword}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <div className={styles.strength}>
          <div className={styles.segments} aria-hidden="true">
            {[1, 2, 3].map((n) => (
              <span
                key={n}
                className={`${styles.seg} ${
                  strength.level >= n ? styles[`level${strength.level}`] : ""
                }`}
              />
            ))}
          </div>
          <span className={styles.hint} id="password-hint">
            {password
              ? `Password strength: ${strength.label}`
              : `Use at least ${MIN_LENGTH} characters. A longer phrase is stronger.`}
          </span>
        </div>
      </div>

      <label className={login.check}>
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          required
        />
        <span className={login.checkBox} aria-hidden="true" />
        <span>
          I agree to the{" "}
          <Link href="/terms" className={styles.link}>
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className={styles.link}>
            Privacy Policy
          </Link>
        </span>
      </label>

      <button type="submit" className={login.submit} disabled={loading}>
        {loading ? "Creating your account..." : "Create account"}
      </button>
    </form>
  );
}
