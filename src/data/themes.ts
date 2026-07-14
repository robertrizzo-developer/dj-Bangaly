import type { GenreId } from "./genres"

export type ThemeId = "default" | GenreId

export type MotionStyle = "steady" | "chaotic" | "buildup-drop" | "glitchy"

export type PlanetDef = {
  x: number
  y: number
  radius: number
  colorIndex: number
  glowIndex: number
  parallax: number
}

export type NebulaDef = {
  x: number
  y: number
  radius: number
  colorIndex: number
  driftX: number
  driftY: number
  pulseSpeed: number
}

export type SpaceTheme = {
  id: ThemeId
  accent: string
  starDensity: number
  starSpeed: number
  motionStyle: MotionStyle
  starColors: string[]
  nebulaColors: string[]
  planetColors: string[]
  planetGlowColors: string[]
  bgGradient: string[]
  planets: PlanetDef[]
  nebulae: NebulaDef[]
}

export const DEFAULT_THEME: SpaceTheme = {
  id: "default",
  accent: "#d4ff00",
  starDensity: 0.8,
  starSpeed: 12,
  motionStyle: "steady",
  starColors: ["#e8e8e8", "#ffffff"],
  nebulaColors: ["#2a2a3a44"],
  planetColors: ["#2a2a3a"],
  planetGlowColors: ["#d4ff0044"],
  bgGradient: ["#0a0a12", "#0a0a0a"],
  planets: [
    { x: 0.5, y: 0.6, radius: 0.14, colorIndex: 0, glowIndex: 0, parallax: 0.5 },
  ],
  nebulae: [
    { x: 0.3, y: 0.4, radius: 0.5, colorIndex: 0, driftX: 0, driftY: 0, pulseSpeed: 1 },
  ],
}

const IDM_THEME: SpaceTheme = {
  id: "genre-1",
  accent: "#00e5ff",
  starDensity: 1.35,
  starSpeed: 50,
  motionStyle: "glitchy",
  starColors: ["#ffffff", "#c8d8e8", "#00e5ff", "#4a9eff", "#8b6fc0", "#aab4c0"],
  nebulaColors: ["#001a2888", "#00e5ff22", "#4a9eff18", "#8b6fc028", "#0a1428aa"],
  planetColors: ["#0d3d5a", "#1a2850", "#3a2868"],
  planetGlowColors: ["#00e5ff60", "#4a9eff50", "#8b6fc048"],
  bgGradient: ["#010810", "#041828", "#081830", "#020c14"],
  planets: [
    { x: 0.72, y: 0.55, radius: 0.1, colorIndex: 0, glowIndex: 0, parallax: 0.3 },
    { x: 0.3, y: 0.68, radius: 0.15, colorIndex: 1, glowIndex: 1, parallax: 0.5 },
    { x: -0.08, y: 0.42, radius: 0.11, colorIndex: 2, glowIndex: 2, parallax: 0.65 },
  ],
  nebulae: [
    { x: 0.22, y: 0.32, radius: 0.52, colorIndex: 0, driftX: 0, driftY: 0, pulseSpeed: 1.1 },
    { x: 0.7, y: 0.28, radius: 0.42, colorIndex: 1, driftX: 0, driftY: 0, pulseSpeed: 1.6 },
    { x: 0.5, y: 0.78, radius: 0.48, colorIndex: 3, driftX: 0, driftY: 0, pulseSpeed: 2 },
  ],
}

const DNB_THEME: SpaceTheme = {
  id: "genre-2",
  accent: "#39ff14",
  starDensity: 1.35,
  starSpeed: 50,
  motionStyle: "chaotic",
  starColors: [
    "#ffffff",
    "#e8f4ff",
    "#ffd000",
    "#39ff14",
    "#7dff6b",
    "#ff6b2b",
    "#ff9500",
  ],
  nebulaColors: [
    "#0a2848bb",
    "#39ff1428",
    "#ff6b2b22",
    "#ffd00018",
    "#1a0a4088",
    "#061830cc",
  ],
  planetColors: ["#0c1e3a", "#123828", "#4a2208"],
  planetGlowColors: ["#39ff1470", "#ff6b2b60", "#ffd00050"],
  bgGradient: ["#010408", "#061028", "#0c1a38", "#020818"],
  planets: [
    { x: 0.78, y: 0.58, radius: 0.11, colorIndex: 0, glowIndex: 0, parallax: 0.25 },
    { x: 0.38, y: 0.72, radius: 0.17, colorIndex: 1, glowIndex: 1, parallax: 0.45 },
    { x: -0.06, y: 0.38, radius: 0.13, colorIndex: 2, glowIndex: 2, parallax: 0.65 },
    { x: 1.04, y: 0.62, radius: 0.08, colorIndex: 0, glowIndex: 2, parallax: 0.35 },
  ],
  nebulae: [
    { x: 0.2, y: 0.35, radius: 0.55, colorIndex: 0, driftX: 0, driftY: 0, pulseSpeed: 1.2 },
    { x: 0.75, y: 0.25, radius: 0.45, colorIndex: 1, driftX: 0, driftY: 0, pulseSpeed: 1.8 },
    { x: 0.55, y: 0.8, radius: 0.5, colorIndex: 2, driftX: 0, driftY: 0, pulseSpeed: 2.2 },
    { x: 0.1, y: 0.75, radius: 0.38, colorIndex: 4, driftX: 0, driftY: 0, pulseSpeed: 1.5 },
  ],
}

