"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Item = { text: string; href: string };

export default function AnnouncementBar({ items, dismissLabel, label }: { items: Item[]; dismissLabel: string; label: string }) {
  const key = "dmklw-announce-" + hash(items.map((i) => i.text).join("|"));
  const [hidden, setHidden] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    try {
      if (localStorage.getItem(key) === "1") setHidden(true);
    } catch {
      /* storage unavailable */
    }
  }, [key]);

  useEffect(() => {
    if (items.length < 2) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % items.length), 7000);
    return () => clearInterval(t);
  }, [items.length]);

  if (hidden || items.length === 0) return null;
  const item = items[index];

  return (
    <div className="announce" role="region" aria-label={label}>
      <div className="wrap announce__inner">
        <span className="announce__tag">{label}</span>
        <p className="announce__text" aria-live="polite" key={index}>
          {item.href ? <Link href={item.href}>{item.text}</Link> : item.text}
        </p>
        {items.length > 1 && (
          <span className="announce__count" aria-hidden="true">
            {index + 1}/{items.length}
          </span>
        )}
        <button
          type="button"
          className="announce__close"
          aria-label={dismissLabel}
          onClick={() => {
            setHidden(true);
            try {
              localStorage.setItem(key, "1");
            } catch {
              /* ignore */
            }
          }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}
