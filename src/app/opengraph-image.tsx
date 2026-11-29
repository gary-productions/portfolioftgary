import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Om Pawar — Full-Stack Developer (MERN)";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#080808",
          padding: "60px 80px",
          fontFamily: "sans-serif",
          border: "1px solid #242424",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: 4,
              color: "#C0C0C0",
              textTransform: "uppercase",
            }}
          >
            OM PAWAR // PORTFOLIO
          </div>
          <div
            style={{
              fontSize: 16,
              letterSpacing: 2,
              color: "#858585",
              textTransform: "uppercase",
            }}
          >
            MERN &bull; THREE.JS
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: -2,
              lineHeight: 1,
              textTransform: "uppercase",
            }}
          >
            OM PAWAR
          </div>
          <div
            style={{
              fontSize: 28,
              fontWeight: 600,
              color: "#C0C0C0",
              marginTop: 20,
              letterSpacing: 1,
            }}
          >
            Full-Stack Developer (MERN)
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #242424",
            paddingTop: 30,
          }}
        >
          <div
            style={{
              fontSize: 18,
              color: "#858585",
              letterSpacing: 1,
            }}
          >
            CODE. LIFT. DOMINATE.
          </div>
          <div
            style={{
              fontSize: 16,
              color: "#C0C0C0",
              letterSpacing: 2,
            }}
          >
            04 CHAPTERS &bull; 3D CHROME
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
