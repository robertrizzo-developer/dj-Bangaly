import { useState } from "react"

const DatePicker = ({ value, onChange }: any) => {
  const [open, setOpen] = useState(false)
  const [currentDate, setCurrentDate] = useState(new Date())

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ]

  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const generateDates = () => {
    const dates = []
    for (let i = 1; i <= daysInMonth; i++) {
      dates.push(new Date(year, month, i))
    }
    return dates
  }

  const dates = generateDates()
  const today = new Date()

  const isPast = (date: Date) => {
    return date < new Date(today.setHours(0, 0, 0, 0))
  }

  const handleSelect = (date: Date) => {
    const formatted = date.toISOString().split("T")[0]
    onChange(formatted)
    setOpen(false)
  }

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1))
  }

  return (
    <div className="relative">

      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="border border-gray-300 px-4 py-3 w-full text-left text-sm focus:outline-none focus:border-black transition"
      >
        {value || "Bröllopsdatum"}
      </button>

      {/* Calendar */}
      {open && (
        <div className="absolute top-full mt-3 w-full bg-white border border-gray-200 shadow-xl p-4 z-50">

          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <button onClick={prevMonth} className="text-sm px-2">←</button>

            <span className="text-sm font-light tracking-wide">
              {monthNames[month]} {year}
            </span>

            <button onClick={nextMonth} className="text-sm px-2">→</button>
          </div>

          {/* Days grid */}
          <div className="grid grid-cols-7 gap-2 text-sm text-center">

            {dates.map((date, index) => {
              const formatted = date.toISOString().split("T")[0]
              const disabled = isPast(date)

              return (
                <button
                  key={index}
                  type="button"
                  disabled={disabled}
                  onClick={() => handleSelect(date)}
                  className={`
                    p-2 transition
                    ${disabled ? "text-gray-300 cursor-not-allowed" : "hover:bg-black hover:text-white"}
                    ${value === formatted ? "bg-black text-white" : ""}
                  `}
                >
                  {date.getDate()}
                </button>
              )
            })}

          </div>

        </div>
      )}

    </div>
  )
}

export default DatePicker