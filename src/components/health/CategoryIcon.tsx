const ICONS: Record<string, string> = {
  mobility: "M12 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm-6 6h12M12 9v5m0 0-4 7m4-7 4 7",
  "back-neck": "M12 3v18M9 6h6M8.5 10h7M9 14h6M9.5 18h5",
  shoulder: "M4 15c1-5 4-8 8-8s7 3 8 8M12 7v13M8 20h8",
  knee: "M9 3v7l-2 4 2 7M15 3v7l2 4-2 7M9 12h6",
  "injury-prevention": "M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Zm-3 9 2 2 4-4",
  rehabilitation: "M4 18h4v-4h4v-4h4V6h4M17 3h3v3",
};

export function CategoryIcon({ slug }: { slug: string }) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={ICONS[slug]} />
    </svg>
  );
}
