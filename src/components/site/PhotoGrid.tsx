"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type Photo = { id: string; url: string; width?: number | null; height?: number | null; caption?: string; date?: string };

export default function PhotoGrid({ photos, labels }: { photos: Photo[]; labels: { close: string; previous: string; next: string } }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (open === null) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      lastTrigger.current?.focus();
    };
  }, [open, go]);

  // basic swipe support
  const touchX = useRef<number | null>(null);

  const current = open === null ? null : photos[open];

  return (
    <>
      <div className="masonry">
        {photos.map((p, i) => (
          <figure key={p.id} className="masonry__item" data-reveal="clip" style={{ ["--d" as string]: i % 3 }}>
            <button
              type="button"
              onClick={(e) => {
                lastTrigger.current = e.currentTarget;
                setOpen(i);
              }}
              aria-label={p.caption || `Photograph ${i + 1}`}
            >
              <img src={p.url} alt={p.caption || ""} width={p.width ?? undefined} height={p.height ?? undefined} loading="lazy" />
            </button>
            {p.caption && <figcaption>{p.caption}</figcaption>}
          </figure>
        ))}
      </div>

      {current && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={current.caption || "Photograph"}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="lightbox__top">
            <span>
              {open! + 1} / {photos.length}
              {current.date ? ` · ${current.date}` : ""}
            </span>
            <button ref={closeRef} type="button" onClick={() => setOpen(null)} aria-label={labels.close}>
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
          <div className="lightbox__stage" onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
            <img key={current.id} src={current.url} alt={current.caption || ""} />
            {photos.length > 1 && (
              <>
                <button type="button" className="lightbox__prev" onClick={() => go(-1)} aria-label={labels.previous}>
                  <svg width="18" height="10" viewBox="0 0 18 10" aria-hidden="true" style={{ transform: "scaleX(-1)" }}>
                    <path d="M0 5h16M12 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </button>
                <button type="button" className="lightbox__next" onClick={() => go(1)} aria-label={labels.next}>
                  <svg width="18" height="10" viewBox="0 0 18 10" aria-hidden="true">
                    <path d="M0 5h16M12 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </button>
              </>
            )}
          </div>
          <p className="lightbox__caption">{current.caption}</p>
        </div>
      )}
    </>
  );
}
