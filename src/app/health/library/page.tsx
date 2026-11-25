import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, VIDEOS } from "@/data/health";
import { VideoCard } from "@/components/health/VideoCard";
import { CategoryIcon } from "@/components/health/CategoryIcon";

export const metadata: Metadata = { title: "Video library" };

export default function HealthLibrary() {
  return (
    <>
      <section className="h4-page-head">
        <div className="h4-wrap">
          <p className="h4-kicker">Video library</p>
          <h1 className="h4-h1 h4-h1-sm">Sessions by body area</h1>
          <p className="h4-lede">
            Every session is for members. The library is being filmed now: titles below show what&apos;s planned, and
            videos will appear here as they are released.
          </p>
          <nav className="h4-jump" aria-label="Library areas">
            {CATEGORIES.map((c) => (
              <a key={c.slug} href={`#${c.slug}`}>
                {c.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {CATEGORIES.map((c, ci) => (
        <section key={c.slug} id={c.slug} className={`h4-section h4-lib-section${ci % 2 ? " h4-tint" : ""}`} aria-labelledby={`h-${c.slug}`}>
          <div className="h4-wrap">
            <div className="h4-lib-head">
              <span className="h4-area-icon">
                <CategoryIcon slug={c.slug} />
              </span>
              <div>
                <h2 id={`h-${c.slug}`} className="h4-h3">
                  {c.name}
                </h2>
                <p className="h4-sub">{c.blurb}</p>
              </div>
            </div>
            <div className="h4-video-grid">
              {VIDEOS.filter((v) => v.category === c.slug).map((v, i) => (
                <VideoCard key={v.id} video={v} index={i + ci} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="h4-section">
        <div className="h4-wrap">
          <div className="h4-cta">
            <div>
              <p className="h4-kicker">Members only</p>
              <h2 className="h4-h2">Unlock the full library</h2>
              <p className="h4-sub">Memberships open later. Pricing to be confirmed.</p>
            </div>
            <Link href="/health/membership" className="h4-btn h4-btn-blue">
              See membership
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
