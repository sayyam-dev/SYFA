
"use client";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.08,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const reducedFadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 0,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0,
    },
  },
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "span";
}

export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      className={className}
      variants={shouldReduceMotion ? reducedFadeUp : fadeUp}
      custom={delay}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        margin: "-80px",
      }}
    >
      {children}
    </MotionTag>
  );
}

interface RevealGroupProps {
  children: ReactNode;
  className?: string;
}

export function RevealGroup({
  children,
  className,
}: RevealGroupProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        margin: "-80px",
      }}
      variants={
        shouldReduceMotion
          ? {
              hidden: {},
              show: {
                transition: {
                  staggerChildren: 0,
                },
              },
            }
          : {
              hidden: {},
              show: {
                transition: {
                  staggerChildren: 0.08,
                },
              },
            }
      }
    >
      {children}
    </motion.div>
  );
}

// Reusable animation variants for other components.
export const itemFadeUp = fadeUp;

// Convenience animation component.
export function FadeUp({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal className={className} delay={delay}>
      {children}
    </Reveal>
  );
}

// Reusable section heading component.
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center"
          ? "mx-auto max-w-2xl items-center text-center"
          : "max-w-2xl items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-blue-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
          {eyebrow}
        </span>
      )}

      <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-[#081B33] text-balance sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
        {title}
      </h2>

      {description && (
        <p className="text-pretty text-base leading-relaxed text-slate-600 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}


// "use client"

// import { motion, type Variants } from "motion/react"
// import type { ReactNode } from "react"
// import { cn } from "@/lib/utils"

// const fadeUp: Variants = {
//   hidden: { opacity: 0, y: 24 },
//   show: (i: number = 0) => ({
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
//   }),
// }

// export function Reveal({
//   children,
//   className,
//   delay = 0,
//   as = "div",
// }: {
//   children: ReactNode
//   className?: string
//   delay?: number
//   as?: "div" | "section" | "li" | "span"
// }) {
//   const MotionTag = motion[as] as typeof motion.div
//   return (
//     <MotionTag
//       className={className}
//       variants={fadeUp}
//       custom={delay}
//       initial="hidden"
//       whileInView="show"
//       viewport={{ once: true, margin: "-80px" }}
//     >
//       {children}
//     </MotionTag>
//   )
// }

// export function RevealGroup({
//   children,
//   className,
// }: {
//   children: ReactNode
//   className?: string
// }) {
//   return (
//     <motion.div
//       className={className}
//       initial="hidden"
//       whileInView="show"
//       viewport={{ once: true, margin: "-80px" }}
//       variants={{
//         hidden: {},
//         show: { transition: { staggerChildren: 0.08 } },
//       }}
//     >
//       {children}
//     </motion.div>
//   )
// }

// export const itemFadeUp = fadeUp

// // Convenience alias used across section components.
// export function FadeUp({
//   children,
//   className,
//   delay = 0,
// }: {
//   children: ReactNode
//   className?: string
//   delay?: number
// }) {
//   return (
//     <Reveal className={className} delay={delay}>
//       {children}
//     </Reveal>
//   )
// }

// export function SectionHeader({
//   eyebrow,
//   title,
//   description,
//   align = "center",
//   className,
// }: {
//   eyebrow?: string
//   title: ReactNode
//   description?: string
//   align?: "center" | "left"
//   className?: string
// }) {
//   return (
//     <div
//       className={cn(
//         "flex flex-col gap-4",
//         align === "center" ? "mx-auto max-w-2xl text-center items-center" : "max-w-2xl",
//         className,
//       )}
//     >
//       {eyebrow && (
//         <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium uppercase tracking-widest text-primary">
//           {eyebrow}
//         </span>
//       )}
//       <h2 className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
//         {title}
//       </h2>
//       {description && (
//         <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
//           {description}
//         </p>
//       )}
//     </div>
//   )
// }
