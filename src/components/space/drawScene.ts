import type { SpaceTheme } from "../../data/themes"
import { themeTrailColor } from "../../data/themes"
import type { SceneState } from "./sceneState"
import {
  getTravelMotion,
  htmlStarRadius,
  projectWarp,
  updateTravelScene,
  type TravelMotion,
} from "./travelScene"

export type DrawSceneOptions = {
  useTrails?: boolean
  primeBackground?: boolean
}

function pickColor(colors: string[], index: number): string {
  return colors[index % colors.length] ?? colors[0] ?? "#ffffff"
}

function parseHex(hex: string): { r: number; g: number; b: number } {
  const h = hex.replace("#", "").slice(0, 6)
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
  }
}

function lighten(hex: string, amount: number): string {
  const { r, g, b } = parseHex(hex)
  return `rgb(${Math.min(255, r + amount * 255)},${Math.min(255, g + amount * 255)},${Math.min(255, b + amount * 255)})`
}

function darken(hex: string, amount: number): string {
  const { r, g, b } = parseHex(hex)
  return `rgb(${Math.max(0, r - amount * 255)},${Math.max(0, g - amount * 255)},${Math.max(0, b - amount * 255)})`
}

/** HTML: fillRect rgba(0,0,0,0.3) — motion trail fade */
function drawTrailFade(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  theme: SpaceTheme,
): void {
  ctx.fillStyle = themeTrailColor(theme, 0.3)
  ctx.fillRect(0, 0, width, height)
}

function drawSolidBlack(ctx: CanvasRenderingContext2D, width: number, height: number, theme: SpaceTheme): void {
  ctx.fillStyle = theme.bgGradient[0] ?? "#000000"
  ctx.fillRect(0, 0, width, height)
}

function drawWarpNebula(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  color: string,
  alpha: number,
): void {
  if (radius < 4) return
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius)
  g.addColorStop(0, color)
  g.addColorStop(0.6, color)
  g.addColorStop(1, "transparent")
  ctx.globalAlpha = alpha * 0.5
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, Math.PI * 2)
  ctx.fill()
  ctx.globalAlpha = 1
}

function drawWarpPlanet(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  base: string,
  glow: string,
): void {
  if (radius < 2) return
  const glowGrad = ctx.createRadialGradient(x, y, radius * 0.3, x, y, radius * 2)
  glowGrad.addColorStop(0, glow)
  glowGrad.addColorStop(1, "transparent")
  ctx.fillStyle = glowGrad
  ctx.beginPath()
  ctx.arc(x, y, radius * 2, 0, Math.PI * 2)
  ctx.fill()

  const bodyGrad = ctx.createRadialGradient(x - radius * 0.25, y - radius * 0.25, 0, x, y, radius)
  bodyGrad.addColorStop(0, lighten(base, 0.3))
  bodyGrad.addColorStop(0.6, base)
  bodyGrad.addColorStop(1, darken(base, 0.35))
  ctx.fillStyle = bodyGrad
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, Math.PI * 2)
  ctx.fill()
}

function drawWarpBodies(
  ctx: CanvasRenderingContext2D,
  state: SceneState,
  theme: SpaceTheme,
  centerX: number,
  centerY: number,
  width: number,
): void {
  const travel = state.travel!
  const min = Math.min(width, travel.height)

  const projected = travel.bodies
    .map((body) => ({
      body,
      p: projectWarp(body.x, body.y, body.z, centerX, centerY),
    }))
    .sort((a, b) => b.p.z - a.p.z)

  for (const { body, p } of projected) {
    const baseRadius = body.radius * min * 0.35
    const radius = baseRadius * p.k * 0.04

    if (body.kind === "nebula") {
      drawWarpNebula(
        ctx,
        p.x,
        p.y,
        Math.max(radius * 2.2, 12),
        pickColor(theme.nebulaColors, body.colorIndex),
        Math.min(0.75, 0.15 + p.k * 0.06),
      )
    } else {
      drawWarpPlanet(
        ctx,
        p.x,
        p.y,
        Math.max(radius, 4),
        pickColor(theme.planetColors, body.colorIndex),
        pickColor(theme.planetGlowColors, body.glowIndex),
      )
    }
  }
}

/** HTML-style stars: simple filled circles, trails provide motion blur */
function drawWarpStars(
  ctx: CanvasRenderingContext2D,
  state: SceneState,
  theme: SpaceTheme,
  centerX: number,
  centerY: number,
  width: number,
  motion: TravelMotion,
): void {
  const travel = state.travel!

  for (const star of travel.stars) {
    const p = projectWarp(star.x, star.y, star.z, centerX, centerY)
    const radius = htmlStarRadius(star.z, width)
    if (radius <= 0) continue

    const color = pickColor(theme.starColors, star.colorIndex)
    ctx.globalAlpha = motion.glitch && Math.random() > 0.9 ? 0.3 : 1
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(p.x, p.y, radius, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
}

export function drawScene(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  theme: SpaceTheme,
  state: SceneState,
  _motionPulse: number,
  options: DrawSceneOptions = {},
): void {
  const travel = state.travel
  if (!travel) return

  const motion = getTravelMotion(theme.motionStyle, travel.time)
  const centerX = width / 2
  const centerY = height / 2
  const useTrails = options.useTrails ?? false

  if (options.primeBackground || !travel.trailPrimed) {
    drawSolidBlack(ctx, width, height, theme)
    travel.trailPrimed = true
  } else if (useTrails) {
    drawTrailFade(ctx, width, height, theme)
  } else {
    drawSolidBlack(ctx, width, height, theme)
  }

  ctx.save()
  ctx.translate(motion.shakeX, motion.shakeY)

  drawWarpBodies(ctx, state, theme, centerX, centerY, width)
  drawWarpStars(ctx, state, theme, centerX, centerY, width, motion)

  ctx.restore()
}

export function updateScene(
  state: SceneState,
  width: number,
  height: number,
  theme: SpaceTheme,
  _dt: number,
  animate: boolean,
): void {
  if (!state.travel) return
  const motion = getTravelMotion(theme.motionStyle, state.travel.time)
  updateTravelScene(state.travel, width, height, theme, motion, animate)
}
