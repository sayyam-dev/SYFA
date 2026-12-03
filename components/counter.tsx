
"use client"

import { useEffect, useRef, useState } from "react"
import { useInView, useReducedMotion } from "motion/react"

interface CounterProps {
  value: number
  suffix?: string
  duration?: number
  className?: string
}

export function Counter({
  value,
  suffix = "",
  duration = 1800,
  className,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)

  const inView = useInView(ref, {
    once: true,
    margin: "-60px",
  })

  const shouldReduceMotion = useReducedMotion()

  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return

    // Show the final value immediately for reduced-motion users.
    if (shouldReduceMotion) {
      setDisplay(value)
      return
    }

    // Validate animation duration.
    const safeDuration =
      Number.isFinite(duration) && duration > 0
        ? duration
        : 1

    let animationFrame = 0
    const startTime = performance.now()

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime

      const progress = Math.min(
        elapsed / safeDuration,
        1,
      )

      // Smooth ease-out animation.
      const easedProgress =
        1 - Math.pow(1 - progress, 3)

      const currentValue = Math.round(
        easedProgress * value,
      )

      setDisplay(currentValue)

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      } else {
        setDisplay(value)
      }
    }

    // Handle zero-duration animations immediately.
    if (safeDuration <= 1) {
      setDisplay(value)
      return
    }

    animationFrame = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animationFrame)
    }
  }, [inView, value, duration, shouldReduceMotion])

  return (
    <span
      ref={ref}
      className={className}
      aria-label={`${value}${suffix}`}
    >
      {display}
      {suffix}
    </span>
  )
}


// "use client"

// import { useEffect, useRef, useState } from "react"
// import { useInView } from "motion/react"

// export function Counter({
//   value,
//   suffix = "",
//   duration = 1800,
//   className,
// }: {
//   value: number
//   suffix?: string
//   duration?: number
//   className?: string
// }) {
//   const ref = useRef<HTMLSpanElement>(null)
//   const inView = useInView(ref, { once: true, margin: "-60px" })
//   const [display, setDisplay] = useState(0)

//   useEffect(() => {
//     if (!inView) return
//     let raf = 0
//     const start = performance.now()
//     const tick = (now: number) => {
//       const progress = Math.min((now - start) / duration, 1)
//       const eased = 1 - Math.pow(1 - progress, 3)
//       setDisplay(Math.round(eased * value))
//       if (progress < 1) raf = requestAnimationFrame(tick)
//     }
//     raf = requestAnimationFrame(tick)
//     return () => cancelAnimationFrame(raf)
//   }, [inView, value, duration])

//   return (
//     <span ref={ref} className={className}>
//       {display}
//       {suffix}
//     </span>
//   )
// }
