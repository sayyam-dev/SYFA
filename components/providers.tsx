
import type { ReactNode } from "react";

export function Providers({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}


// "use client"

// import { ThemeProvider } from "next-themes"
// import type { ReactNode } from "react"

// export function Providers({ children }: { children: ReactNode }) {
//   return (
//     <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
//       {children}
//     </ThemeProvider>
//   )
// }


// "use client"

// import { ThemeProvider } from "next-themes"
// import type { ReactNode } from "react"
// import { useEffect, useState } from "react"

// export function Providers({ children }: { children: ReactNode }) {
//   const [mounted, setMounted] = useState(false)

//   useEffect(() => {
//     setMounted(true)
//   }, [])

//   if (!mounted) return null

//   return (
//     <ThemeProvider
//       attribute="class"
//       defaultTheme="dark"
//       enableSystem
//       disableTransitionOnChange
//     >
//       {children}
//     </ThemeProvider>
//   )
// }