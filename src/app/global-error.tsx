"use client";

// Last-resort boundary for errors in the root layout itself. It replaces the
// whole document, so it uses inline styles only.
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Georgia, serif", background: "#f8f5ef", color: "#151515" }}>
        <div style={{ height: 12, background: "linear-gradient(#151515 50%, #ed1c24 50%)" }} />
        <main style={{ maxWidth: 640, margin: "0 auto", padding: "15vh 24px" }}>
          <p style={{ color: "#b5121b", letterSpacing: "0.14em", textTransform: "uppercase", fontSize: 13, fontFamily: "system-ui, sans-serif" }}>
            DMK Legal Wing
          </p>
          <h1 style={{ fontSize: 36, fontWeight: 400, margin: "12px 0" }}>The website is temporarily unavailable.</h1>
          <p lang="ta" style={{ color: "#77736e" }}>
            இணையதளம் தற்காலிகமாகக் கிடைக்கவில்லை. சிறிது நேரம் கழித்து முயற்சிக்கவும்.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{ marginTop: 24, padding: "12px 20px", background: "#151515", color: "#fff", border: 0, cursor: "pointer", fontSize: 15 }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
