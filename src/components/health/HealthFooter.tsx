import Link from "next/link";
import { PRACTICE } from "@/data/health";
import { withBase } from "@/lib/paths";

export function HealthFooter() {
  return (
    <footer className="h4-footer">
      <div className="h4-wrap h4-footer-grid">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={withBase("/4health/logo-dark.svg")} alt="4 Health, Anele Ngubane Physio" width={240} height={60} />
          <p className="h4-footer-line">
            {PRACTICE.line} · Reg. No. {PRACTICE.regNo}
          </p>
          <p className="h4-footer-fine">
            Educational content only. Not a substitute for a personal assessment by a registered health professional.
          </p>
        </div>
        <ul className="h4-footer-links">
          <li><Link href="/health/library">Video library</Link></li>
          <li><Link href="/health/membership">Membership</Link></li>
          <li><Link href="/health/book">Book or enquire</Link></li>
          <li><Link href="/health#disclaimer">Medical disclaimer</Link></li>
          <li className="h4-back"><Link href="/">← Back to 04OUR</Link></li>
        </ul>
      </div>
      <div className="h4-wrap h4-footer-base">
        <span>© {new Date().getFullYear()} {PRACTICE.line}</span>
        <span>Demo site · memberships and bookings not live yet</span>
      </div>
    </footer>
  );
}
