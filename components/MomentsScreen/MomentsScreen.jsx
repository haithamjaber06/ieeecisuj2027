"use client";

import { useRef, useState } from "react";
import Photo from "@/components/Photo/Photo";
import { useAutoStep } from "@/hooks/useAutoStep";
import styles from "./MomentsScreen.module.css";

const twoDigits = (number) => String(number).padStart(2, "0");

// Team photos on a screen with a stand. They change by themselves until the visitor uses the buttons.
export default function MomentsScreen({ moments }) {
  const screen = useRef(null);
  const count = moments.length;
  const several = count > 1;

  // "loaded" lists the photos on the page so far: the current one, the next one, and any seen before.
  // The others aren't downloaded until they're needed.
  const [{ index, loaded }, setState] = useState({ index: 0, loaded: [0, 1] });
  const [touched, setTouched] = useState(false); // true after the visitor's first click or tap

  const move = (step) =>
    setState((old) => {
      const next = (old.index + step + count) % count;
      return { index: next, loaded: [...new Set([...old.loaded, next, (next + 1) % count])] };
    });

  const pick = (step) => {
    setTouched(true);
    move(step);
  };

  useAutoStep(screen, () => move(1), { delay: 4500, enabled: several && !touched });

  return (
    <div className={styles.stage}>
      <div className={styles.monitor}>
        <div ref={screen} className={styles.frame}>
          <i className={`${styles.cap} ${styles.capLeft}`} />
          <i className={`${styles.cap} ${styles.capRight}`} />
          <div className={styles.screen}>
            {moments.map((moment, i) => (
              <div
                key={i}
                className={styles.shot}
                data-shown={i === index || undefined}
                aria-hidden={i !== index}
              >
                {loaded.includes(i) && <Photo photo={moment} alt={moment.title} seed={i + 1} />}
              </div>
            ))}
            <span className={styles.rec} aria-hidden="true">
              REC · LIVE
            </span>
          </div>
        </div>
        {/* EID, the mascot, takes a photo of the screen. Decoration only, so alt is empty. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.eid} src="/images/eid-camera.webp" alt="" width={447} height={800} loading="lazy" decoding="async" />
        <div className={styles.stand} aria-hidden="true">
          <div className={styles.plate} />
          <div className={styles.pole}>
            <i className={styles.collar} />
            <i className={`${styles.knob} ${styles.knobLeft}`} />
            <i className={styles.lever} />
            <i className={`${styles.collar} ${styles.collarLow}`} />
            <i className={`${styles.knob} ${styles.knobRight}`} />
          </div>
        </div>
      </div>

      <div className={styles.controls}>
        {/* Read aloud only after the visitor starts using the buttons */}
        <p className="mono" aria-live={touched ? "polite" : "off"}>
          {several && `Moment ${twoDigits(index + 1)} / ${twoDigits(count)} · `}
          {moments[index].title}
        </p>
        {several && (
          <div className={styles.buttons}>
            <button type="button" aria-label="Previous moment" onClick={() => pick(-1)}>
              ←
            </button>
            <button type="button" aria-label="Next moment" onClick={() => pick(1)}>
              →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
