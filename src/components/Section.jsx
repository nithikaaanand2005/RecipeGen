import React from "react";

export default function Section({ title, children }) {
  return (
    <section style={{ margin: "2rem 0" }}>
      <h2 style={{ marginBottom: "1rem", color: "#ff7043", fontWeight: 700 }}>{title}</h2>
      <div style={{ display: "flex", overflowX: "auto", gap: "1rem", paddingBottom: "0.5rem" }}>
        {children}
      </div>
    </section>
  );
} 