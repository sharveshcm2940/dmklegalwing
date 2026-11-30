"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function SiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="err">
      <div className="wrap err__grid">
        <p className="err__code" aria-hidden="true">
          !
        </p>
        <div>
          <p className="eyebrow">Something went wrong</p>
          <h1 className="err__title">This page could not be loaded.</h1>
          <p className="err__ta" lang="ta">
            இந்தப் பக்கத்தை ஏற்ற இயலவில்லை. சிறிது நேரம் கழித்து மீண்டும் முயற்சிக்கவும்.
          </p>
          <p className="err__text">Please try again. If the problem continues, return to the home page.</p>
          <div className="err__actions">
            <button type="button" className="btn" onClick={() => reset()}>
              Try again
            </button>
            <Link href="/" className="link-arrow">
              Home · முகப்பு
            </Link>
          </div>
          {error.digest && <p className="err__ref">Reference: {error.digest}</p>}
        </div>
      </div>
    </section>
  );
}
