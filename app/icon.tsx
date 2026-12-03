import { ImageResponse } from "next/og";

// edge runtime avoids a Node @vercel/og font-loading bug on Windows paths with spaces
export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
        fontSize: 18,
        fontWeight: 700,
        color: "#C2E70E",
      }}
    >
      [M]
    </div>,
    size,
  );
}
