import { ImageResponse } from "next/og";

// edge runtime avoids a Node @vercel/og font-loading bug on Windows paths with spaces
export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "96px",
        background: "#111114",
        fontFamily: "monospace",
      }}
    >
      <div
        style={{
          display: "flex",
          color: "#C2E70E",
          fontSize: 28,
          letterSpacing: 4,
        }}
      >
        [ DESIGN × DEVELOPMENT STUDIO ]
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 28,
          fontSize: 76,
          fontWeight: 800,
          color: "#F1F1ED",
          letterSpacing: -2,
        }}
      >
        MacroStudio.dev
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 24,
          fontSize: 32,
          color: "#9AA0A8",
        }}
      >
        Designed to last, built to ship.
      </div>
    </div>,
    size,
  );
}
