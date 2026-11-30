import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DMK Legal Wing — Dravida Munnetra Kazhagam",
    short_name: "DMK Legal",
    description: "Official Progressive Web App for the Legal Wing of the Dravida Munnetra Kazhagam (திராவிட முன்னேற்றக் கழகம் சட்டத்துறை).",
    start_url: "/",
    id: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#f8f5ef",
    theme_color: "#151515",
    lang: "ta-IN",
    categories: ["government", "legal", "news"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-maskable-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Latest News / செய்திகள்",
        short_name: "News",
        description: "Official announcements and legal wing press releases",
        url: "/news",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }],
      },
      {
        name: "Activities / நிகழ்வுகள்",
        short_name: "Activities",
        description: "Legal seminars, district meets, and public advocacy",
        url: "/activities",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }],
      },
      {
        name: "District Organisers / மாவட்ட அமைப்பாளர்கள்",
        short_name: "Districts",
        description: "Find your local DMK Legal Wing advocate directory",
        url: "/district-organisers",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }],
      },
      {
        name: "Legal Resources / சட்ட ஆவணங்கள்",
        short_name: "Resources",
        description: "Government orders, resolutions, and legal guidelines",
        url: "/resources",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }],
      },
      {
        name: "Admin CMS / நிர்வாகம்",
        short_name: "Admin",
        description: "DMK Legal Wing Administration Portal",
        url: "/admin",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }],
      },
    ],
  };
}
