"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { withBase } from "@/lib/paths";

const NAV = [
  { href: "/health", label: "Home" },
  { href: "/health/library", label: "Video library" },
  { href: "/health/membership", label: "Membership" },
  { href: "/health/book", label: "Book" },
];

export function HealthHeader() {
  const pathname = usePathname() || "";
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => {
    const p = pathname.replace(/\/$/, "");
    return href === "/health" ? p.endsWith("/health") : p.endsWith(href);
  };

  return (
    <header className="h4-header">
      <div className="h4-wrap h4-header-row">
        <Link href="/health" className="h4-logo" aria-label="4 Health home" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={withBase("/4health/logo-light.svg")} alt="4 Health, Anele Ngubane Physio" width={192} height={48} />
        </Link>
        <nav id="h4-nav" className={`h4-nav${open ? " is-open" : ""}`} aria-label="4 Health">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isActive(n.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {n.label}
            </Link>
          ))}
          <Link href="/health/membership" className="h4-btn h4-btn-blue h4-nav-cta" onClick={() => setOpen(false)}>
            Join
          </Link>
        </nav>
        <button
          type="button"
          className="h4-menu"
          aria-expanded={open}
          aria-controls="h4-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="h4-sr">{open ? "Close menu" : "Open menu"}</span>
          <i aria-hidden />
          <i aria-hidden />
        </button>
      </div>
    </header>
  );
}
