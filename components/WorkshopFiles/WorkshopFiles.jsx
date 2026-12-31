"use client";

import { useRef, useState } from "react";
import { useAutoStep } from "@/hooks/useAutoStep";
import styles from "./WorkshopFiles.module.css";

const FOLDER_COLORS = 7; // --folder-1 to --folder-7 in styles/tokens.css, then they repeat
const FOLDER_SPACE = 0.846; // how much of the box's depth (--d) the folders share, front to back

const twoDigits = (number) => String(number).padStart(2, "0");

const countOf = ({ workshops }) =>
  `${workshops.length} ${workshops.length === 1 ? "workshop" : "workshops"}`;

const colorsOf = (i) => {
  const color = (i % FOLDER_COLORS) + 1;
  return {
    "--c": `var(--folder-${color})`,
    // The last color is dark, so it needs white text.
    "--fg": color === FOLDER_COLORS ? "var(--ink)" : "var(--box-ink)",
  };
};

// The 3D box with one folder per category, and the card that lists the chosen folder's workshops.
// The folders change by themselves until the visitor picks one.
export default function WorkshopFiles({ folders }) {
  const area = useRef(null);
  const [selected, setSelected] = useState(0);
  const [openTitle, setOpenTitle] = useState(null); // the workshop whose description is open
  const [touched, setTouched] = useState(false); // true after the visitor's first click or tap

  const count = folders.length;
  const several = count > 1;
  const showNext = () => setSelected((i) => (i + 1) % count);

  const pick = (i) => {
    setTouched(true);
    setOpenTitle(null);
    setSelected(i);
  };

  const pickNext = () => {
    setTouched(true);
    setOpenTitle(null);
    showNext();
  };

  const toggle = (title) => {
    setTouched(true);
    setOpenTitle((old) => (old === title ? null : title));
  };

  useAutoStep(area, showNext, { delay: 3800, enabled: several && !touched });

  const Front = several ? "button" : "div";
  const Folder = several ? "button" : "div";

  return (
    <div ref={area} className={styles.area}>
      <div className={styles.stage}>
        <div className={styles.box}>
          <div className={`${styles.face} ${styles.bottom}`} />
          <div className={`${styles.face} ${styles.back}`} />
          <div className={`${styles.face} ${styles.left}`} />
          <div className={`${styles.face} ${styles.right}`}>
            {/* Decoration only: the menu already shows the full logo */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logos/ieee-cis-uj-symbol.svg" alt="" width={273} height={320} loading="lazy" />
          </div>

          <div className={styles.folders}>
            {folders.map((folder, i) => (
              <Folder
                key={i}
                type={several ? "button" : undefined}
                className={styles.folder}
                data-place={i === selected ? "open" : i < selected ? "before" : "after"}
                aria-label={several ? `Open folder: ${folder.name}` : undefined}
                aria-pressed={several ? i === selected : undefined}
                aria-hidden={several ? undefined : true}
                onClick={several ? () => pick(i) : undefined}
                style={{
                  ...colorsOf(i),
                  "--tab-left": `${(i * 11) % 64}%`,
                  // The first folder is at the front. A single folder sits in the middle.
                  "--z": several
                    ? `calc(var(--d) * ${FOLDER_SPACE * (0.5 - i / (count - 1))})`
                    : "0px",
                }}
              >
                <span className={styles.tab}>
                  {twoDigits(i + 1)} / {folder.shortName}
                </span>
                <span className={styles.sheet} />
                <span className={styles.label}>{countOf(folder)}</span>
                <span className={styles.name}>{folder.name}</span>
              </Folder>
            ))}
          </div>

          <Front
            type={several ? "button" : undefined}
            className={`${styles.face} ${styles.front}`}
            aria-label={several ? "Show the next folder" : undefined}
            onClick={several ? pickNext : undefined}
          >
            <span className={styles.handle} />
            <span className={styles.plate}>Workshops</span>
            {several && (
              <span className={styles.cta}>
                <HandIcon />
                Next folder
              </span>
            )}
          </Front>
        </div>

        {several && (
          <p className={styles.hint} data-gone={touched || undefined} aria-hidden="true">
            <HandIcon />
            <span>
              <span className={styles.click}>Click</span>
              <span className={styles.tap}>Tap</span> the box to pull <b>the next folder</b>
            </span>
          </p>
        )}
      </div>

      <div className={styles.card} style={colorsOf(selected)}>
        <p className={`mono ${styles.cardTab}`} aria-hidden="true">
          {twoDigits(selected + 1)} / {folders[selected].shortName}
        </p>
        <div className={styles.cardBody}>
          {/* All the texts share one spot, so the card always fits the longest one and never jumps.
              Changes are read aloud only after the visitor starts choosing files. */}
          <div className={styles.texts} aria-live={touched ? "polite" : "off"}>
            {folders.map((folder, i) => (
              <article key={folder.name} data-shown={i === selected || undefined}>
                <p className="kicker">{countOf(folder)}</p>
                <h2>{folder.name}</h2>
                <ul className={styles.list}>
                  {folder.workshops.map((workshop, j) => {
                    const open = openTitle === workshop.title;
                    const id = `workshop-${i}-${j}`;
                    return (
                      <li key={workshop.title} data-open={open || undefined}>
                        <h3>
                          <button
                            type="button"
                            aria-expanded={open}
                            aria-controls={id}
                            onClick={() => toggle(workshop.title)}
                          >
                            <span>
                              {workshop.title}
                              <small>{workshop.date}</small>
                            </span>
                            <i className={styles.icon} aria-hidden="true" />
                          </button>
                        </h3>
                        <p id={id} hidden={!open}>
                          {workshop.description}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </article>
            ))}
          </div>
          {several && (
            <div className={styles.cardFoot}>
              <span className="mono">
                Folder {twoDigits(selected + 1)} of {twoDigits(count)}
              </span>
              <button type="button" onClick={pickNext}>
                Next folder →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function HandIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L4.6 15a1.6 1.6 0 0 1 2.6-1.8L9 15" />
    </svg>
  );
}
