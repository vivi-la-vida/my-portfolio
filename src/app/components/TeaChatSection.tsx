import { SocialLinks } from "@/components/portfolio/SocialLinks";
import { ContactDraftForm } from "./ContactDraftForm";
import styles from "../home.module.css";

export function TeaChatSection() {
  return (
    <section className={styles.tea} aria-labelledby="tea-chat-heading">
      <ContactDraftForm />
      <div className={styles.postcardSocials}>
        <h2 id="tea-chat-heading">
          <span className={styles.visuallyHidden}>Tea Chat</span>
          <span className={styles.teaTitle} aria-hidden="true">
            <span className={styles.coffee}><span>Tea</span><s>Coffee</s></span> Chat?
            <svg viewBox="0 0 44 48">
              <path d="M7 19q11-4 23 0v15q-1 8-11 8T7 34zm23 3q12-4 11 4-1 6-11 7M14 14c6-5-5-5 1-10m8 10c5-5-5-5 1-10" />
            </svg>
          </span>
        </h2>
        <p>Feel free to reach out and get in touch! Always happy to chat, whether it&apos;s about games, journaling, or what food you like~</p>
        <SocialLinks className={styles.stamps} />
      </div>
    </section>
  );
}
