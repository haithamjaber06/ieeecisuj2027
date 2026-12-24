"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styles from "./Nav.module.css";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/team", label: "Team" },
  { href: "/partners", label: "Partners" },
  { href: "/workshops", label: "Workshops & moments" },
  { href: "/faq", label: "FAQ" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  // Lighthouse opens pages as /events.html, so drop the ending before comparing.
  const pathname = usePathname().replace(/\.html$/, "");
  const burgerRef = useRef(null);

  // While the phone menu is open, Escape closes it.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      burgerRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <nav className={`${styles.nav} ${open ? styles.open : ""}`} aria-label="Main">
      <div className={`wrap ${styles.bar}`}>
        <Link className={styles.brand} href="/" aria-label="IEEE CIS UJ, home" onClick={close}>
          <Image src="/logos/ieee-cis-uj.webp" alt="" width={131} height={48} preload />
        </Link>
        <button
          ref={burgerRef}
          type="button"
          className={styles.burger}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
        <ul className={styles.links} id="menu">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} aria-current={pathname === href ? "page" : undefined} onClick={close}>
                {label}
              </Link>
            </li>
          ))}
          {/* Phones only: the button in the bar is hidden there. */}
          <li className={styles.joinItem}>
            <Link className="btn btn-sky" href="/join" onClick={close}>
              Join the chapter
            </Link>
          </li>
        </ul>
        {/* Goes to the badge on the Team page once the badge is built. */}
        <Link className={`btn btn-sky ${styles.join}`} href="/join">
          Join the chapter
        </Link>
      </div>
    </nav>
  );
}
