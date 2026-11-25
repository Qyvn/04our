import type { Metadata, Viewport } from "next";
import { Archivo, Manrope } from "next/font/google";
import { HealthHeader } from "@/components/health/HealthHeader";
import { HealthFooter } from "@/components/health/HealthFooter";
import { withBase } from "@/lib/paths";
import "./health.css";

const heading = Archivo({
  subsets: ["latin"],
  variable: "--h4-font-head",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--h4-font-body",
});

export const metadata: Metadata = {
  title: {
    default: "4 Health · Anele Ngubane Physio",
    template: "%s · 4 Health",
  },
  description:
    "4 Health: physiotherapy education by Anele Ngubane. Members' video library for mobility, back and neck, shoulder, knee, injury prevention and rehabilitation.",
  icons: {
    icon: [{ url: withBase("/4health/favicon.svg"), type: "image/svg+xml" }],
    apple: withBase("/4health/apple-touch-icon.png"),
  },
};

export const viewport: Viewport = {
  themeColor: "#FAFAF8",
};

/** 4 HEALTH has its own shell: none of the 04OUR header, footer or cassette players render here. */
export default function HealthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={`h4-site ${heading.variable} ${body.variable}`}>
      <a href="#h4-main" className="h4-skip">
        Skip to content
      </a>
      <HealthHeader />
      <main id="h4-main">{children}</main>
      <HealthFooter />
    </div>
  );
}
