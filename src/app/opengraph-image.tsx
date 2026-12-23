import { ImageResponse } from "next/og";
import { person, seo } from "@/data/portfolio";

export const alt = seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", background: "#f6f3eb", color: "#25251f", padding: 64 }}>
      <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "2px solid #25251f", paddingBottom: 20, fontSize: 30 }}>
        <span>{person.location}</span><span>github.com/{person.handle}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 112, letterSpacing: "-0.06em", lineHeight: 1 }}>
        <span>{person.firstName}</span><span style={{ color: "#702f39" }}>{person.lastName}</span>
      </div>
      <div style={{ fontSize: 32 }}>{person.role}</div>
    </div>, size
  );
}
