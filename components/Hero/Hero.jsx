import Link from "next/link";
import ClockTower from "@/components/ClockTower/ClockTower";
import SocialLinks from "@/components/SocialLinks/SocialLinks";
import { site } from "@/lib/content";
import Headline from "./Headline";
import styles from "./Hero.module.css";

// The top of the Home page: the chapter's name, two buttons, the social links and the clock tower.
export default function Hero() {
  return (
    <div className={styles.top}>
      <p className={`mono ${styles.motto}`}>“{site.tagline}”</p>
      <div className={styles.hero}>
        <div>
          <Headline />
          <div className={styles.buttons}>
            <Link className="btn btn-sky" href="/join">
              Join the chapter
            </Link>
            <Link className="btn btn-ghost" href="/events">
              Explore Events →
            </Link>
          </div>
          <SocialLinks links={site.social} />
        </div>
        <ClockTower />
      </div>
    </div>
  );
}
