import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#702f39", color: "#f6f3eb", fontSize: 106, letterSpacing: "-0.09em" }}>ny.</div>,
    size
  );
}
