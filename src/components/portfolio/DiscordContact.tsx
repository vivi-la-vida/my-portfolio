"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./portfolio-footer.module.css";

const username = "vivilavida";

export function DiscordContact({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState("");
  const dismiss = useRef(0);

  useEffect(() => () => window.clearTimeout(dismiss.current), []);

  async function copyUsername() {
    window.clearTimeout(dismiss.current);
    try {
      await navigator.clipboard.writeText(username);
      setMessage(`Copied: ${username}`);
      dismiss.current = window.setTimeout(() => setMessage(""), 2000);
    } catch {
      setMessage(`Discord: ${username}`);
    }
  }

  return (
    <div className={styles.discord}>
      <button type="button" onClick={copyUsername} aria-label="Copy Discord username" title={`Discord: ${username}`}>
        {children}
      </button>
      <span className={styles.discordStatus} role="status">{message}</span>
    </div>
  );
}
