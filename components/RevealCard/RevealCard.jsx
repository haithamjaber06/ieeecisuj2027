"use client";

import { useRef, useState } from "react";
import styles from "./RevealCard.module.css";

// A card that shows its details on mouse hover, tap, or keyboard focus.
// - label: what screen readers call the card, for example the person's name
// - action: an optional link shown in the corner while the card is open
// Inside the card, wrap text in <Details> (shown when open) or <Summary> (hidden when open).
// In another component's CSS, use .yourClass[data-open] to style the open card.
export default function RevealCard({ label, action, className = "", style, children }) {
  const [open, setOpen] = useState(false);
  const openedByKeyboard = useRef(false);

  const onFocus = (event) => {
    // :focus-visible is true for keyboard focus, not for a mouse click or a tap.
    if (!event.target.matches(":focus-visible")) return;
    openedByKeyboard.current = true;
    setOpen(true);
  };

  const onBlur = (event) => {
    // Moving from the card to its own link keeps it open.
    if (!openedByKeyboard.current || event.currentTarget.contains(event.relatedTarget)) return;
    openedByKeyboard.current = false;
    setOpen(false);
  };

  return (
    <article
      className={`${styles.card} ${className}`}
      style={style}
      data-open={open || undefined}
      onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setOpen(false)}
      onFocus={onFocus}
      onBlur={onBlur}
    >
      {children}
      {/* Invisible button over the whole card. The link sits above it, not inside it. */}
      <button
        type="button"
        className={styles.cover}
        aria-expanded={open}
        aria-label={`${label}: details`}
        onClick={() => setOpen(!open)}
      />
      {action && <div className={styles.action}>{action}</div>}
    </article>
  );
}

export function Details({ className = "", children }) {
  return <div className={`${styles.details} ${className}`}>{children}</div>;
}

export function Summary({ className = "", children }) {
  return <div className={`${styles.summary} ${className}`}>{children}</div>;
}
