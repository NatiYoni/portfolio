import { ImageResponse } from "next/og";
import { person, seo } from "@/data/portfolio";
import { loadOgFonts, ogColors, ogFontFamily } from "@/lib/og";

export const alt = seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const handle = `github.com/${person.handle}`;
  const verdict = "Accepted";
  const fonts = await loadOgFonts(`${person.name}${person.role}${handle}${verdict}`);

  const blob = (color: string, style: Record<string, number>) => (
    <div
      style={{
        position: "absolute",
        borderRadius: 9999,
        background: `radial-gradient(circle at center, ${color}66 0%, ${color}00 65%)`,
        ...style,
      }}
    />
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 72,
          background: ogColors.ink,
          color: ogColors.text,
          fontFamily: ogFontFamily(fonts),
          fontWeight: 500,
          position: "relative",
        }}
      >
        {blob(ogColors.honey, { top: -220, left: -120, width: 720, height: 720 })}
        {blob(ogColors.rose, { top: -160, right: -80, width: 640, height: 640 })}
        {blob(ogColors.violet, { bottom: -360, right: 260, width: 760, height: 760 })}

        <div
          style={{
            position: "absolute",
            top: 64,
            left: 72,
            right: 72,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 26,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "12px 22px 12px 16px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.12)",
              background: "rgba(255,255,255,0.05)",
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 999, background: ogColors.ac }} />
            {verdict}
          </div>
          <div style={{ color: ogColors.muted }}>{handle}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 116,
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: "-0.03em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>{person.firstName}</span>
            <span style={{ backgroundImage: ogColors.accent, backgroundClip: "text", color: "transparent" }}>
              {person.lastName}
            </span>
          </div>
          <div style={{ fontSize: 34, color: ogColors.muted, lineHeight: 1.2 }}>{person.role}</div>
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length > 0 ? fonts : undefined },
  );
}
