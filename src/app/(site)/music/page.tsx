import type { Metadata } from "next";
export const metadata: Metadata = { title: "4 Music · 04OUR — Four of a kind" };
import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { ListenSection } from "@/components/ListenSection";
import { VideosSection } from "@/components/VideosSection";
import { MusicShop } from "@/components/MusicShop";
import { SupportStrip } from "@/components/SupportStrip";
import { MerchShelf } from "@/components/MerchShelf";
import { ARTIST } from "@/lib/catalog";
import { withBase } from "@/lib/paths";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ListenSection />
      <VideosSection />
      <MusicShop />
      <SupportStrip />
      <MerchShelf />
      <section className="band-ink health-strip-band" aria-labelledby="h4-strip">
        <div className="wrap">
          <Link href="/health" className="health-strip">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={withBase("/4health/mark-light.svg")} alt="" width={64} height={64} />
            <span>
              <small>Also from Anele · Physiotherapy</small>
              <strong id="h4-strip">4 Health</strong>
              <em>Physiotherapy education by Anele Ngubane: mobility, rehab and injury prevention.</em>
            </span>
            <b aria-hidden>→</b>
          </Link>
        </div>
      </section>
      <section id="about" className="band-ink">
        <div className="wrap about-grid">
          <div>
            <p className="kicker">07 · About</p>
            <h2 className="h-xl">{ARTIST.legalName}</h2>
            <p className="lede">{ARTIST.about}</p>
          </div>
          <div className="about-photo">
            <Image
              src={withBase("/brand/04our-collage.jpg")}
              alt="04OUR collage"
              fill
              className="object-cover"
              sizes="(max-width: 900px) 100vw, 45vw"
            />
          </div>
        </div>
      </section>
    </>
  );
}