const DUBSTEP_THEME: SpaceTheme = {
  id: "genre-3",
  accent: "#b026ff",
  starDensity: 1.35,
  starSpeed: 50,
  motionStyle: "buildup-drop",
  starColors: ["#ffffff", "#e8ff00", "#39ff14", "#6b0fff", "#b026ff", "#4a1060"],
  nebulaColors: ["#0a0018bb", "#39ff1420", "#6b0fff30", "#e8ff0018", "#18042888"],
  planetColors: ["#1a0830", "#0d2818", "#3a1060"],
  planetGlowColors: ["#6b0fff70", "#39ff1450", "#e8ff0040"],
  bgGradient: ["#020006", "#0a0420", "#140828", "#060010"],
  planets: [
    { x: 0.8, y: 0.5, radius: 0.12, colorIndex: 0, glowIndex: 0, parallax: 0.35 },
    { x: 0.25, y: 0.7, radius: 0.16, colorIndex: 1, glowIndex: 1, parallax: 0.5 },
    { x: 1.05, y: 0.35, radius: 0.09, colorIndex: 2, glowIndex: 2, parallax: 0.4 },
  ],
  nebulae: [
    { x: 0.18, y: 0.38, radius: 0.54, colorIndex: 0, driftX: 0, driftY: 0, pulseSpeed: 1 },
    { x: 0.68, y: 0.22, radius: 0.46, colorIndex: 2, driftX: 0, driftY: 0, pulseSpeed: 1.5 },
    { x: 0.45, y: 0.82, radius: 0.5, colorIndex: 3, driftX: 0, driftY: 0, pulseSpeed: 2.5 },
  ],
}

const TECHNO_THEME: SpaceTheme = {
  id: "genre-4",
  accent: "#ff00aa",
  starDensity: 1.35,
  starSpeed: 50,
  motionStyle: "steady",
  starColors: ["#ffffff", "#ffe8f8", "#ff00aa", "#00aaff", "#cc66ff", "#e8e8ff"],
  nebulaColors: ["#0a0018cc", "#ff00aa22", "#00aaff20", "#1a0830aa", "#060010cc"],
  planetColors: ["#180828", "#0a1848", "#280840"],
  planetGlowColors: ["#ff00aa60", "#00aaff55", "#cc66ff45"],
  bgGradient: ["#020006", "#0a0418", "#100828", "#040010"],
  planets: [
    { x: 0.7, y: 0.6, radius: 0.13, colorIndex: 0, glowIndex: 0, parallax: 0.4 },
    { x: 0.35, y: 0.75, radius: 0.14, colorIndex: 1, glowIndex: 1, parallax: 0.55 },
    { x: -0.1, y: 0.45, radius: 0.1, colorIndex: 2, glowIndex: 2, parallax: 0.6 },
  ],
  nebulae: [
    { x: 0.25, y: 0.3, radius: 0.5, colorIndex: 0, driftX: 0, driftY: 0, pulseSpeed: 1.2 },
    { x: 0.72, y: 0.35, radius: 0.44, colorIndex: 1, driftX: 0, driftY: 0, pulseSpeed: 1.4 },
    { x: 0.5, y: 0.78, radius: 0.48, colorIndex: 3, driftX: 0, driftY: 0, pulseSpeed: 1.8 },
  ],
}

export const GENRE_THEMES: Record<GenreId, SpaceTheme> = {
  "genre-1": IDM_THEME,
  "genre-2": DNB_THEME,
  "genre-3": DUBSTEP_THEME,
  "genre-4": TECHNO_THEME,
}

export function getThemeForGenre(id: GenreId | null): SpaceTheme {
  if (!id) return DEFAULT_THEME
  return GENRE_THEMES[id]
}

export function themeGlowColor(theme: SpaceTheme): string {
  return theme.planetGlowColors[0] ?? theme.accent
}

/** Parse #rrggbb or #rrggbbaa into rgba for trail fade. */
export function themeTrailColor(theme: SpaceTheme, alpha = 0.28): string {
  const hex = theme.bgGradient[0] ?? "#000000"
  const h = hex.replace("#", "").slice(0, 6)
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  return `rgba(${r},${g},${b},${alpha})`
}

export function themeCoreColors(theme: SpaceTheme): { inner: string; mid: string; outer: string } {
  const accent = theme.accent
  const secondary = theme.starColors[1] ?? theme.planetGlowColors[0] ?? accent
  const tertiary = theme.starColors[3] ?? theme.planetGlowColors[1] ?? accent
  return {
    inner: accent,
    mid: secondary,
    outer: tertiary,
  }
}
