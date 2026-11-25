import Link from "next/link";
import { CATEGORIES, PRACTICE, VIDEOS } from "@/data/health";
import { Disclaimer } from "@/components/health/Disclaimer";
import { withBase } from "@/lib/paths";
import { CategoryIcon } from "@/components/health/CategoryIcon";

export default function HealthHome() {
  return (
    <>
      <section className="h4-hero">
        <div className="h4-wrap h4-hero-grid">
          <div className="h4-hero-copy">
            <p className="h4-kicker">Physiotherapy education · {PRACTICE.line}</p>
            <h1 className="h4-h1">
              Move better.
              <br />
              <span>Recover smarter.</span>
            </h1>
            <p className="h4-lede">
              4 Health is a members&apos; library of clear, practical physiotherapy sessions by {PRACTICE.practitioner}
              : mobility, strength and rehab guidance you can follow at home, on the pitch or at your desk.
            </p>
            <div className="h4-actions">
              <Link href="/health/library" className="h4-btn h4-btn-blue">
                Explore the library
              </Link>
              <Link href="/health/book" className="h4-btn h4-btn-line">
                Book or enquire
              </Link>
            </div>
            <p className="h4-reg">
              <span>Reg. No. {PRACTICE.regNo}</span>
            </p>
          </div>
          <div className="h4-hero-art" aria-hidden>
            <div className="h4-hero-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={withBase("/4health/mark.svg")} alt="" width={120} height={120} />
              <div className="h4-hero-lines">
                <svg viewBox="0 0 300 120" preserveAspectRatio="none">
                  <path d="M0 80 C 40 80, 50 20, 90 20 S 140 100, 180 70 S 240 30, 300 40" />
                </svg>
              </div>
              <ul className="h4-hero-chips">
                <li>Mobility</li>
                <li>Strength</li>
                <li>Rehab</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="h4-section" aria-labelledby="h4-about">
        <div className="h4-wrap h4-about">
          <div>
            <p className="h4-kicker">What 4 Health is</p>
            <h2 id="h4-about" className="h4-h2">
              Physiotherapy knowledge, made easy to follow.
            </h2>
          </div>
          <div className="h4-about-copy">
            <p>
              Anele Ngubane is a physiotherapist (Reg. No. {PRACTICE.regNo}). 4 Health turns everyday physio
              guidance into short, focused video sessions organised by body area and goal, so you can understand
              what you&apos;re doing and why.
            </p>
            <ul className="h4-points">
              <li>
                <strong>Education first.</strong> Each session explains the purpose behind the movement.
              </li>
              <li>
                <strong>Organised by need.</strong> Six areas, from mobility to structured rehabilitation.
              </li>
              <li>
                <strong>Personal care when you need it.</strong> Enquire about a one-on-one assessment.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="h4-section h4-tint" aria-labelledby="h4-areas">
        <div className="h4-wrap">
          <div className="h4-section-head">
            <p className="h4-kicker">The library</p>
            <h2 id="h4-areas" className="h4-h2">
              Choose an area to start
            </h2>
            <p className="h4-sub">Members-only sessions, grouped into six areas.</p>
          </div>
          <ul className="h4-areas">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/health/library#${c.slug}`} className="h4-area">
                  <span className="h4-area-icon">
                    <CategoryIcon slug={c.slug} />
                  </span>
                  <span className="h4-area-name">{c.name}</span>
                  <span className="h4-area-blurb">{c.blurb}</span>
                  <span className="h4-area-meta">
                    {VIDEOS.filter((v) => v.category === c.slug).length} sessions planned <b aria-hidden>→</b>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="h4-section" aria-labelledby="h4-cta">
        <div className="h4-wrap">
          <div className="h4-cta">
            <div>
              <p className="h4-kicker">Membership</p>
              <h2 id="h4-cta" className="h4-h2">
                Monthly or annual access
              </h2>
              <p className="h4-sub">Pricing to be confirmed. Sign-up and payments open later.</p>
            </div>
            <Link href="/health/membership" className="h4-btn h4-btn-blue">
              See membership
            </Link>
          </div>
        </div>
      </section>

      <Disclaimer />
    </>
  );
}
