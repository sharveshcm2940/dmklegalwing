import fs from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

let logoData: string | null = null;
async function logo() {
  if (!logoData) {
    const buf = await fs.readFile(path.join(process.cwd(), "public", "images", "logo.png"));
    logoData = `data:image/png;base64,${buf.toString("base64")}`;
  }
  return logoData;
}

/**
 * The house share card: ivory page, flag band, emblem, kicker and a serif-style title.
 * English text only — the image renderer has no Tamil font available.
 */
export async function ogCard({ kicker, title, footer }: { kicker: string; title: string; footer?: string }) {
  const src = await logo();
  const size = title.length > 70 ? 54 : title.length > 40 ? 64 : 76;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#f8f5ef" }}>
        <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
          <div style={{ height: 14, background: "#151515" }} />
          <div style={{ height: 14, background: "#ed1c24" }} />
        </div>
        <div style={{ display: "flex", flex: 1, padding: "56px 72px", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <img src={src} width={96} height={86} alt="" />
            <div style={{ display: "flex", flexDirection: "column", borderLeft: "2px solid #e7e1d8", paddingLeft: 24 }}>
              <span style={{ fontSize: 34, color: "#151515", fontWeight: 700 }}>DMK Legal Wing</span>
              <span style={{ fontSize: 22, color: "#77736e" }}>Dravida Munnetra Kazhagam</span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#b5121b", fontWeight: 700, marginBottom: 18 }}>
              {kicker}
            </span>
            <span style={{ fontSize: size, lineHeight: 1.08, color: "#151515", maxWidth: 1000 }}>{title}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", borderTop: "2px solid #151515", paddingTop: 18, fontSize: 22, color: "#292929" }}>
            <span>{footer || "Justice · Equality · Social Responsibility"}</span>
            <span style={{ color: "#b5121b" }}>dmk legal wing</span>
          </div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
