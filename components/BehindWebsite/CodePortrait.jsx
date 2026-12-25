"use client";

import { useRef } from "react";
import Photo from "@/components/Photo/Photo";
import { useSplitSlider } from "@/hooks/useSplitSlider";
import styles from "./CodePortrait.module.css";

// Half portrait, half code. Dragging the line shows more of one or the other.
export default function CodePortrait({ webmaster }) {
  const box = useRef(null);
  const knob = useRef(null);
  const puller = useRef(null);
  const { boxProps, knobProps } = useSplitSlider(box, knob, puller);

  return (
    <div ref={box} className={styles.box} {...boxProps}>
      <Photo photo={webmaster} alt={webmaster.name} kind="person" seed={8} />

      <div className={styles.code} aria-hidden="true">
        {codeLines(webmaster).map((line, i) => (
          <span key={i}>{line}</span>
        ))}
      </div>

      <div ref={puller} className={styles.puller} aria-hidden="true">
        <Character />
      </div>

      <div
        ref={knob}
        className={styles.knob}
        role="slider"
        tabIndex={0}
        aria-label="Reveal the code behind the portrait"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={50}
        {...knobProps}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
        </svg>
      </div>
    </div>
  );
}

// The web master's details, written as HTML code. Tags are blue and quoted names are green.
function codeLines({ name, role, led }) {
  const open = (tag) => <>&lt;<b>{tag}</b>&gt;</>;
  const close = (tag) => <>&lt;/<b>{tag}</b>&gt;</>;
  const openWithClass = (tag, value) => <>&lt;<b>{tag}</b> class=<i>&quot;{value}&quot;</i>&gt;</>;

  return [
    open("article"),
    <>{"  "}{open("h3")}</>,
    <>{"    "}{name}</>,
    <>{"  "}{close("h3")}</>,
    <>{"  "}{openWithClass("p", "role")}</>,
    <>{"    "}{role}</>,
    <>{"  "}{close("p")}</>,
    <>{"  "}{openWithClass("ul", "led")}</>,
    ...led.map((item) => <>{"    "}{open("li")}{item}{close("li")}</>),
    <>{"  "}{close("ul")}</>,
    close("article"),
  ];
}

// The small character who pulls the line. His drawing colors stay here, like the robot's.
function Character() {
  return (
    <svg viewBox="0 0 40 50">
      <g className={styles.lean}>
        <g className={styles.legLeft}>
          <rect x="16.5" y="37" width="5.6" height="10" rx="2" fill="#11131A" stroke="#7C8CA3" strokeWidth=".8" />
          <rect x="16.2" y="45.6" width="7.6" height="3.2" rx="1.6" fill="#EAF1FA" />
        </g>
        <g className={styles.legRight}>
          <rect x="23" y="37" width="5.6" height="10" rx="2" fill="#11131A" stroke="#7C8CA3" strokeWidth=".8" />
          <rect x="22.7" y="45.6" width="7.6" height="3.2" rx="1.6" fill="#EAF1FA" />
        </g>
        <g className={styles.top}>
          {/* Shirt and arm */}
          <rect x="15" y="26" width="15" height="14" rx="4" fill="#11131A" stroke="#7C8CA3" strokeWidth=".9" />
          <path d="M18.5 26.5l4.5 3.6 4.5-3.6M23 30v4" fill="none" stroke="#A9B7CA" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M17.5 31L1.5 32" stroke="#F0C29A" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M18 31l-5.5.4" stroke="#7C8CA3" strokeWidth="6" strokeLinecap="round" />
          <path d="M18 31l-5.5.4" stroke="#11131A" strokeWidth="4.6" strokeLinecap="round" />
          {/* Hair behind the head, face, then hair in front */}
          <g fill="#D9A03A">
            <circle cx="14.2" cy="12" r="3.6" />
            <circle cx="31.8" cy="12" r="3.6" />
            <circle cx="17" cy="6.5" r="4" />
            <circle cx="29" cy="6.5" r="4" />
            <circle cx="23" cy="4.6" r="4.2" />
          </g>
          <ellipse cx="23" cy="16" rx="8.4" ry="9.4" fill="#F0C29A" />
          <path d="M20.4 20.8q2.6 2 5.2 0" fill="none" stroke="#8A4B36" strokeWidth="1.2" strokeLinecap="round" />
          <g fill="#F4CB62">
            <circle cx="16.2" cy="9.4" r="2.7" />
            <circle cx="20" cy="7.6" r="2.9" />
            <circle cx="24.6" cy="7.3" r="2.9" />
            <circle cx="29.2" cy="9" r="2.8" />
            <circle cx="21.6" cy="3.6" r="2.3" />
            <circle cx="26.4" cy="4" r="2.2" />
          </g>
          <circle cx="19.6" cy="15.6" r="1.4" fill="#11131A" />
          <circle cx="26.6" cy="15.6" r="1.4" fill="#11131A" />
        </g>
      </g>
    </svg>
  );
}
