import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.title}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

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
          backgroundColor: "#0C141D",
          color: "#E8EEF5",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: 24,
              fontWeight: 600,
              color: "#5AAAF0",
            }}
          >
            {profile.title}
          </span>
          <span
            style={{
              fontSize: 20,
              color: "#9FB0C2",
            }}
          >
            {profile.contact.location}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.1,
              color: "#8CC4F5",
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: "#E8EEF5",
              maxWidth: "960px",
            }}
          >
            {profile.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #25364A",
            paddingTop: "24px",
            fontSize: 20,
            color: "#9FB0C2",
          }}
        >
          <span>{profile.contact.email}</span>
          <span>github.com/msadiq-dev</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
