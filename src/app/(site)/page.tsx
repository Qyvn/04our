import type { Metadata } from "next";
import HealthLayout from "./health/layout";
import HealthHome from "./health/page";

export const metadata: Metadata = {
  title: "4 Health · Anele Ngubane Physio · 04OUR",
  description:
    "04OUR opens on 4 Health: physiotherapy education by Anele Ngubane. Switch to 4 Music for releases, videos, the shop and merch.",
};

/** The site now opens on 4 HEALTH. 4 MUSIC lives at /music and is one tap away in the header switch. */
export default function HomePage() {
  return (
    <HealthLayout>
      <HealthHome />
    </HealthLayout>
  );
}
