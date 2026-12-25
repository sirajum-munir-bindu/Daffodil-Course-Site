import { ImageResponse } from "next/og";

export const alt =
  "Skill Jobs Courses — Daffodil Industry & Engineering Training in Bangladesh";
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
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #0f172a 0%, #172554 55%, #1d4ed8 100%)",
          color: "#ffffff",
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
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "24px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "#93c5fd",
              textTransform: "uppercase",
            }}
          >
            Skill Jobs · Daffodil Group
          </div>
          <div
            style={{
              display: "flex",
              borderRadius: "999px",
              border: "1px solid rgba(147, 197, 253, 0.4)",
              background: "rgba(30, 58, 138, 0.45)",
              padding: "10px 22px",
              fontSize: "20px",
              fontWeight: 600,
              color: "#dbeafe",
            }}
          >
            Industry &amp; Engineering Courses
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: "#ffffff",
            }}
          >
            Be Skilled, Get Hired
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#cbd5e1",
              maxWidth: "960px",
            }}
          >
            Hands-on training in Automotive &amp; EV, HVAC, Solar &amp; Renewable Energy,
            EMS, EPC, CNC &amp; CAD/CAM, Robotics, Lean, Quality Control, Procurement &amp;
            Sales Engineering.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.16)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#93c5fd",
          }}
        >
          <span>daffodilcourses.skilljobsnfc.com</span>
          <span style={{ color: "#86efac", fontWeight: 600 }}>
            GIST · Skill.jobs · DIU
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
