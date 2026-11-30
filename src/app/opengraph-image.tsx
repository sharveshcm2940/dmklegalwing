import { ogCard, OG_SIZE } from "@/lib/og";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "DMK Legal Wing — Justice, Equality & Social Responsibility";

export default function Image() {
  return ogCard({ kicker: "Official website", title: "Justice, Equality & Social Responsibility" });
}
