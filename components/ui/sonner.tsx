
"use client";

import {
  Toaster as Sonner,
  type ToasterProps,
} from "sonner";

import {
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
  OctagonXIcon,
  Loader2Icon,
} from "lucide-react";

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4 text-emerald-600" />,
        info: <InfoIcon className="size-4 text-[#2563EB]" />,
        warning: <TriangleAlertIcon className="size-4 text-amber-600" />,
        error: <OctagonXIcon className="size-4 text-red-600" />,
        loading: <Loader2Icon className="size-4 animate-spin text-[#2563EB]" />,
      }}
      style={
        {
          "--normal-bg": "#FFFFFF",
          "--normal-text": "#081B33",
          "--normal-border": "#E2E8F0",
          "--border-radius": "12px",
          "--success-bg": "#F0FDF4",
          "--success-border": "#BBF7D0",
          "--success-text": "#166534",
          "--error-bg": "#FEF2F2",
          "--error-border": "#FECACA",
          "--error-text": "#991B1B",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast:
            "cn-toast border border-slate-200 shadow-lg shadow-slate-900/5",
          title: "font-semibold text-[#081B33]",
          description: "text-slate-600",
          actionButton: "bg-[#2563EB] text-white hover:bg-[#1D4ED8]",
          cancelButton: "bg-slate-100 text-slate-700 hover:bg-slate-200",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };


// "use client"

// import { useTheme } from "next-themes"
// import { Toaster as Sonner, type ToasterProps } from "sonner"
// import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react"

// const Toaster = ({ ...props }: ToasterProps) => {
//   const { theme = "system" } = useTheme()

//   return (
//     <Sonner
//       theme={theme as ToasterProps["theme"]}
//       className="toaster group"
//       icons={{
//         success: (
//           <CircleCheckIcon className="size-4" />
//         ),
//         info: (
//           <InfoIcon className="size-4" />
//         ),
//         warning: (
//           <TriangleAlertIcon className="size-4" />
//         ),
//         error: (
//           <OctagonXIcon className="size-4" />
//         ),
//         loading: (
//           <Loader2Icon className="size-4 animate-spin" />
//         ),
//       }}
//       style={
//         {
//           "--normal-bg": "var(--popover)",
//           "--normal-text": "var(--popover-foreground)",
//           "--normal-border": "var(--border)",
//           "--border-radius": "var(--radius)",
//         } as React.CSSProperties
//       }
//       toastOptions={{
//         classNames: {
//           toast: "cn-toast",
//         },
//       }}
//       {...props}
//     />
//   )
// }

// export { Toaster }
