import type { MotionStyle, SpaceTheme } from "../../data/themes"

/** Matches the HTML demo: k = FOCAL_LENGTH / z */
export const FOCAL_LENGTH = 128

/** Same warp speed for every genre (HTML: 2–5 per frame). */
export const WARP_SPEED_MIN = 2
export const WARP_SPEED_MAX = 5

/** Fixed star count — identical warp density for every genre. */
export const WARP_STAR_COUNT = 320

const MAX_NEBULAE = 2
const MAX_PLANETS = 2

export type WarpStar = {
  x: number
  y: number
  z: number
  speed: number
  colorIndex: number
}

export type WarpBody = {
  x: number
  y: number
  z: number
  kind: "nebula" | "planet"
  radius: number
  colorIndex: number
  glowIndex: number
  speed: number
}

export type TravelSceneState = {
  stars: WarpStar[]
  bodies: WarpBody[]
  time: number
  width: number
  height: number
  trailPrimed: boolean
  nextNebulaSpawn: number
  nextPlanetSpawn: number
}

function seededRandom(seed: string) {
  let h = 0
  for (let i = 0; i < seed.length; i++) {
    h = (h << 5) - h + seed.charCodeAt(i)
    h |= 0
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 0x45d9f3b)
    h = Math.imul(h ^ (h >>> 13), 0x45d9f3b)
    h = (h ^ (h >>> 16)) >>> 0
    return h / 4294967296
  }
}

export function randomWarpSpeed(rand: () => number = Math.random): number {
  return WARP_SPEED_MIN + rand() * (WARP_SPEED_MAX - WARP_SPEED_MIN)
}

export type Projected = {
  x: number
  y: number
  k: number
  z: number
}

export function projectWarp(
  x: number,
  y: number,
  z: number,
  centerX: number,
  centerY: number,
): Projected {
  const safeZ = Math.max(z, 0.001)
  const k = FOCAL_LENGTH / safeZ
  return {
    x: centerX + x * k,
    y: centerY + y * k,
    k,
    z: safeZ,
  }
}

export function htmlStarRadius(z: number, width: number): number {
  return Math.max(0.1, 1.5 - (z / width) * 1.5)
}

export function createTravelScene(
  width: number,
  height: number,
  colorCount: number,
  seed: string,
): TravelSceneState {
  const rand = seededRandom(seed)
  const stars: WarpStar[] = []

  for (let i = 0; i < WARP_STAR_COUNT; i++) {
    stars.push({
      x: (rand() - 0.5) * width,
      y: (rand() - 0.5) * height,
      z: rand() * width,
      speed: randomWarpSpeed(rand),
      colorIndex: Math.floor(rand() * colorCount),
    })
  }

  return {
    stars,
    bodies: [],
    time: 0,
    width,
    height,
    trailPrimed: false,
    nextNebulaSpawn: 1 + rand() * 2,
    nextPlanetSpawn: 2 + rand() * 3,
  }
}

function respawnStar(star: WarpStar, width: number, height: number, colorCount: number, rand: () => number): void {
  star.x = (rand() - 0.5) * width
  star.y = (rand() - 0.5) * height
  star.z = width
  star.speed = randomWarpSpeed(rand)
  star.colorIndex = Math.floor(rand() * colorCount)
}

function spawnRandomBody(
  state: TravelSceneState,
  kind: "nebula" | "planet",
  theme: SpaceTheme,
  rand: () => number,
): void {
  const { width, height } = state
  const spread = kind === "nebula" ? 1.6 : 1.8
  const colorIndex = Math.floor(rand() * theme.planetColors.length)
  const glowIndex = Math.floor(rand() * theme.planetGlowColors.length)

  state.bodies.push({
    x: (rand() - 0.5) * width * spread,
    y: (rand() - 0.5) * height * spread,
    z: width,
    kind,
    radius: kind === "nebula" ? 0.32 + rand() * 0.28 : 0.07 + rand() * 0.14,
    colorIndex,
    glowIndex,
    speed: randomWarpSpeed(rand),
  })
}

function countBodies(state: TravelSceneState, kind: "nebula" | "planet"): number {
  return state.bodies.filter((b) => b.kind === kind).length
}

function trySpawnBodies(state: TravelSceneState, theme: SpaceTheme, dt: number): void {
  state.nextNebulaSpawn -= dt
  if (state.nextNebulaSpawn <= 0 && countBodies(state, "nebula") < MAX_NEBULAE) {
    spawnRandomBody(state, "nebula", theme, Math.random)
    state.nextNebulaSpawn = 2.5 + Math.random() * 4
  }

  state.nextPlanetSpawn -= dt
  if (state.nextPlanetSpawn <= 0 && countBodies(state, "planet") < MAX_PLANETS) {
    spawnRandomBody(state, "planet", theme, Math.random)
    state.nextPlanetSpawn = 3.5 + Math.random() * 5
  }
}

export type TravelMotion = {
  shakeX: number
  shakeY: number
  glitch: boolean
}

/** Visual-only motion per genre — no shake; keeps perceived speed identical. */
export function getTravelMotion(style: MotionStyle, time: number): TravelMotion {
  switch (style) {
    case "glitchy": {
      const stutter = Math.sin(time * 19.7) > 0.82
      return { shakeX: 0, shakeY: 0, glitch: stutter }
    }
    default:
      return { shakeX: 0, shakeY: 0, glitch: false }
  }
}

export function updateTravelScene(
  state: TravelSceneState,
  width: number,
  height: number,
  theme: SpaceTheme,
  motion: TravelMotion,
  animate: boolean,
): void {
  state.width = width
  state.height = height
  if (!animate) return

  const dt = 1 / 60
  state.time += dt

  trySpawnBodies(state, theme, dt)

  for (const star of state.stars) {
    if (motion.glitch && Math.random() > 0.92) {
      star.x += (Math.random() - 0.5) * 8
      star.y += (Math.random() - 0.5) * 8
    }

    star.z -= star.speed

    if (star.z <= 0) {
      respawnStar(star, width, height, theme.starColors.length, Math.random)
    }
  }

  state.bodies = state.bodies.filter((body) => {
    body.z -= body.speed
    return body.z > 0
  })
}

export function resetTrails(state: TravelSceneState): void {
  state.trailPrimed = false
}
