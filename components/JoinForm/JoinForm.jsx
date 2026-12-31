"use client";

import { useEffect, useRef, useState } from "react";
import { checkAll, checkAnswer, cleanPhone, NO_SKILL, YEARS } from "./rules";
import styles from "./JoinForm.module.css";

// Reads the form as { name: "…", email: "…" }, without spaces at the ends.
const readAnswers = (form) =>
  Object.fromEntries([...new FormData(form)].map(([name, value]) => [name, value.trim()]));

// Sends the answers to the Google Form. Google never lets another site read its reply ("no-cors"),
// so this only fails when there's no connection.
function send(answers, { formId, fields }) {
  const body = new URLSearchParams();
  const toSend = {
    ...answers,
    phone: cleanPhone(answers.phone),
    skill: answers.hasSkill === "yes" ? answers.skill : NO_SKILL,
  };
  for (const [name, entry] of Object.entries(fields)) body.set(entry, toSend[name]);
  return fetch(`https://docs.google.com/forms/d/e/${formId}/formResponse`, {
    method: "POST",
    mode: "no-cors",
    body,
    signal: AbortSignal.timeout(20000),
  });
}

// The join form.
// - teams: the names to choose from
// - google: where the answers go ({ formId, fields } from site.json)
// - instagram: the link shown after sending
export default function JoinForm({ teams, google, instagram }) {
  const [problems, setProblems] = useState({});
  const [hasSkill, setHasSkill] = useState(false);
  const [status, setStatus] = useState("filling"); // filling, sending, failed or sent
  const [firstName, setFirstName] = useState("");
  const thanks = useRef(null);
  const busy = useRef(false); // stops a fast double click from sending twice

  useEffect(() => {
    if (status === "sent") thanks.current.focus();
  }, [status]);

  // Checks a question when the visitor leaves it, but doesn't complain about one they skipped.
  const onBlur = ({ target }) => {
    if (!target.name || (!target.value.trim() && !problems[target.name])) return;
    const problem = checkAnswer(target.name, readAnswers(target.form));
    setProblems((old) => ({ ...old, [target.name]: problem }));
  };

  // A message goes away as soon as its answer is fixed.
  const onChange = ({ target }) => {
    if (!problems[target.name] || checkAnswer(target.name, readAnswers(target.form))) return;
    setProblems((old) => ({ ...old, [target.name]: "" }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const answers = readAnswers(form);

    const found = checkAll(answers);
    setProblems(found);
    const first = [...form.elements].find((field) => found[field.name]);
    if (first) return first.focus();

    setFirstName(answers.name.split(/\s+/)[0]);
    // Only a bot fills in the hidden "website" question. It sees the thank-you, but nothing is sent.
    if (answers.website) return setStatus("sent");
    busy.current = true;
    setStatus("sending");
    try {
      if (!google.formId) throw new Error("The join form isn't connected to Google yet (see site.json).");
      await send(answers, google);
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
    busy.current = false;
  };

  if (status === "sent") {
    return (
      <div className={styles.sent} ref={thanks} tabIndex={-1}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4.5 12.5l5 5 10-11" />
        </svg>
        <h2>Thank you, {firstName}!</h2>
        <p>Your application is on its way to the team. We’ll contact you by email or phone.</p>
        {instagram && (
          <p>
            Haven’t heard from us? Message us on{" "}
            <a href={instagram} target="_blank" rel="noopener">
              Instagram
            </a>
            .
          </p>
        )}
      </div>
    );
  }

  // What every question needs, so that its message is shown and read aloud
  const field = (name) => ({
    id: `join-${name}`,
    name,
    "aria-invalid": Boolean(problems[name]),
    "aria-describedby": problems[name] ? `join-${name}-problem` : undefined,
  });
  const problem = (name) =>
    problems[name] && (
      <p className={styles.problem} id={`join-${name}-problem`}>
        {problems[name]}
      </p>
    );

  return (
    <form className={styles.form} onSubmit={onSubmit} onBlur={onBlur} onChange={onChange} noValidate>
      <div className={styles.field}>
        <label htmlFor="join-name">Full name</label>
        <input {...field("name")} type="text" autoComplete="name" maxLength={100} required />
        {problem("name")}
      </div>
      <div className={styles.field}>
        <label htmlFor="join-email">University email</label>
        <input {...field("email")} type="email" autoComplete="email" placeholder="abc0123456@ju.edu.jo" maxLength={100} required />
        {problem("email")}
      </div>
      <div className={styles.field}>
        <label htmlFor="join-phone">Phone number</label>
        <input {...field("phone")} type="tel" autoComplete="tel" placeholder="079 123 4567" maxLength={25} required />
        {problem("phone")}
      </div>
      <div className={styles.field}>
        <label htmlFor="join-major">Major</label>
        <input {...field("major")} type="text" autoComplete="off" maxLength={100} required />
        {problem("major")}
      </div>
      <div className={styles.field}>
        <label htmlFor="join-year">Year</label>
        <select {...field("year")} defaultValue="" required>
          <option value="" disabled>Choose your year</option>
          {YEARS.map((year) => <option key={year}>{year}</option>)}
        </select>
        {problem("year")}
      </div>
      <div className={styles.field}>
        <label htmlFor="join-team">Team you’d like to join</label>
        <select {...field("team")} defaultValue="" required>
          <option value="" disabled>Choose a team</option>
          {teams.map((team) => <option key={team}>{team}</option>)}
          <option>Not sure yet</option>
        </select>
        {problem("team")}
      </div>
      <div className={`${styles.field} ${styles.wide}`}>
        <label htmlFor="join-why">Why do you want to join?</label>
        <textarea {...field("why")} rows={4} maxLength={600} placeholder="A sentence or two is enough." required />
        {problem("why")}
      </div>

      <fieldset className={`${styles.field} ${styles.wide}`}>
        <legend>Is there a skill you’d enjoy sharing with the team?</legend>
        <div className={styles.choices}>
          <label>
            <input type="radio" name="hasSkill" value="no" checked={!hasSkill} onChange={() => setHasSkill(false)} />
            <span>Not yet, I’m here to learn</span>
          </label>
          <label>
            <input type="radio" name="hasSkill" value="yes" checked={hasSkill} onChange={() => setHasSkill(true)} />
            <span>Yes, I have one</span>
          </label>
        </div>
        {hasSkill && (
          <>
            <label className={styles.skill} htmlFor="join-skill">Which skill?</label>
            <input {...field("skill")} type="text" autoComplete="off" placeholder="Design, video editing, writing, coding…" maxLength={200} />
            {problem("skill")}
          </>
        )}
      </fieldset>

      {/* A trap for bots. People never see it. */}
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor="join-website">Leave this empty</label>
        <input id="join-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={`${styles.wide} ${styles.end}`}>
        <button className="btn btn-sky" type="submit" aria-disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send my application"}
        </button>
        <p className={styles.privacy}>Only the chapter’s board sees your answers, and only to contact you about joining.</p>
        <p className={styles.failed} role="alert">
          {status === "failed" && "That didn’t send. Your answers are still here: check your connection and try again."}
        </p>
      </div>
    </form>
  );
}
