import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Skill Jobs Courses — Daffodil Industry & Engineering Training",
    short_name: "Skill Jobs",
    description:
      "Hands-on, industry-focused training programs in Automotive & EV, HVAC, Solar & Renewable Energy, EMS, EPC, CNC, Automation & Robotics, Quality Control, Procurement & Sales Engineering.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1d4ed8",
    icons: [
      {
        src: "/images/skill-jobs-logo.webp",
        sizes: "any",
        type: "image/webp",
      },
    ],
  };
}
