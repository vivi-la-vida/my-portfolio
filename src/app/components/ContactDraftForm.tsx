"use client";

import type { FormEvent } from "react";
import { contactEmail } from "@/components/portfolio/links";
import styles from "../home.module.css";

export function ContactDraftForm() {
  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = encodeURIComponent(String(fields.get("subject")).trim().replace(/[\r\n]+/g, " "));
    const body = encodeURIComponent(
      `${String(fields.get("message")).trim()}\r\n\r\nFrom: ${String(fields.get("name")).trim()}\r\nReply to: ${fields.get("email")}`,
    );
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <form className={styles.contactForm} aria-labelledby="contact-heading" onSubmit={openDraft}>
      <h2 id="contact-heading">Get in touch</h2>
      <div className={styles.contactFields}>
        <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      </div>
      <label>Subject<input name="subject" required maxLength={120} /></label>
      <label>Your message<textarea name="message" required rows={4} /></label>
      <p id="contact-draft-help">Opens a draft in your email app. Review it and send when you’re ready.</p>
      <button type="submit" aria-describedby="contact-draft-help">Open email draft ↗</button>
    </form>
  );
}
