import styles from "./JoinSteps.module.css";

const STEPS = [
  // When the badge is built, step 1 becomes: "Pull the badge below to open it, then send us your details."
  { title: "Fill in the form", text: "Open the form and send us your details." },
  { title: "Get a confirmation", text: "We send you a confirmation message." },
  { title: "Welcome to the team", text: "That’s it. You’re part of IEEE CIS UJ." },
];

// What happens after someone joins, in three numbered steps.
export default function JoinSteps() {
  return (
    <section aria-labelledby="join-steps">
      <div className={styles.head}>
        <h2 id="join-steps">What happens after you join.</h2>
        <p className="kicker">Join us</p>
      </div>
      <ol className={styles.steps}>
        {STEPS.map((step, i) => (
          <li key={step.title}>
            <span className={styles.number} aria-hidden="true">
              {i + 1}
            </span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
