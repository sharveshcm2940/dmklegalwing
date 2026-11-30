"use client";

export default function RetryButton() {
  return (
    <button
      onClick={() => {
        if (typeof window !== "undefined") window.location.reload();
      }}
      style={{
        padding: "0.75rem 1.5rem",
        background: "#b82329",
        color: "#fff",
        border: "none",
        borderRadius: "4px",
        fontWeight: 600,
        fontSize: "0.9rem",
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: "0.5rem",
        boxShadow: "0 2px 6px rgba(184, 35, 41, 0.3)",
      }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l6.73-6.73" />
      </svg>
      மீண்டும் முயற்சிக்கவும் / Try Again
    </button>
  );
}
