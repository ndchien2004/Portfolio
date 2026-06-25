import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

export const alt = `${profile.name} — Frontend Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Dynamically generated social card — no static asset to maintain. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          backgroundColor: "#0a0a0b",
          backgroundImage:
            "radial-gradient(1200px 600px at 80% -10%, #4f2dd6 0%, transparent 60%)",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: "#7c5cff",
            }}
          />
          <div style={{ fontSize: 26, letterSpacing: 4, color: "#a1a1aa" }}>
            {profile.githubHandle.toUpperCase()}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1.02 }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 40, color: "#c7c7d1", maxWidth: 900 }}>
            Frontend Developer · React &amp; TypeScript · Full-Stack Capable
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#8b8b94" }}>
          <span>Hanoi, Vietnam</span>
          <span>{profile.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
