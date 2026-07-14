import type { SpaceTheme } from "../../data/themes"
import type { SceneState } from "./sceneState"
import { drawScene } from "./drawScene"
import { resetTrails } from "./travelScene"

export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

export function drawTransitionFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  fromTheme: SpaceTheme,
  fromState: SceneState,
  toTheme: SpaceTheme,
  toState: SceneState,
  progress: number,
  reducedMotion: boolean,
): void {
  const eased = easeOutCubic(progress)
  const settled = reducedMotion || eased >= 1

  const draw = (
    theme: SpaceTheme,
    state: SceneState,
    alpha: number,
    opts: { useTrails: boolean; primeBackground: boolean },
  ) => {
    ctx.save()
    ctx.globalAlpha = alpha
    drawScene(ctx, width, height, theme, state, 1, opts)
    ctx.restore()
  }

  if (settled) {
    // HTML warp: never clear — trail fade accumulates motion blur
    draw(toTheme, toState, 1, {
      useTrails: !reducedMotion,
      primeBackground: !toState.travel.trailPrimed,
    })
    return
  }

  // Genre crossfade: clear once, no trails
  ctx.clearRect(0, 0, width, height)
  resetTrails(fromState.travel)
  resetTrails(toState.travel)

  if (eased <= 0) {
    draw(fromTheme, fromState, 1, { useTrails: false, primeBackground: true })
    return
  }

  const scale = 1.02 - 0.02 * eased
  const translateY = -4 + 4 * eased

  ctx.save()
  ctx.globalAlpha = eased
  ctx.translate(0, translateY)
  ctx.translate(width / 2, height / 2)
  ctx.scale(scale, scale)
  ctx.translate(-width / 2, -height / 2)
  draw(toTheme, toState, 1, { useTrails: false, primeBackground: true })
  ctx.restore()

  draw(fromTheme, fromState, 1 - eased, { useTrails: false, primeBackground: true })
}
