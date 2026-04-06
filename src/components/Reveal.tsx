import {
  Children,
  Fragment,
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react"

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

type RevealProps = {
  children: ReactNode
  className?: string
  style?: CSSProperties
  /** Root margin passed to IntersectionObserver */
  rootMargin?: string
  threshold?: number
}

/**
 * Fade in + slight upward motion when the element enters the viewport.
 * Respects prefers-reduced-motion.
 */
export function Reveal({
  children,
  className = "",
  style,
  rootMargin = "0px 0px -8% 0px",
  threshold = 0.08,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [revealed, setRevealed] = useState(false)
  const reducedMotion = usePrefersReducedMotion()
  const active = reducedMotion || revealed

  useEffect(() => {
    if (reducedMotion) return
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setRevealed(true)
          io.disconnect()
        }
      },
      { rootMargin, threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reducedMotion, rootMargin, threshold])

  return (
    <div
      ref={ref}
      className={`transform-gpu transition-[opacity,transform] duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${active ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"} ${className}`}
      style={style}
    >
      {children}
    </div>
  )
}

type RevealStaggerProps = {
  children: ReactNode
  className?: string
  itemClassName?: string
  /** Max items that receive incremental delay */
  staggerCap?: number
  delayStepMs?: number
}

const staggerAnimBase =
  "transform-gpu transition-[opacity,transform] duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"

/**
 * Staggers reveal for a small set of children (e.g. story cards).
 * Merges animation classes onto each child via cloneElement so CSS Grid
 * column spans on the child (e.g. md:col-span-7) apply to grid items.
 * Non-element children are wrapped in a div (fallback).
 */
export function RevealStagger({
  children,
  className = "",
  itemClassName = "",
  staggerCap = 10,
  delayStepMs = 70,
}: RevealStaggerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [revealed, setRevealed] = useState(false)
  const reducedMotion = usePrefersReducedMotion()
  const active = reducedMotion || revealed
  const items = Children.toArray(children)

  useEffect(() => {
    if (reducedMotion) return
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setRevealed(true)
          io.disconnect()
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reducedMotion])

  return (
    <div ref={ref} className={className}>
      {items.map((child, i) => {
        const delay =
          active && !reducedMotion
            ? `${Math.min(i, staggerCap) * delayStepMs}ms`
            : "0ms"
        const stateClass = active
          ? "translate-y-0 opacity-100"
          : "translate-y-6 opacity-0"
        const motionClass =
          `${staggerAnimBase} ${stateClass} ${itemClassName}`.trim()

        if (!isValidElement(child)) {
          return (
            <div
              key={i}
              className={motionClass}
              style={{ transitionDelay: delay }}
            >
              {child}
            </div>
          )
        }

        const existing = child as ReactElement<{
          className?: string
          style?: CSSProperties
        }>
        const prevClass = existing.props.className
        const mergedClass = [motionClass, prevClass].filter(Boolean).join(" ")
        const slotKey =
          existing.key != null ? existing.key : `reveal-stagger-${i}`

        return (
          <Fragment key={slotKey}>
            {cloneElement(existing, {
              className: mergedClass,
              style: { ...existing.props.style, transitionDelay: delay },
            })}
          </Fragment>
        )
      })}
    </div>
  )
}
