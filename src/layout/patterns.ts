/**
 * Shared responsive layout tokens (mobile-first).
 * Breakpoints: default → sm → md (tablet) → lg (laptop) → xl → 2xl (large desktop).
 */
export const pageContainer =
  "mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:max-w-[min(90rem,100%)] 2xl:px-16"

/**
 * Wider container for gallery layouts — near full-screen on large displays
 * with reduced horizontal padding so images dominate (photobook spread feel).
 */
export const galleryContainer =
  "mx-auto w-full max-w-[112rem] px-3 sm:px-4 md:px-6 lg:px-8 xl:px-10 2xl:px-12"

/** Vertical padding for sections below the hero / mid-page (no extra top offset). */
export const sectionY =
  "py-12 sm:py-14 md:py-16 lg:py-20 xl:py-24"

export const sectionYCompact =
  "py-10 sm:py-12 md:py-14 lg:py-16"

/**
 * First block under fixed nav: top offset + bottom padding only
 * (do not combine with sectionY — those also set padding-top).
 */
export const firstSectionBelowNav =
  "pt-24 pb-12 sm:pb-14 md:pt-28 md:pb-16 lg:pb-20 xl:pb-24"

/** Pages that need nav clearance without duplicating section vertical rhythm. */
export const belowNav = "pt-24 md:pt-28"
