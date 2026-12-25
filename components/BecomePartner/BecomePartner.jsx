import styles from "./BecomePartner.module.css";

const SUBJECT = "Partnership with IEEE CIS UJ";

// The panel that invites companies to write to the chapter. The button opens an email.
export default function BecomePartner({ email }) {
  return (
    <section className={styles.panel} aria-labelledby="become-partner">
      <div>
        <h2 id="become-partner">Become a partner.</h2>
        <p>
          Reach hundreds of AI students at the University of Jordan. Tell us about your organisation
          and how you’d like to work with us.
        </p>
      </div>
      <div className={styles.contact}>
        <a className="btn btn-sky" href={`mailto:${email}?subject=${encodeURIComponent(SUBJECT)}`}>
          Contact us
        </a>
        <span>{email}</span>
      </div>
    </section>
  );
}
