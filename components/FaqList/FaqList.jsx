"use client";

import { useState } from "react";
import styles from "./FaqList.module.css";

// Short labels shown next to each question. The order here is the order of the filter buttons.
const CATEGORIES = {
  General: "GEN",
  Membership: "MBR",
  Events: "EVT",
  Technical: "TEC",
};

// The questions, with filter buttons above them. Only one answer is open at a time.
export default function FaqList({ items }) {
  const [filter, setFilter] = useState("All");
  const [openIndex, setOpenIndex] = useState(null);

  // A category without questions gets no button.
  const filters = [
    "All",
    ...Object.keys(CATEGORIES).filter((name) => items.some((item) => item.category === name)),
  ];

  return (
    <>
      <div className={styles.filters} role="group" aria-label="Filter questions">
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <div className={styles.list}>
        {items.map((item, i) => {
          const open = openIndex === i;
          return (
            <div
              key={item.question}
              className={styles.item}
              data-open={open || undefined}
              hidden={filter !== "All" && item.category !== filter}
            >
              <h2 className={styles.heading}>
                <button
                  type="button"
                  id={`faq-q${i}`}
                  className={styles.question}
                  aria-expanded={open}
                  aria-controls={`faq-a${i}`}
                  onClick={() => setOpenIndex(open ? null : i)}
                >
                  <span className={styles.number} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.text}>{item.question}</span>
                  <span className={styles.category} aria-hidden="true">
                    {CATEGORIES[item.category]}
                  </span>
                  <span className={styles.icon} aria-hidden="true" />
                </button>
              </h2>
              <div id={`faq-a${i}`} className={styles.answer} role="region" aria-labelledby={`faq-q${i}`}>
                <div>
                  <p>{item.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
