import { useEffect, useRef, useState } from "react"
import { DEFAULT_THEME, type SpaceTheme } from "../../data/themes"
import { updateScene } from "./drawScene"
import { drawTransitionFrame } from "./renderFrame"
import { createSceneState, type SceneState } from "./sceneState"
import { resetTrails } from "./travelScene"

const FULL_DURATION_MS = 800
const REDUCED_DURATION_MS = 280

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false,
  )

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  return reduced
}

type SpaceCanvasProps = {
  theme: SpaceTheme
  className?: string
}

type TransitionState = {
  fromTheme: SpaceTheme
  toTheme: SpaceTheme
  progress: number
  startTime: number | null
}

const SpaceCanvas = ({ theme, className = "" }: SpaceCanvasProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sceneCacheRef = useRef<Map<string, SceneState>>(new Map())
  const sizeRef = useRef({ width: 0, height: 0, dpr: 1 })
  const lastTimeRef = useRef<number | null>(null)
  const rafRef = useRef<number>(0)
  const reducedMotion = usePrefersReducedMotion()
  const transitionRef = useRef<TransitionState>({
    fromTheme: DEFAULT_THEME,
    toTheme: theme,
    progress: 0,
    startTime: null,
  })

  useEffect(() => {
    transitionRef.current = {
      fromTheme: DEFAULT_THEME,
      toTheme: theme,
      progress: 0,
      startTime: null,
    }
    sceneCacheRef.current.forEach((s) => resetTrails(s.travel))
  }, [])

  useEffect(() => {
    const current = transitionRef.current
    if (theme.id === current.toTheme.id && current.progress >= 1) return

    sceneCacheRef.current.forEach((s) => resetTrails(s.travel))

    transitionRef.current = {
      fromTheme: current.progress >= 1 ? current.toTheme : current.fromTheme,
      toTheme: theme,
      progress: 0,
      startTime: null,
    }
  }, [theme.id])

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const getScene = (t: SpaceTheme, width: number, height: number): SceneState => {
      const key = `${t.id}-${width}-${height}`
      const cached = sceneCacheRef.current.get(key)
      if (cached) return cached

      const state = createSceneState(width, height, t.starColors.length, t.id)

      sceneCacheRef.current.set(key, state)
      return state
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const width = container.clientWidth
      const height = container.clientHeight
      sizeRef.current = { width, height, dpr }
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      sceneCacheRef.current.clear()
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(container)

    const loop = (timestamp: number) => {
      const { width, height } = sizeRef.current
      if (width <= 0 || height <= 0) {
        rafRef.current = requestAnimationFrame(loop)
        return
      }

      const last = lastTimeRef.current
      const dt = last != null ? Math.min((timestamp - last) / 1000, 0.05) : 0
      lastTimeRef.current = timestamp

      const duration = reducedMotion ? REDUCED_DURATION_MS : FULL_DURATION_MS
      const transition = transitionRef.current

      if (transition.progress < 1) {
        if (transition.startTime === null) {
          transition.startTime = timestamp
        }
        const elapsed = timestamp - transition.startTime
        transition.progress = Math.min(1, elapsed / duration)
        if (transition.progress >= 1) {
          transition.fromTheme = transition.toTheme
          sceneCacheRef.current.forEach((s) => resetTrails(s.travel))
        }
      }

      const { fromTheme, toTheme, progress } = transition
      const fromState = getScene(fromTheme, width, height)
      const toState = getScene(toTheme, width, height)

      const animate = !reducedMotion

      updateScene(fromState, width, height, fromTheme, dt, animate)
      if (toTheme.id !== fromTheme.id || progress < 1) {
        updateScene(toState, width, height, toTheme, dt, animate)
      }

      drawTransitionFrame(
        ctx,
        width,
        height,
        fromTheme,
        fromState,
        toTheme,
        toState,
        progress,
        reducedMotion,
      )

      rafRef.current = requestAnimationFrame(loop)
    }

    rafRef.current = requestAnimationFrame(loop)

    return () => {
      ro.disconnect()
      cancelAnimationFrame(rafRef.current)
      lastTimeRef.current = null
    }
  }, [reducedMotion])

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  )
}

export default SpaceCanvas
