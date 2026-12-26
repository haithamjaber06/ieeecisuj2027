"use client";

import { Fragment, useRef } from "react";
import { useActiveStep } from "@/hooks/useActiveStep";
import ChipLayers, { LAYERS } from "./ChipLayers";
import styles from "./TeamStack.module.css";

const twoDigits = (number) => String(number).padStart(2, "0");

// The teams, one per chip layer. Scrolling through them takes the chip apart.
export default function TeamStack({ teams, year }) {
  const list = useRef(null);
  const active = useActiveStep(list);

  if (teams.length !== LAYERS.length) {
    throw new Error(
      `content/teams.json has ${teams.length} teams, but the chip drawing has ${LAYERS.length} layers. ` +
        "Change the layers in components/TeamStack/ChipLayers.jsx to match.",
    );
  }

  const layerNumber = (i) => twoDigits(LAYERS.length - i); // the top layer is 07

  return (
    <section className={`wrap ${styles.section}`} aria-labelledby="teams">
      <div className={styles.drawing}>
        <ChipLayers active={active} year={year} />
        <p className={`mono ${styles.caption}`} aria-hidden="true">
          Layer {layerNumber(active)} / {twoDigits(LAYERS.length)} · {LAYERS[active].name}
        </p>
      </div>

      <div className={styles.text}>
        <div className={styles.head}>
          <p className="kicker">The teams</p>
          <h2 id="teams">Inside the chapter.</h2>
          <p className="hint">
            Scroll to take the chip apart. Every layer is a team, and it takes all of them to run.
          </p>
        </div>
        <ul ref={list} className={styles.steps}>
          {teams.map((team, i) => (
            <li key={team.id} className={styles.step} data-active={i === active || undefined}>
              <p className="kicker">
                Layer {layerNumber(i)} · {LAYERS[i].name}
              </p>
              <h3>{team.name}</h3>
              <p>{team.description}</p>
              {team.ledBy.length > 0 && (
                <p className={`mono ${styles.leads}`}>
                  Led by
                  {team.ledBy.map((name, n) => (
                    <Fragment key={n}>
                      {" · "}
                      <span>{name}</span>
                    </Fragment>
                  ))}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
