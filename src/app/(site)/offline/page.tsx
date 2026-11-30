import type { Metadata } from "next";
import Link from "next/link";
import RetryButton from "./RetryButton";

export const metadata: Metadata = {
  title: "Offline · இணைய இணைப்பு இல்லை",
  description: "You are currently offline. Pages you have previously visited remain available.",
};

export default function OfflinePage() {
  return (
    <div className="s-container" style={{ padding: "4rem 1rem", minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          maxWidth: "640px",
          width: "100%",
          background: "#fff",
          border: "1px solid var(--c-rule, #dcd4c3)",
          borderRadius: "8px",
          padding: "2.5rem 2rem",
          boxShadow: "0 8px 30px rgba(0, 0, 0, 0.06)",
          textAlign: "center",
        }}
      >
        <div style={{ display: "inline-flex", justifyContent: "center", marginBottom: "1.5rem" }}>
          <div
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "50%",
              background: "rgba(184, 35, 41, 0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(184, 35, 41, 0.2)",
            }}
          >
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#b82329"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="1" y1="1" x2="23" y2="23"></line>
              <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"></path>
              <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"></path>
              <path d="M10.71 5.05A16 16 0 0 1 22.58 9"></path>
              <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"></path>
              <path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path>
              <line x1="12" y1="20" x2="12.01" y2="20"></line>
            </svg>
          </div>
        </div>

        <span
          style={{
            display: "inline-block",
            fontSize: "0.75rem",
            textTransform: "uppercase",
            letterSpacing: "0.15em",
            fontWeight: 700,
            color: "#b82329",
            marginBottom: "0.5rem",
          }}
        >
          No Connection · இணைய இணைப்பு இல்லை
        </span>

        <h1
          style={{
            fontSize: "1.75rem",
            fontFamily: "var(--f-baskerville, serif)",
            color: "#151515",
            margin: "0 0 0.5rem",
            fontWeight: 700,
          }}
        >
          நீங்கள் தற்போது ஆஃப்லைனில் உள்ளீர்கள்
        </h1>

        <h2
          style={{
            fontSize: "1.1rem",
            color: "#555",
            fontWeight: 500,
            margin: "0 0 1.25rem",
          }}
        >
          You are currently offline
        </h2>

        <p
          style={{
            color: "#666",
            fontSize: "0.95rem",
            lineHeight: 1.6,
            marginBottom: "1.75rem",
          }}
        >
          இணைய இணைப்பு துண்டிக்கப்பட்டுள்ளது. நீங்கள் இதற்கு முன் பார்வையிட்ட பக்கங்கள் மற்றும் தரவுகள் உங்கள் சாதனத்தில் பாதுகாப்பாக சேமிக்கப்பட்டுள்ளன. இணைப்பு கிடைத்ததும் பக்கத்தைப் புதுப்பிக்கவும்.
        </p>

        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "2rem" }}>
          <RetryButton />

          <Link
            href="/"
            style={{
              padding: "0.75rem 1.5rem",
              background: "#151515",
              color: "#fff",
              borderRadius: "4px",
              fontWeight: 600,
              fontSize: "0.9rem",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            முகப்பு / Home
          </Link>
        </div>

        <div style={{ borderTop: "1px solid var(--c-rule, #eae2d2)", paddingTop: "1.25rem" }}>
          <div style={{ fontSize: "0.85rem", color: "#777", marginBottom: "0.75rem", fontWeight: 600 }}>
            கிடைக்கக்கூடிய பக்கங்கள் / Quick Navigation:
          </div>
          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/news" style={{ fontSize: "0.85rem", color: "#b82329", textDecoration: "underline" }}>
              செய்திகள் (News)
            </Link>
            <span style={{ color: "#ccc" }}>•</span>
            <Link href="/activities" style={{ fontSize: "0.85rem", color: "#b82329", textDecoration: "underline" }}>
              நிகழ்வுகள் (Activities)
            </Link>
            <span style={{ color: "#ccc" }}>•</span>
            <Link href="/district-organisers" style={{ fontSize: "0.85rem", color: "#b82329", textDecoration: "underline" }}>
              அமைப்பாளர்கள் (Organisers)
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
