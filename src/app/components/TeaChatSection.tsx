import { SocialLinks } from "@/components/portfolio/SocialLinks";
import styles from "../home.module.css";

export function TeaChatSection() {
  return (
    <section className={styles.tea} aria-labelledby="tea-chat-heading">
      <div>
        <h2 id="tea-chat-heading">
          <span className={styles.visuallyHidden}>Tea Chat</span>
          <span className={styles.teaTitle} aria-hidden="true">
            <span className={styles.coffee}><span>Tea</span><s>Coffee</s></span> Chat?
            <svg viewBox="0 0 44 48">
              <path d="M7 19q11-4 23 0v15q-1 8-11 8T7 34zm23 3q12-4 11 4-1 6-11 7M14 14c6-5-5-5 1-10m8 10c5-5-5-5 1-10" />
            </svg>
          </span>
        </h2>
        <p>Feel free to reach out and get in touch! Always happy to chat, whether it&apos;s about games, journaling, or what food you&nbsp;like~</p>
      </div>
      <div className={styles.socialNote}>
        <SocialLinks className={styles.stamps} />
        <div className={styles.messageCallout}>
          <svg viewBox="0 0 52 62" aria-hidden="true">
            <path d="M49 59C21 60 7 39 9 7" strokeDasharray="1 5" />
            <path d="m2 14 7-11 8 10" />
          </svg>
          <span>Send a message!</span>
        </div>
      </div>
    </section>
  );
}
