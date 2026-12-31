import { ImageResponse } from "next/og";
import { profile } from "@/content/portfolio";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name} — ${profile.title}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B0F19",
          color: "#EDF2FF",
          padding: "72px",
          fontFamily: "sans-serif",
          backgroundImage:
            "linear-gradient(rgba(237,242,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(237,242,255,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "62px",
              height: "62px",
              borderRadius: "14px",
              border: "2px solid #22D3EE",
              color: "#22D3EE",
              fontSize: "24px",
              fontWeight: 800,
            }}
          >
            {profile.monogram}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "22px", fontWeight: 700, letterSpacing: "-0.02em" }}>
              {profile.name}
            </div>
            <div style={{ fontSize: "16px", color: "#98A4BD" }}>{profile.title}</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: "64px", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.05 }}>
            One request,
            <br />
            through the whole stack.
          </div>
          <div style={{ fontSize: "24px", color: "#98A4BD", maxWidth: "880px", lineHeight: 1.4 }}>
            Interface, API and database — built end to end.
          </div>
        </div>

        <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
          <div style={{ display: "flex", padding: "10px 22px", borderRadius: "999px", background: "rgba(34,211,238,0.14)", color: "#22D3EE", fontSize: "18px", fontWeight: 700 }}>
            UI · Next.js
          </div>
          <div style={{ display: "flex", padding: "10px 22px", borderRadius: "999px", background: "rgba(167,139,250,0.14)", color: "#A78BFA", fontSize: "18px", fontWeight: 700 }}>
            API · Node.js
          </div>
          <div style={{ display: "flex", padding: "10px 22px", borderRadius: "999px", background: "rgba(251,191,36,0.14)", color: "#FBBF24", fontSize: "18px", fontWeight: 700 }}>
            DB · MongoDB / SQL
          </div>
        </div>
      </div>
    ),
    size
  );
}
