
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "group/badge inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-red-500 aria-invalid:ring-2 aria-invalid:ring-red-500/20 [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default:
          "bg-[#2563EB] text-white [a]:hover:bg-[#1D4ED8]",
        secondary:
          "bg-[#EAF1FF] text-[#1E40AF] [a]:hover:bg-[#DBEAFE]",
        destructive:
          "border border-red-200 bg-red-50 text-red-700 [a]:hover:bg-red-100",
        outline:
          "border-slate-200 bg-white text-[#081B33] [a]:hover:bg-slate-50",
        ghost:
          "bg-transparent text-slate-600 hover:bg-slate-100 hover:text-[#081B33]",
        link:
          "bg-transparent text-[#2563EB] underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  });
}

export { Badge, badgeVariants };


// import { mergeProps } from "@base-ui/react/merge-props"
// import { useRender } from "@base-ui/react/use-render"
// import { cva, type VariantProps } from "class-variance-authority"

// import { cn } from "@/lib/utils"

// const badgeVariants = cva(
//   "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
//   {
//     variants: {
//       variant: {
//         default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
//         secondary:
//           "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
//         destructive:
//           "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
//         outline:
//           "border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
//         ghost:
//           "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
//         link: "text-primary underline-offset-4 hover:underline",
//       },
//     },
//     defaultVariants: {
//       variant: "default",
//     },
//   }
// )

// function Badge({
//   className,
//   variant = "default",
//   render,
//   ...props
// }: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
//   return useRender({
//     defaultTagName: "span",
//     props: mergeProps<"span">(
//       {
//         className: cn(badgeVariants({ variant }), className),
//       },
//       props
//     ),
//     render,
//     state: {
//       slot: "badge",
//       variant,
//     },
//   })
// }

// export { Badge, badgeVariants }
