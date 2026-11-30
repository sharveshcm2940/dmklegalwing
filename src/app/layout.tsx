import type { Metadata, Viewport } from "next";
import { Libre_Baskerville, Lora, Source_Sans_3, Noto_Sans_Tamil, Hind_Madurai } from "next/font/google";
import { getLang } from "@/lib/i18n";
import { getSettings } from "@/lib/settings";
import PwaRegistration from "@/components/pwa/PwaRegistration";
import "./globals.css";

const baskerville = Libre_Baskerville({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"], variable: "--f-baskerville", display: "swap" });
const lora = Lora({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--f-lora", display: "swap" });
const sourceSans = Source_Sans_3({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-source", display: "swap" });
const notoTamil = Noto_Sans_Tamil({ subsets: ["tamil"], weight: ["400", "500", "600", "700"], variable: "--f-noto-tamil", display: "swap" });
const hindMadurai = Hind_Madurai({ subsets: ["tamil", "latin"], weight: ["400", "500", "600", "700"], variable: "--f-hind-madurai", display: "swap" });

const SITE_URL = process.env.SITE_URL || "http://localhost:3000";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  const lang = await getLang();
  const name = lang === "ta" ? s.site.nameTa : s.site.nameEn;
  const description = lang === "ta" ? s.site.seoDescriptionTa : s.site.seoDescriptionEn;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${name} — ${lang === "ta" ? s.site.fullNameTa : s.site.fullNameEn}`, template: `%s · ${name}` },
    description,
    manifest: "/manifest.webmanifest",
    icons: {
      icon: [
        { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
    },
    appleWebApp: {
      capable: true,
      statusBarStyle: "black-translucent",
      title: "DMK Legal Wing",
    },
    formatDetection: {
      telephone: true,
    },
    // Share images come from the opengraph-image files (site-wide, and per article/activity).
    openGraph: {
      type: "website",
      siteName: s.site.nameEn,
      title: s.site.nameEn,
      description,
      locale: lang === "ta" ? "ta_IN" : "en_IN",
    },
    twitter: { card: "summary_large_image" },
    other: {
      "mobile-web-app-capable": "yes",
      "application-name": "DMK Legal Wing",
      "msapplication-TileColor": "#151515",
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#151515",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  return (
    <html
      lang={lang}
      className={`${baskerville.variable} ${lora.variable} ${sourceSans.variable} ${notoTamil.variable} ${hindMadurai.variable}`}
      data-lang={lang}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <PwaRegistration />
        {children}
      </body>
    </html>
  );
}
