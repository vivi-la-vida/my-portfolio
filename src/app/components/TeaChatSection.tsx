import Link from "next/link";
import styles from "../home.module.css";

const stamps = [
  { href: "https://www.linkedin.com/in/viviannamo/", label: "LinkedIn", icon: "M5 9v12M5 4v1M11 21V9m0 5c1-6 9-6 9 0v7" },
  { href: "mailto:vkm9594@nyu.edu", label: "Email", icon: "M3 6q8-1 18 0l-.3 13q-9 .5-17 0zM3 7l9 7 9-7" },
  { href: "/work", label: "Games and projects", icon: "M8 7h8q4 0 5 5l1 4q.5 4-3 3l-4-4H9l-4 4q-3 1-3-3l1-4q1-5 5-5zM7 9v5m-2-2.5h4m6 0h.2m3 2h.2" },
  { href: "/sandbox", label: "Artwork in the Sandbox", icon: "M4 7l4-.2 1.5-2.4h5L16 7l4 .2q1 0 1 2v8q0 2-2 2H5q-2 0-2-2V9q0-2 1-2zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0zM18 9h.1" },
];

export function TeaChatSection() {
  return (
    <section className={styles.tea} aria-labelledby="tea-chat-heading">
      <div>
        <h2 id="tea-chat-heading">
          <span className={styles.visuallyHidden}>Tea Chat</span>
          <span className={styles.teaTitle} aria-hidden="true">
            <span className={styles.coffee}><span>Tea</span><s>Coffee</s></span> Chat
            <svg viewBox="0 0 44 48">
              <path d="M7 19q11-4 23 0v15q-1 8-11 8T7 34zm23 3q12-4 11 4-1 6-11 7M14 14c6-5-5-5 1-10m8 10c5-5-5-5 1-10" />
            </svg>
          </span>
        </h2>
        <p>Feel free to reach out and get in touch! Always happy to chat</p>
      </div>
      <ul className={styles.stamps} aria-label="Contact and explore">
        {stamps.map(({ href, label, icon }) => (
          <li key={href}>
            <Link href={href} aria-label={label} title={label}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
