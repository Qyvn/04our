import type { Metadata } from "next";
import Link from "next/link";
import { TIERS } from "@/data/health";
import { DemoJoin } from "@/components/health/DemoJoin";

export const metadata: Metadata = { title: "Membership" };

export default function HealthMembership() {
  return (
    <>
      <section className="h4-page-head">
        <div className="h4-wrap">
          <p className="h4-kicker">Membership</p>
          <h1 className="h4-h1 h4-h1-sm">One membership. The whole library.</h1>
          <p className="h4-lede">
            Choose monthly or annual access to every 4 Health session. Prices are still being finalised, and sign-up
            and payments will open later.
          </p>
        </div>
      </section>

      <section className="h4-section h4-section-tight">
        <div className="h4-wrap">
          <div className="h4-tiers">
            {TIERS.map((t, i) => (
              <article key={t.id} className={`h4-tier${i === 1 ? " h4-tier-feature" : ""}`}>
                <p className="h4-tier-name">{t.name}</p>
                <p className="h4-price">
                  Price TBC <span>{t.cadence}</span>
                </p>
                <p className="h4-tier-note">{t.note}</p>
                <ul>
                  {t.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <DemoJoin tier={t.name} />
              </article>
            ))}
          </div>
          <div className="h4-notice" role="note">
            <strong>Coming soon.</strong> These buttons are a demo: no payment is taken and no account is created.
            Member sign-up, payments and video access will be added in a later release. Features listed are planned and
            may change.
          </div>
          <p className="h4-sub h4-center">
            Prefer one-on-one care? <Link href="/health/book">Enquire about an assessment</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
