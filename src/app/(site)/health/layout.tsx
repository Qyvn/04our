import type { Metadata } from "next";
import { HealthSubNav } from "@/components/health/HealthSubNav";
import { HealthDeck } from "@/components/health/HealthDeck";
import { PRACTICE } from "@/data/health";
import "./health.css";

export const metadata: Metadata = {
  title: {
    default: "4 Health · Anele Ngubane Physio · 04OUR",
    template: "%s · 4 Health · 04OUR",
  },
  description:
    "4 Health on 04OUR: physiotherapy education by Anele Ngubane. Members' video library for mobility, back and neck, shoulder, knee, injury prevention and rehabilitation.",
};

/** 4 HEALTH is a section of the one 04OUR site: it sits inside the (site) layout, so the 04OUR header, nav,
 *  footer and preview player are shared. This layout only adds the 4 Health sub-nav and practice line. */
export default function HealthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="h4-site">
      <HealthSubNav />
      <main id="h4-main">{children}</main>
      <HealthDeck />
      <div className="h4-legal">
        <div className="wrap h4-legal-row">
          <span>
            {PRACTICE.line} · Reg. No. {PRACTICE.regNo}
          </span>
          <span>Educational content only · not a substitute for a personal assessment</span>
        </div>
      </div>
    </div>
  );
}
