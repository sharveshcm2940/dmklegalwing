"use client";

import { useState } from "react";
import { SocialIcon } from "./ui";

export default function ShareLinks({ url, title, label }: { url: string; title: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const tt = encodeURIComponent(title);
  return (
    <div className="share" aria-label={label}>
      <a href={`https://wa.me/?text=${tt}%20${u}`} target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp">
        <SocialIcon name="whatsapp" />
      </a>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook">
        <SocialIcon name="facebook" />
      </a>
      <a href={`https://x.com/intent/post?url=${u}&text=${tt}`} target="_blank" rel="noopener noreferrer" aria-label="Share on X">
        <SocialIcon name="x" />
      </a>
      <button
        type="button"
        aria-label="Copy link"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {
            /* clipboard unavailable */
          }
        }}
      >
        <SocialIcon name="link" />
      </button>
      <span className="share__status" aria-live="polite">
        {copied ? "Link copied" : ""}
      </span>
    </div>
  );
}
