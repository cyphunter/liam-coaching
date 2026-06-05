import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #3b82f6, #6366f1 55%, #8b5cf6)",
          color: "#ffffff",
          fontSize: 116,
          fontWeight: 700,
          fontFamily: "system-ui, sans-serif",
          letterSpacing: -4,
        }}
      >
        L
      </div>
    ),
    { ...size },
  );
}
