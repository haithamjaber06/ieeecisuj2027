"use client";

import { useEffect, useRef, useState } from "react";
import { useBadgePull } from "@/hooks/useBadgePull";
import styles from "./JoinBadge.module.css";

const DELAY = 450; // milliseconds: time to see the badge spring back before the page moves

// The membership badge on a strap. A full pull, a tap or Enter opens the join form under it.
// - year: printed on the badge
// - lead: the line under the form's title
// - children: the form
export default function JoinBadge({ year, lead, children }) {
  const zoneRef = useRef(null);
  const hangRef = useRef(null);
  const lineRef = useRef(null);
  const badgeRef = useRef(null);
  const timer = useRef(0);
  const titleRef = useRef(null);
  const [open, setOpen] = useState(false); // stays open after the first pull

  useEffect(() => () => clearTimeout(timer.current), []);

  const openForm = () => {
    setOpen(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      titleRef.current.focus({ preventScroll: true });
      titleRef.current.scrollIntoView(); // glides, because of scroll-behavior in globals.css
    }, DELAY);
  };

  const { zoneProps, badgeProps } = useBadgePull({ zoneRef, hangRef, lineRef, badgeRef }, openForm);

  return (
    <>
      <div ref={zoneRef} className={styles.zone} {...zoneProps}>
        <div ref={hangRef} className={styles.hang}>
          <div ref={lineRef} className={styles.line}>
            <div className={styles.strap} aria-hidden="true">
              <span>{"IEEE CIS UJ · ".repeat(8)}</span>
            </div>
            <Clip />
            <button
              ref={badgeRef}
              type="button"
              className={styles.badge}
              data-joined={open || undefined}
              aria-expanded={open}
              aria-label="Join the chapter: open the form"
              {...badgeProps}
            >
              <span className={styles.hole} />
              <span className={styles.name}>IEEE CIS UJ</span>
              <svg className={styles.mark} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M3 3l7 7-7 0zM21 3l-7 7 7 0zM3 21l7-7-7 0zM21 21l-7-7 7 0z" />
              </svg>
              <span className={styles.meta}>MEMBER · {year}</span>
            </button>
          </div>
        </div>

        <div className={styles.guide} aria-hidden="true">
          <div className={styles.track}>
            <i />
          </div>
          <div className={styles.arrows}>
            <i />
            <i />
            <i />
          </div>
          <p>
            <b>Pull the badge</b>
            <span>to join the chapter</span>
            <small>or just tap it</small>
          </p>
        </div>
      </div>

      {open && (
        <section className={styles.panel} aria-labelledby="badge-form">
          <header>
            <p className="kicker">Membership application</p>
            <h2 id="badge-form" ref={titleRef} tabIndex={-1}>
              Join the chapter.
            </h2>
            <p>{lead}</p>
          </header>
          {children}
        </section>
      )}
    </>
  );
}

// The metal clip between the strap and the badge
function Clip() {
  return (
    <svg className={styles.clip} viewBox="0 0 30 64" fill="none" strokeLinecap="round" aria-hidden="true">
      <defs>
        <linearGradient id="badge-clip" x1="0" x2="1">
          <stop offset="0" stopColor="var(--metal-light)" />
          <stop offset=".45" stopColor="var(--metal-shine)" />
          <stop offset="1" stopColor="var(--metal-shade)" />
        </linearGradient>
      </defs>
      <rect x="8" y="0" width="14" height="14" rx="2" fill="url(#badge-clip)" />
      <rect x="12" y="13" width="6" height="12" fill="url(#badge-clip)" />
      <path d="M15 24c-7 0-9 8-9 16s4 18 9 18 8-6 8-12" stroke="url(#badge-clip)" strokeWidth="3.2" />
      <path d="M19 30l4 14" stroke="url(#badge-clip)" strokeWidth="2.4" />
    </svg>
  );
}
