import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

const TITLE = "Organize Americano & Mexicano padel sessions";
const DESCRIPTION =
  "Generate rounds, enter scores, show a live scoreboard and share results. RallyRank is free on iOS and Android.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/landing/hero-player.jpg"],
  },
};

export default function Home() {
  return <LandingPage />;
}
