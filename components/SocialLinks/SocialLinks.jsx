import styles from "./SocialLinks.module.css";

// The names must match the "social" list in content/site.json.
const ICONS = [
  {
    id: "instagram",
    name: "Instagram",
    drawing: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </>
    ),
  },
  {
    id: "facebook",
    name: "Facebook",
    drawing: (
      <path d="M14 21v-8h3l.5-3.5H14V7.5c0-1 .4-1.8 1.9-1.8H18V2.6C17.6 2.5 16.4 2.4 15 2.4c-3 0-4.6 1.8-4.6 4.9v2.2H7.5V13h2.9v8" />
    ),
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    drawing: <path d="M5 10v10M5 5.5v.1M10 20v-10M10 14c0-2.5 1.5-4 3.5-4S17 11.5 17 14v6" />,
  },
  {
    id: "youtube",
    name: "YouTube",
    drawing: (
      <>
        <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
        <path d="M10 9.5v5l4.5-2.5z" fill="currentColor" />
      </>
    ),
  },
];

// The chapter's social media icons. An empty link hides its icon.
export default function SocialLinks({ links }) {
  const shown = ICONS.filter(({ id }) => links[id]);
  if (shown.length === 0) return null;

  return (
    <ul className={styles.list} aria-label="Social media">
      {shown.map(({ id, name, drawing }) => (
        <li key={id}>
          <a href={links[id]} target="_blank" rel="noopener" aria-label={`${name} (opens in a new tab)`}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {drawing}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
