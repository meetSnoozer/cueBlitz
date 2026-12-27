"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CATEGORY_LABEL, METHODS, type Category } from "./methods";
import styles from "./dashboard.module.css";

type Filter = "all" | Category;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All methods" },
  { id: "ai", label: "AI-powered" },
  { id: "practice", label: "Practice" },
  { id: "technique", label: "Memory techniques" },
];

export default function MethodPicker() {
  const [topic, setTopic] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const visible = useMemo(
    () => (filter === "all" ? METHODS : METHODS.filter((m) => m.category === filter)),
    [filter]
  );

  // Carries the topic over to the session page, e.g. /learn/flashcards?topic=Cell%20biology
  const hrefFor = (slug: string) => {
    const t = topic.trim();
    return t ? `/learn/${slug}?topic=${encodeURIComponent(t)}` : `/learn/${slug}`;
  };

  return (
    <section className={styles.picker} aria-labelledby="picker-title">
      <div className={styles.pickerHead}>
        <p className={styles.eyebrow}>Start a session</p>
        <h2 className={styles.h2} id="picker-title">
          Choose how to memorize
        </h2>
        <p className={styles.muted}>
          Not sure where to begin? Try AI flashcards for notes, or enumeration for lists.
        </p>
      </div>

      <div className={styles.topicField}>
        <label htmlFor="topic" className={styles.label}>
          What are you memorizing? <span className={styles.optional}>(optional)</span>
        </label>
        <input
          id="topic"
          type="text"
          className={styles.input}
          placeholder="e.g. Cell biology chapter 4, Spanish verbs, my speech"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          maxLength={120}
        />
      </div>

      <div className={styles.filterBar}>
        <div className={styles.chips} role="group" aria-label="Filter methods">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`${styles.chip} ${filter === f.id ? styles.chipOn : ""}`}
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className={styles.count} aria-live="polite">
          {visible.length} method{visible.length === 1 ? "" : "s"}
        </p>
      </div>

      <div className={styles.grid}>
        {visible.map((m) => (
          <Link href={hrefFor(m.slug)} className={styles.card} key={m.slug}>
            <div className={styles.cardTop}>
              <span className={`${styles.icon} ${styles[`icon_${m.category}`]}`}>{m.icon}</span>
              <span className={`${styles.badge} ${styles[`badge_${m.category}`]}`}>
                {CATEGORY_LABEL[m.category]}
              </span>
            </div>

            <h3 className={styles.h3}>{m.name}</h3>
            <p className={styles.muted}>{m.description}</p>

            <dl className={styles.facts}>
              <div>
                <dt>Best for</dt>
                <dd>{m.bestFor}</dd>
              </div>
              <div>
                <dt>Time</dt>
                <dd>{m.time}</dd>
              </div>
            </dl>

            <span className={styles.start}>
              Start <span aria-hidden="true">→</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
