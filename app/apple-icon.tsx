import { ImageResponse } from "next/og";

// edge runtime avoids a Node @vercel/og font-loading bug on Windows paths with spaces
export const runtime = "edge";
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
        background: "#111114",
        fontFamily: "monospace",
        fontSize: 92,
        fontWeight: 700,
        color: "#C2E70E",
      }}
    >
      [M]
    </div>,
    size,
  );
}
