import type { HealthVideo } from "@/data/health";

/** Library card with a drawn placeholder thumbnail (no photos) and a Members lock badge. */
export function VideoCard({ video, index }: { video: HealthVideo; index: number }) {
  return (
    <article className="h4-video">
      <div className={`h4-thumb h4-thumb-${index % 3}`} aria-hidden>
        <svg className="h4-thumb-art" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice">
          <path d="M-10 70 C 30 40, 60 85, 100 55 S 150 30, 175 45" />
          <path d="M-10 82 C 35 55, 70 95, 110 68 S 155 48, 175 60" />
          <circle cx="130" cy="22" r="9" />
        </svg>
        <span className="h4-play">
          <svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
        </span>
        <span className="h4-lock">
          <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden>
            <path
              d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h1Zm2 0h6V7a3 3 0 0 0-6 0v3Z"
              fill="currentColor"
            />
          </svg>
          Members
        </span>
      </div>
      <div className="h4-video-body">
        <p className="h4-video-level">{video.level}</p>
        <h3>{video.title}</h3>
        <p>{video.summary}</p>
      </div>
    </article>
  );
}
