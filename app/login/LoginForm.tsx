"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./login.module.css";
import { SupabaseClient,createClient } from "@supabase/supabase-js";

// TODO: connect your auth provider here (Firebase, NextAuth/Auth.js, your own API...).
// It should resolve on success and throw an Error with a user-friendly message on failure.
//
// Example with your own API route:
//   const res = await fetch("/api/auth/login", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ email, password, remember }),
//   });
//   if (!res.ok) throw new Error("Incorrect email or password.");
let supabase: SupabaseClient;
type LogInCredential= {
  email: string,
  password: string,
  remember: boolean
}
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
async function signIn({ email, password, remember }:LogInCredential) {
  const client = getSupabaseClient();
  const{error} = await client.auth.signInWithPassword({email,password});
  if(error){
    throw new Error(error.message);
  }
  else{

  }
  //throw new Error("Invalid Account Credentials.");
}

export default function LoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setError(null);

    try {
      await signIn({ email: email.trim(), password, remember });
      router.push("/main"); // change to wherever signed-in users should land
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {error && (
        <p className={styles.error} id="login-error" role="alert">
          {error}
        </p>
      )}

      <div className={styles.field}>
        <label htmlFor="email" className={styles.label}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className={styles.input}
          placeholder="you@example.com"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? "login-error" : undefined}
          required
        />
      </div>

      <div className={styles.field}>
        <div className={styles.labelRow}>
          <label htmlFor="password" className={styles.label}>
            Password
          </label>
          <Link href="/forgot-password" className={styles.forgot}>
            Forgot password?
          </Link>
        </div>
        <div className={styles.inputWrap}>
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            className={`${styles.input} ${styles.inputWithBtn}`}
            placeholder="Your password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={!!error}
            aria-describedby={error ? "login-error" : undefined}
            required
          />
          <button
            type="button"
            className={styles.toggle}
            onClick={() => setShowPassword((s) => !s)}
            aria-pressed={showPassword}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      <label className={styles.check}>
        <input
          type="checkbox"
          checked={remember}
          onChange={(e) => setRemember(e.target.checked)}
        />
        <span className={styles.checkBox} aria-hidden="true" />
        Keep me logged in
      </label>

      <button type="submit" className={styles.submit} disabled={loading}>
        {loading ? "Logging in..." : "Log in"}
      </button>
    </form>
  );
}
