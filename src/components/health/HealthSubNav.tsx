"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { withBase } from "@/lib/paths";
import { PRACTICE } from "@/data/health";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/health/library", label: "Video library" },
  { href: "/health/membership", label: "Membership" },
  { href: "/health/book", label: "Book" },
];

/** 4 Health section nav, in 04OUR style. Sits under the main 04OUR header. */
export function HealthSubNav() {
  const pathname = usePathname() || "";
  const isActive = (href: string) => {
    const p = pathname.replace(/\/$/, "");
    return href === "/" ? p.endsWith("/health") || p === "" || p === (process.env.NEXT_PUBLIC_BASE_PATH || "") : p.endsWith(href);
  };

  return (
    <div className="h4-subnav">
      <div className="wrap h4-subnav-row">
        <Link href="/" className="h4-subnav-brand" aria-label="4 Health home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={withBase("/4health/mark-light.svg")} alt="" width={30} height={30} />
          <span>
            <span className="h4-red">4</span> Health
          </span>
        </Link>
        <nav className="h4-subnav-links" aria-label="4 Health">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <span className="h4-subnav-reg">Reg. No. {PRACTICE.regNo}</span>
      </div>
    </div>
  );
}
