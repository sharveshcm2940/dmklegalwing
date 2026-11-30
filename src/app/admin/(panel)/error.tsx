"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function AdminError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div style={{ maxWidth: 560 }}>
      <h1 style={{ fontSize: "1.5rem" }}>Something went wrong</h1>
      <p className="a-alert a-alert--error">
        This screen could not be loaded. Your saved content is safe. Try again, or return to the dashboard.
        {error.digest && (
          <>
            <br />
            <small>Reference: {error.digest}</small>
          </>
        )}
      </p>
      <div className="a-actions">
        <button type="button" className="a-btn a-btn--primary" onClick={() => reset()}>
          Try again
        </button>
        <Link href="/admin" className="a-btn a-btn--secondary">
          Dashboard
        </Link>
      </div>
    </div>
  );
}
