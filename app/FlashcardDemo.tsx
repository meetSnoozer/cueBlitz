"use client";

import { useState } from "react";
import styles from "./page.module.css";

const CARDS = [
  { q: "What is the capital of Australia?", a: "Canberra", hint: "Not Sydney or Melbourne" },
  { q: "Spanish: “to remember”", a: "recordar", hint: "Regular -ar verb" },
  { q: "Boiling point of water at sea level", a: "100 °C / 212 °F", hint: "Lower at altitude" },
];

export default function FlashcardDemo() {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [last, setLast] = useState(null);

  const card = CARDS[index % CARDS.length];

  const answer = (gotIt) => {
    setLast(
      gotIt
        ? "Got it. You'd see this card again in 4 days."
        : "Missed it. You'd see this card again tomorrow."
    );
    setFlipped(false);
    setIndex((i) => i + 1);
  };

  return (
    <div className={styles.demo}>
      <p className={styles.demoLabel}>Try a card</p>

      <div className={styles.scene}>
        <button
          type="button"
          className={`${styles.card} ${flipped ? styles.flipped : ""}`}
          onClick={() => setFlipped((f) => !f)}
          aria-label={flipped ? "Show the question" : "Reveal the answer"}
        >
          <span className={styles.face} aria-hidden={flipped}>
            <span className={styles.faceTag}>Question</span>
            <span className={styles.faceText}>{card.q}</span>
            <span className={styles.faceHint}>Tap to reveal</span>
          </span>
          <span className={`${styles.face} ${styles.back}`} aria-hidden={!flipped}>
            <span className={styles.faceTag}>Answer</span>
            <span className={styles.faceText}>{card.a}</span>
            <span className={styles.faceHint}>{card.hint}</span>
          </span>
        </button>
      </div>

      <div className={styles.rate}>
        <button
          type="button"
          className={`${styles.rateBtn} ${styles.miss}`}
          onClick={() => answer(false)}
          disabled={!flipped}
        >
          Missed it
        </button>
        <button
          type="button"
          className={`${styles.rateBtn} ${styles.hit}`}
          onClick={() => answer(true)}
          disabled={!flipped}
        >
          Got it
        </button>
      </div>

      <p className={styles.demoNote} aria-live="polite">
        {last ?? "Flip the card, then tell Mnemo how it went."}
      </p>
    </div>
  );
}
