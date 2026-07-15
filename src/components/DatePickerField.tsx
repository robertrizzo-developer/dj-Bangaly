import { useRef, type CSSProperties } from "react"
import { Calendar } from "lucide-react"

type DatePickerFieldProps = {
  id: string
  name: string
  value: string
  onChange: (value: string) => void
  className?: string
  style?: CSSProperties
  min?: string
  openCalendarLabel: string
  "aria-invalid"?: boolean | "true" | "false"
}

function toIsoDate(value: string): string {
  return value.replace(/\//g, "-")
}

function fromIsoDate(value: string): string {
  return value.replace(/-/g, "/")
}

export function DatePickerField({
  id,
  name,
  value,
  onChange,
  className = "",
  style,
  min,
  openCalendarLabel,
  "aria-invalid": ariaInvalid,
}: DatePickerFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const openPicker = () => {
    const input = inputRef.current
    if (!input) return

    input.focus()
    if (typeof input.showPicker === "function") {
      try {
        input.showPicker()
      } catch {
        // Some browsers block showPicker outside a direct user gesture chain.
      }
    }
  }

  return (
    <div className="relative">
      <input
        ref={inputRef}
        id={id}
        name={name}
        type="date"
        value={value ? toIsoDate(value) : ""}
        min={min}
        onChange={(e) => onChange(fromIsoDate(e.target.value))}
        className={`contact-date-input ${className}`.trim()}
        style={style}
        aria-invalid={ariaInvalid}
      />
      <button
        type="button"
        onClick={openPicker}
        className="absolute right-0 top-0 flex h-12 min-h-12 w-12 items-center justify-center text-brand-muted transition-colors hover:text-brand-accent md:min-h-11"
        aria-label={openCalendarLabel}
      >
        <Calendar className="h-5 w-5" strokeWidth={1.5} aria-hidden />
      </button>
    </div>
  )
}
