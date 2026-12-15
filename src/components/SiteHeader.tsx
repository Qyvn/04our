"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ARTIST } from "@/lib/catalog";
import { usePurchasesContext } from "@/components/PurchasesProvider";

const musicLinks = [
  { href: "/music#listen", label: "Listen" },
  { href: "/music#videos", label: "Videos" },
  { href: "/music#shop", label: "Shop" },
  { href: "/music#support", label: "Support" },
  { href: "/music#merch", label: "Merch" },
  { href: "/library", label: "My Crate" },
];

export function SiteHeader() {
  const { state, ready } = usePurchasesContext();
  const count = ready ? state.tracks.length : 0;
  const p = (usePathname() || "/").replace(/\.html$/, "").replace(/\/$/, "");
  const onMusic = p.endsWith("/music") || p.endsWith("/library");

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link href="/" className="brand">
          {ARTIST.stageName}
          <i aria-hidden />
        </Link>
        {onMusic ? (
          <nav className="nav" aria-label="4 Music">
            {musicLinks.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
                {l.href === "/library" && count ? <b>{count}</b> : null}
              </Link>
            ))}
          </nav>
        ) : null}
        <nav className="mode-switch" aria-label="Choose 4 Health or 4 Music">
          <Link href="/" aria-current={!onMusic ? "page" : undefined}>
            <span>4</span> Health
          </Link>
          <Link href="/music" aria-current={onMusic ? "page" : undefined}>
            <span>4</span> Music
          </Link>
        </nav>
      </div>
    </header>
  );
}
