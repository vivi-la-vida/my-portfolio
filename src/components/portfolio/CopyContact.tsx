"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./portfolio-footer.module.css";

export function CopyContact({ children, label, value, copyLabel }: {
  children: ReactNode;
  label: string;
  value: string;
  copyLabel: string;
}) {
  const [message, setMessage] = useState("");
  const dismiss = useRef(0);

  useEffect(() => () => window.clearTimeout(dismiss.current), []);

  async function copyValue() {
    window.clearTimeout(dismiss.current);
    try {
      await navigator.clipboard.writeText(value);
      setMessage(`Copied: ${value}`);
      dismiss.current = window.setTimeout(() => setMessage(""), 2000);
    } catch {
      setMessage(`${label}: ${value}`);
    }
  }

  return (
    <div className={styles.copyContact}>
      <button type="button" onClick={copyValue} aria-label={copyLabel} title={`${label}: ${value}`}>
        {children}
      </button>
      <span className={styles.copyStatus} role="status">{message}</span>
    </div>
  );
}
