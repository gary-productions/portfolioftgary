import { ImageResponse } from "next/og";
import { projectsData } from "@/content/projects";

export const runtime = "edge";
export const alt = "Case Study // Om Pawar";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image({ params }: { params: { slug: string } }) {
  const project = projectsData.find((p) => p.slug === params.slug) || projectsData[0];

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
            OM PAWAR // SELECTED WORK
          </div>
          <div
            style={{
              fontSize: 16,
              letterSpacing: 2,
              color: "#858585",
              textTransform: "uppercase",
            }}
          >
            PROJECT {project.index} {"//"} {project.year}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: -1,
              lineHeight: 1.1,
              textTransform: "uppercase",
            }}
          >
            {project.title}
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#D8D8D8",
              marginTop: 18,
              letterSpacing: 1,
            }}
          >
            {project.tagline}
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
              display: "flex",
              gap: 12,
            }}
          >
            {project.stack.slice(0, 4).map((tech) => (
              <div
                key={tech}
                style={{
                  fontSize: 14,
                  color: "#C0C0C0",
                  backgroundColor: "#171717",
                  border: "1px solid #242424",
                  padding: "6px 14px",
                  borderRadius: 4,
                  letterSpacing: 1,
                }}
              >
                {tech}
              </div>
            ))}
          </div>
          <div
            style={{
              fontSize: 16,
              color: "#858585",
              letterSpacing: 1,
            }}
          >
            ROLE: {project.role}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
