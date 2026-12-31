"use client";

import { useSyncExternalStore } from "react";
import styles from "./ClockTower.module.css";

const CLOCK = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Amman",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

// How each clock lies on its wall. The left wall is wider than the right one.
const WALLS = ["matrix(0.814 -0.197 0 1 101 141.3)", "matrix(0.566 0.283 0 1 201 147.5)"];
const HOURS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

// useSyncExternalStore reads a value that lives outside React, here the time.
// It checks again every 10 seconds, and React only redraws when the minute changes.
function everyTenSeconds(check) {
  const timer = setInterval(check, 10000);
  return () => clearInterval(timer);
}
const timeInAmman = () => CLOCK.format(new Date()); // for example "14:05"
const timeInHtml = () => ""; // the page is built once, so its HTML can't know the time

// The University of Jordan clock tower. Its hands show the real time in Amman.
export default function ClockTower() {
  const time = useSyncExternalStore(everyTenSeconds, timeInAmman, timeInHtml);
  // Without JavaScript the hands stay at 10:10.
  const [hour, minute] = (time || "10:10").split(":").map(Number);

  return (
    <figure className={styles.tower}>
      <div className={styles.frame}>
        {/* EID, the mascot, leans out from behind the tower. He comes first, so the tower covers part of him. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.eid} src="/images/eid-standing.webp" alt="" width={279} height={440} decoding="async" />
        {/* An SVG needs no image optimization, so a normal <img> is enough. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.picture}
          src="/images/clock-tower.svg"
          alt="The University of Jordan clock tower"
          width={380}
          height={690}
        />
        <svg className={styles.clocks} viewBox="0 0 300 660" aria-hidden="true">
          {WALLS.map((wall, i) => (
            <g key={wall} transform={wall} opacity={i === 0 ? 1 : 0.85}>
              {HOURS.map((h) => {
                const width = h % 3 === 0 ? 8 : 4.6; // 12, 3, 6 and 9 are thicker
                return (
                  <rect
                    key={h}
                    className={styles.mark}
                    x={-width / 2}
                    y="-47"
                    width={width}
                    height="17"
                    rx="1"
                    transform={`rotate(${h * 30})`}
                  />
                );
              })}
              <rect className={styles.hand} x="-3" y="-25" width="6" height="31" rx="1" transform={`rotate(${(hour % 12) * 30 + minute / 2})`} />
              <rect className={styles.hand} x="-2" y="-41" width="4" height="49" rx="1" transform={`rotate(${minute * 6})`} />
              <circle className={styles.pin} r="4.2" />
            </g>
          ))}
        </svg>
      </div>
      <figcaption className="mono">{time ? `${time} in Amman` : "Amman"} · UJ clock tower</figcaption>
    </figure>
  );
}
