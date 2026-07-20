import {
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ElementType,
} from "react"
import { useSectionLit } from "../hooks/useActiveSection"

const BOX_ACCENT = "var(--color-brand-accent)"
const BOX_GLOW = "#d4ff0060"

type GlowBoxProps<T extends ElementType> = {
  sectionId: string
  as?: T
  className?: string
  style?: CSSProperties
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "style">

export function glowBoxClass(lit: boolean, className = ""): string {
  return ["glow-box", lit ? "glow-box--lit" : "", className]
    .filter(Boolean)
    .join(" ")
}

export function glowBoxStyle(style?: CSSProperties): CSSProperties {
  return {
    "--box-accent": BOX_ACCENT,
    "--box-glow": BOX_GLOW,
    ...style,
  } as CSSProperties
}

export function GlowBox<T extends ElementType = "div">({
  sectionId,
  as,
  className = "",
  style,
  ...props
}: GlowBoxProps<T>) {
  const lit = useSectionLit(sectionId)
  const Component = (as ?? "div") as ElementType

  return (
    <Component
      className={glowBoxClass(lit, className)}
      style={glowBoxStyle(style)}
      {...props}
    />
  )
}
