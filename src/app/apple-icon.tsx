import { ImageResponse } from "next/og";
import { loadOgFonts, ogColors, ogFontFamily } from "@/lib/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const fonts = await loadOgFonts("N");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: ogColors.ink,
          color: ogColors.text,
          fontFamily: ogFontFamily(fonts),
          fontSize: 128,
          fontWeight: 800,
          letterSpacing: "-0.04em",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(circle at 30% 20%, ${ogColors.honey}80 0%, ${ogColors.honey}00 60%), radial-gradient(circle at 80% 90%, ${ogColors.rose}80 0%, ${ogColors.rose}00 60%)`,
          }}
        />
        <span style={{ position: "relative", marginTop: -8 }}>N</span>
      </div>
    ),
    { ...size, fonts: fonts.length > 0 ? fonts : undefined },
  );
}
