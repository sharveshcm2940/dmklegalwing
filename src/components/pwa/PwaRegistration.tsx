"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

export default function PwaRegistration() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallBanner, setShowInstallBanner] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // 1. Register Service Worker
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker
          .register("/sw.js", { scope: "/" })
          .then((registration) => {
            console.debug("[PWA] Service Worker registered:", registration.scope);
          })
          .catch((error) => {
            console.debug("[PWA] Service Worker registration failed:", error);
          });
      });
    }

    // 2. Check if already running in standalone mode (installed)
    if (
      typeof window !== "undefined" &&
      (window.matchMedia("(display-mode: standalone)").matches ||
        (window.navigator as unknown as { standalone?: boolean }).standalone)
    ) {
      setIsInstalled(true);
      return;
    }

    // 3. Listen for beforeinstallprompt event
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      const promptEvent = e as BeforeInstallPromptEvent;
      setDeferredPrompt(promptEvent);

      // Only show if not dismissed in current session
      const dismissed = sessionStorage.getItem("dmk_pwa_dismissed");
      if (dismissed !== "1") {
        setShowInstallBanner(true);
      }
    };

    const handleAppInstalled = () => {
      setShowInstallBanner(false);
      setDeferredPrompt(null);
      setIsInstalled(true);
      sessionStorage.setItem("dmk_pwa_dismissed", "1");
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    try {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        setShowInstallBanner(false);
      }
      setDeferredPrompt(null);
    } catch (err) {
      console.warn("[PWA] Install prompt error:", err);
    }
  };

  const handleDismiss = () => {
    setShowInstallBanner(false);
    sessionStorage.setItem("dmk_pwa_dismissed", "1");
  };

  if (isInstalled || !showInstallBanner || !deferredPrompt) {
    return null;
  }

  return (
    <aside
      aria-label="Install DMK Legal Wing Application"
      style={{
        position: "fixed",
        bottom: "1.25rem",
        right: "1.25rem",
        zIndex: 9999,
        maxWidth: "380px",
        width: "calc(100vw - 2.5rem)",
        background: "#151515",
        color: "#f8f5ef",
        borderRadius: "10px",
        padding: "1rem 1.15rem",
        boxShadow: "0 12px 36px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.12)",
        display: "flex",
        alignItems: "center",
        gap: "0.85rem",
        animation: "pwaSlideIn 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      <style>{`
        @keyframes pwaSlideIn {
          from { transform: translateY(120%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>

      <div
        style={{
          width: "44px",
          height: "44px",
          borderRadius: "8px",
          background: "#000",
          border: "1px solid rgba(255, 255, 255, 0.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          overflow: "hidden",
        }}
      >
        <Image
          src="/icons/icon-192.png"
          alt="DMK Legal Wing Icon"
          width={36}
          height={36}
          style={{ objectFit: "contain" }}
        />
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: "0.88rem",
            fontWeight: 700,
            lineHeight: 1.25,
            color: "#fff",
            fontFamily: "var(--f-source, sans-serif)",
          }}
        >
          DMK Legal Wing App
        </div>
        <div
          style={{
            fontSize: "0.76rem",
            color: "#aaa",
            lineHeight: 1.3,
            marginTop: "2px",
          }}
        >
          செயலியை நிறுவுக · Install for quick offline access
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", flexShrink: 0 }}>
        <button
          onClick={handleInstallClick}
          style={{
            background: "#b82329",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            padding: "0.45rem 0.85rem",
            fontSize: "0.8rem",
            fontWeight: 600,
            cursor: "pointer",
            letterSpacing: "0.02em",
          }}
        >
          Install
        </button>

        <button
          onClick={handleDismiss}
          aria-label="Dismiss banner"
          style={{
            background: "transparent",
            color: "#888",
            border: "none",
            borderRadius: "4px",
            padding: "0.35rem 0.45rem",
            fontSize: "1.1rem",
            cursor: "pointer",
            lineHeight: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          ×
        </button>
      </div>
    </aside>
  );
}
