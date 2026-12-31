import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import { getSiteUrl } from "@/lib/utils";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const siteUrl = getSiteUrl();
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Skill Jobs Courses",
  title: {
    default: "Skill Jobs Courses | Daffodil Industry & Engineering Training in Bangladesh",
    template: "%s | Skill Jobs",
  },
  description:
    "Explore hands-on, industry-focused training courses from Skill Jobs, GIST & Daffodil International University (DIU) in Bangladesh: Automotive & EV, HVAC & MEP, Solar PV, Renewable Energy, EMS, EPC, CNC & CAD/CAM, Automation & Robotics, Lean Manufacturing, Quality Control, Procurement & Technical Sales.",
  keywords: [
    "Skill Jobs courses",
    "Daffodil courses Bangladesh",
    "GIST Skill Jobs DIU training",
    "Automotive & EV Engineering course Bangladesh",
    "HVAC & MEP Engineering training Dhaka",
    "Solar PV Design & Installation course Bangladesh",
    "Renewable Energy & Energy Storage course",
    "Energy Management System EMS training",
    "Industrial Automation PLC SCADA Robotics course",
    "Precision Engineering CNC CAD CAM training",
    "Industrial Engineering Lean Manufacturing course",
    "Plastic Engineering Polymer Technology training",
    "Materials Testing NDT Quality Control course",
    "Technical Procurement Supply Chain course",
    "Sales Engineering course Bangladesh",
    "practical engineering training Dhaka",
  ],
  authors: [{ name: "Skill Jobs", url: siteUrl }],
  creator: "Skill Jobs — Daffodil Group",
  publisher: "Skill Jobs",
  category: "Education",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    url: siteUrl,
    siteName: "Skill Jobs Courses",
    title: "Skill Jobs Courses | Daffodil Industry & Engineering Training in Bangladesh",
    description:
      "Practical training programs across Automotive & EV, HVAC, Solar & Renewable Energy, EMS, EPC, CNC, Automation & Robotics, Quality Control, Procurement & Technical Sales.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Skill Jobs Courses | Daffodil Industry & Engineering Training",
    description:
      "Explore practical, career-focused engineering and industry courses from Skill Jobs, GIST & DIU in Bangladesh.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(googleVerification || bingVerification
    ? {
        verification: {
          ...(googleVerification ? { google: googleVerification } : {}),
          ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {}),
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="Skill Jobs AI Course Index (llms.txt)"
        />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms-full.txt"
          title="Skill Jobs Full Course Catalog (llms-full.txt)"
        />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
        <Toaster richColors position="top-right" closeButton />
      </body>
    </html>
  );
}
