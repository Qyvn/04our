"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FEATURED } from "@/data/songs";
import { usePreviewPlayer } from "@/hooks/usePreviewPlayer";
import { MiniPlayer } from "@/components/MiniPlayer";
import { coverSrc } from "@/lib/cover";

/** The 04OUR preview player on 4 Health pages: one tap starts the latest 30s preview and the
 *  same sticky mini player as the music pages takes over. */
export function HealthDeck() {
  const release = FEATURED.find((r) => !r.comingSoon && r.tracks.some((t) => t.previewUrl)) ?? FEATURED[0];
  const track = release.tracks.find((t) => t.previewUrl) ?? release.tracks[0];
  const player = usePreviewPlayer();
  const [started, setStarted] = useState(false);

  useEffect(() => {
    player.load(track.previewUrl, { play: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const start = () => {
    setStarted(true);
    // Must run straight from the tap so mobile browsers allow sound.
    player.load(track.previewUrl, { play: true });
  };

  const cover = coverSrc(release);
  return (
    <section className="band-ink h4-deck" aria-labelledby="h4-deck-title">
      <div className="wrap h4-deck-row">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt="" width={72} height={72} className="h4-deck-art" />
        ) : (
          <span className="cover-blank h4-deck-art" aria-hidden>
            04
          </span>
        )}
        <div className="h4-deck-copy">
          <p className="kicker kicker-red">04OUR · On the deck</p>
          <p id="h4-deck-title" className="h4-deck-title">
            {track.title}
          </p>
          <p className="muted-note">Soundtrack for your session: a 30-second preview from {release.title}.</p>
        </div>
        <div className="h4-deck-actions">
          <button type="button" className="btn btn-red btn-sm" onClick={start} data-testid="h4-deck-play">
            ▶ Play preview
          </button>
          <Link href="/music#listen" className="btn btn-line btn-sm">
            Full deck
          </Link>
        </div>
      </div>
      <MiniPlayer visible={started} release={release} track={track} player={player} />
    </section>
  );
}
