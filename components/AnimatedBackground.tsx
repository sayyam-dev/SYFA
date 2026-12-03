
'use client'

import { motion, useReducedMotion } from 'framer-motion'

export function AnimatedBackground() {
  const shouldReduceMotion = useReducedMotion()

  const animationTransition = {
    duration: 10,
    repeat: Infinity,
    repeatType: 'reverse' as const,
    ease: 'easeInOut' as const,
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Brand Blue Glow */}
      <motion.div
        className="absolute -right-40 -top-40 h-80 w-80 rounded-full bg-[#2563EB]/15 blur-3xl"
        animate={
          shouldReduceMotion
            ? { opacity: 0.12 }
            : {
                scale: [1, 1.15, 1],
                x: [0, 25, 0],
                y: [0, 20, 0],
                opacity: [0.12, 0.18, 0.12],
              }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : animationTransition
        }
      />

      {/* Brand Cyan Glow */}
      <motion.div
        className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-[#06B6D4]/15 blur-3xl"
        animate={
          shouldReduceMotion
            ? { opacity: 0.12 }
            : {
                scale: [1.1, 1, 1.1],
                x: [0, -25, 0],
                y: [0, -20, 0],
                opacity: [0.1, 0.17, 0.1],
              }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : {
                ...animationTransition,
                duration: 12,
              }
        }
      />

      {/* Soft Blue-Cyan Accent */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2563EB]/[0.06] blur-3xl"
        animate={
          shouldReduceMotion
            ? { opacity: 0.06 }
            : {
                scale: [1, 1.12, 1],
                opacity: [0.04, 0.08, 0.04],
              }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : {
                ...animationTransition,
                duration: 14,
              }
        }
      />
    </div>
  )
}


// 'use client'

// import { motion } from 'framer-motion'

// export function AnimatedBackground() {
//   return (
//     <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
//       {/* Animated Blobs */}
//       <motion.div
//         className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10"
//         animate={{
//           scale: [1, 1.2, 1],
//           x: [0, 50, 0],
//           y: [0, 30, 0],
//         }}
//         transition={{
//           duration: 8,
//           repeat: Infinity,
//           repeatType: 'reverse',
//         }}
//       />
//       <motion.div
//         className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10"
//         animate={{
//           scale: [1.2, 1, 1.2],
//           x: [0, -50, 0],
//           y: [0, -30, 0],
//         }}
//         transition={{
//           duration: 8,
//           repeat: Infinity,
//           repeatType: 'reverse',
//         }}
//       />
//       <motion.div
//         className="absolute top-1/2 left-1/2 w-80 h-80 bg-amber-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 dark:opacity-5"
//         animate={{
//           scale: [1, 1.1, 1],
//           x: [0, 30, 0],
//           y: [0, -30, 0],
//         }}
//         transition={{
//           duration: 10,
//           repeat: Infinity,
//           repeatType: 'reverse',
//         }}
//       />
//     </div>
//   )
// }
