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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Skill Jobs | Discover the Skills That Shape Your Future",
    template: "%s | Skill Jobs",
  },
  description:
    "Explore industry-focused courses from Skill Jobs designed to help you learn practical skills, grow professionally, and prepare for the future of work.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Skill Jobs",
    title: "Skill Jobs | Discover the Skills That Shape Your Future",
    description:
      "Explore industry-focused courses designed to help you learn practical skills, grow professionally, and prepare for the future of work.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Skill Jobs | Discover the Skills That Shape Your Future",
    description:
      "Explore industry-focused courses designed to help you learn practical skills, grow professionally, and prepare for the future of work.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
        <Toaster richColors position="top-right" closeButton />
      </body>
    </html>
  );
}
