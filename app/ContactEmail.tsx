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
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 20px", marginBlock: "24px" }}>
      <button type="button" onClick={copyEmail} style={{ font: "inherit", color: "inherit", background: "transparent", border: "1px solid currentColor", padding: "10px 14px", cursor: "pointer" }}>
        Copy email
      </button>
      <span role="status" style={{ fontSize: "0.875rem" }}>{status}</span>
    </div>
  );
}
