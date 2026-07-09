import { ImageResponse } from "next/og";

export const alt = "WebMayestro AI Front Desk Automation";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "#f8fafc",
          color: "#0f172a",
          display: "flex",
          height: "100%",
          justifyContent: "center",
          padding: "70px",
          width: "100%",
        }}
      >
        <div
          style={{
            border: "2px solid #bae6fd",
            borderRadius: "36px",
            display: "flex",
            flexDirection: "column",
            height: "100%",
            justifyContent: "space-between",
            padding: "56px",
            width: "100%",
          }}
        >
          <div
            style={{
              color: "#0369a1",
              display: "flex",
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: 0,
            }}
          >
            WebMayestro
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div
              style={{
                display: "flex",
                fontSize: 74,
                fontWeight: 800,
                letterSpacing: 0,
                lineHeight: 1,
                maxWidth: 900,
              }}
            >
              AI Front Desk Automation
            </div>
            <div
              style={{
                color: "#475569",
                display: "flex",
                fontSize: 34,
                lineHeight: 1.25,
                maxWidth: 900,
              }}
            >
              Capture leads, book appointments, and automate follow-ups for
              service businesses.
            </div>
          </div>
          <div
            style={{
              color: "#0f172a",
              display: "flex",
              fontSize: 26,
              fontWeight: 600,
            }}
          >
            webmayestro.tech
          </div>
        </div>
      </div>
    ),
    size,
  );
}
