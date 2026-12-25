import CountUp from "@/components/CountUp/CountUp";
import styles from "./Stats.module.css";

// The row of numbers on the Home page. The layout is made for five.
export default function Stats({ stats }) {
  return (
    <dl className={styles.stats} aria-label="The chapter in numbers">
      {stats.map((stat) => (
        <div key={stat.label}>
          <dt>
            <CountUp value={stat.value} />
          </dt>
          <dd>{stat.label}</dd>
        </div>
      ))}
    </dl>
  );
}
