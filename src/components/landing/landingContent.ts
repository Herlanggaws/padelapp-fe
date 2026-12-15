import type {
  FooterLink,
  PlayerBenefit,
  ScreenshotPoster,
  SessionStep,
} from "@/types/landing";

export const SESSION_STEPS: SessionStep[] = [
  {
    title: "Pick the format",
    description:
      "Padel or tennis, Americano or Mexicano, singles or doubles. Set courts and points, and fix partners if you need them.",
  },
  {
    title: "Generate the rounds",
    description:
      "RallyRank pairs players and courts for you, and adds more rounds on the spot.",
  },
  {
    title: "Enter scores as games finish",
    description:
      "Tap in each court's score from your phone. Standings update right away.",
  },
  {
    title: "Show it, then share it",
    description:
      "Open the live scoreboard on any TV or laptop, then send everyone a result card.",
  },
];

export const MATCH_SETUP_POSTER: ScreenshotPoster = {
  src: "/images/landing/match-management.jpg",
  alt: "RallyRank match setup screen where an organizer chooses Americano or Mexicano, courts and points per match",
  caption: "Match setup for Americano and Mexicano",
};

export const MATCH_RESULT_POSTER: ScreenshotPoster = {
  src: "/images/landing/share-match-result.jpg",
  alt: "RallyRank shareable result card showing round-by-round scores and standings for a session",
  caption: "Round-by-round results to share",
};

export const SIGN_IN_POSTER: ScreenshotPoster = {
  src: "/images/landing/welcoming.jpg",
  alt: "RallyRank sign-in screen with Google and Apple sign-in",
  caption: "Sign in with Google or Apple",
};

export const GALLERY_POSTERS: ScreenshotPoster[] = [
  {
    src: "/images/landing/share-personal-result.jpg",
    alt: "RallyRank personal match report card with a player's results from a session",
    caption: "Your personal match report",
  },
  {
    src: "/images/landing/hybrid-cap.jpg",
    alt: "RallyRank Hybrid Cap screen showing a player's calculated rating",
    caption: "Hybrid Cap: your rating, calculated automatically",
  },
  {
    src: "/images/landing/find-clubs.jpg",
    alt: "RallyRank club finder showing a club page with members and events",
    caption: "Find clubs and their events",
  },
];

export const PLAYER_BENEFITS: PlayerBenefit[] = [
  {
    title: "Your rating, kept honest",
    description:
      "Every match you play updates your Hybrid Cap, with separate ratings for padel and tennis, so club games stay balanced.",
  },
  {
    title: "Find a club to play with",
    description:
      "Browse padel and tennis clubs, see their upcoming sessions, and ask to join.",
  },
];

export const FOOTER_LINKS: FooterLink[] = [
  { label: "Privacy", href: "/privacy-policy", isExternal: false },
  { label: "Terms", href: "/terms-of-service", isExternal: false },
  {
    label: "Instagram",
    href: "https://www.instagram.com/rallyrank.id",
    isExternal: true,
  },
];
