"use client";

import { useState } from "react";

const email = "g@doesdesignwork.com";

export default function ContactEmail() {
  const [status, setStatus] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied");
    } catch {
      setStatus("Please select and copy the email address manually.");
    }
  }

  return (
    <div style={{ marginBlock: "clamp(24px, 4vw, 48px)", userSelect: "text" }}>
      <p style={{ margin: "0 0 8px", fontSize: "0.875rem" }}>Email me directly</p>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 20px" }}>
        <a href={`mailto:${email}`} style={{ fontSize: "clamp(1.125rem, 2.5vw, 2rem)", fontWeight: 600, overflowWrap: "anywhere", minWidth: 0, textDecoration: "underline", textUnderlineOffset: "4px", userSelect: "text" }}>{email}</a>
        <button type="button" onClick={copyEmail} style={{ font: "inherit", color: "inherit", background: "transparent", border: "1px solid currentColor", padding: "10px 14px", cursor: "pointer" }}>Copy email</button>
        <span role="status" style={{ fontSize: "0.875rem" }}>{status}</span>
      </div>
    </div>
  );
}
