import type { ReactNode } from "react";

export interface StoreLinkProps {
  href: string;
  ariaLabel: string;
  smallLabel: string;
  largeLabel: string;
  glyph: ReactNode;
}

export interface StoreButtonsProps {
  className?: string;
}

export interface SessionStep {
  title: string;
  description: string;
}

export interface ScreenshotPoster {
  src: string;
  alt: string;
  caption: string;
}

export interface PosterImageProps {
  poster: ScreenshotPoster;
  sizes: string;
}

export interface PlayerBenefit {
  title: string;
  description: string;
}

export interface FooterLink {
  label: string;
  href: string;
  isExternal: boolean;
}
