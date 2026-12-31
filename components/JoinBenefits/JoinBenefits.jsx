import styles from "./JoinBenefits.module.css";

const BENEFITS = [
  { title: "Real experience", text: "Plan events, build projects and solve problems with a team, beyond the classroom." },
  { title: "A strong network", text: "Meet industry professionals, academics, IEEE members and students who share your interests." },
  { title: "Mentorship", text: "Get guidance, constructive feedback and support as you learn and take on more." },
  { title: "Skills that stay", text: "Grow the communication, teamwork and critical thinking that employers value." },
];

// What members gain when they join the chapter.
export default function JoinBenefits() {
  return (
    <section aria-labelledby="join-benefits">
      <div className={styles.head}>
        <h2 id="join-benefits">What you gain when you join.</h2>
        <p className="kicker">Join us</p>
      </div>
      <ul className={styles.benefits}>
        {BENEFITS.map((benefit) => (
          <li key={benefit.title}>
            <h3>{benefit.title}</h3>
            <p>{benefit.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
