import { ImageResponse } from "next/og";

import { SITE_MARK_PATH, SITE_MARK_VIEWBOX } from "@/components/site-mark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#09090b",
      }}
    >
      <svg width={120} height={53} viewBox={SITE_MARK_VIEWBOX}>
        <path fill="#fafafa" d={SITE_MARK_PATH} />
      </svg>
    </div>,
    size
  );
}
