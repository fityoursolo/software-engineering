"use client"

import { useEffect, useState } from "react"
import { Clock } from "lucide-react"

interface TimerProps {
  durationInMinutes: number
  onTimeUp: () => void
}

export function Timer({ durationInMinutes, onTimeUp }: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(durationInMinutes * 60)

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp()
      return
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [timeLeft, onTimeUp])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  const isLowTime = timeLeft < 300 // Less than 5 minutes
  const isCritical = timeLeft < 60 // Less than 1 minute

  return (
    <div
      className={`flex items-center gap-2 rounded-lg border px-4 py-2 font-mono text-lg font-semibold ${
        isCritical
          ? "border-destructive bg-destructive/10 text-destructive"
          : isLowTime
            ? "border-chart-3 bg-chart-3/10 text-chart-3"
            : "border-border bg-card"
      }`}
    >
      <Clock className="h-5 w-5" />
      <span>
        {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
      </span>
    </div>
  )
}
