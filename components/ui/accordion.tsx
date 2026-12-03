
import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { ChevronDownIcon } from "lucide-react";

import { cn } from "@/lib/utils";

function Accordion({
  className,
  ...props
}: AccordionPrimitive.Root.Props) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("flex w-full flex-col", className)}
      {...props}
    />
  );
}

function AccordionItem({
  className,
  ...props
}: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        "border-b border-slate-200 last:border-b-0",
        className
      )}
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  children,
  ...props
}: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger flex flex-1 items-center justify-between gap-4 rounded-lg py-4 text-left text-sm font-semibold text-[#081B33] transition-colors hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 aria-disabled:pointer-events-none aria-disabled:opacity-50",
          className
        )}
        {...props}
      >
        <span>{children}</span>

        <ChevronDownIcon
          data-slot="accordion-trigger-icon"
          className="size-4 shrink-0 text-[#2563EB] transition-transform duration-200 group-aria-expanded/accordion-trigger:rotate-180"
          aria-hidden="true"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="overflow-hidden text-sm text-slate-600 data-open:animate-accordion-down data-closed:animate-accordion-up"
      {...props}
    >
      <div
        className={cn(
          "pb-4 leading-7 [&_a]:font-medium [&_a]:text-[#2563EB] [&_a]:underline [&_a]:underline-offset-4 [&_a]:hover:text-[#06B6D4] [&_p:not(:last-child)]:mb-4",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  );
}

export {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
};


// import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"

// import { cn } from "@/lib/utils"
// import { ChevronDownIcon, ChevronUpIcon } from "lucide-react"

// function Accordion({ className, ...props }: AccordionPrimitive.Root.Props) {
//   return (
//     <AccordionPrimitive.Root
//       data-slot="accordion"
//       className={cn("flex w-full flex-col", className)}
//       {...props}
//     />
//   )
// }

// function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
//   return (
//     <AccordionPrimitive.Item
//       data-slot="accordion-item"
//       className={cn("not-last:border-b", className)}
//       {...props}
//     />
//   )
// }

// function AccordionTrigger({
//   className,
//   children,
//   ...props
// }: AccordionPrimitive.Trigger.Props) {
//   return (
//     <AccordionPrimitive.Header className="flex">
//       <AccordionPrimitive.Trigger
//         data-slot="accordion-trigger"
//         className={cn(
//           "group/accordion-trigger relative flex flex-1 items-start justify-between rounded-lg border border-transparent py-2.5 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:after:border-ring aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ml-auto **:data-[slot=accordion-trigger-icon]:size-4 **:data-[slot=accordion-trigger-icon]:text-muted-foreground",
//           className
//         )}
//         {...props}
//       >
//         {children}
//         <ChevronDownIcon data-slot="accordion-trigger-icon" className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden" />
//         <ChevronUpIcon data-slot="accordion-trigger-icon" className="pointer-events-none hidden shrink-0 group-aria-expanded/accordion-trigger:inline" />
//       </AccordionPrimitive.Trigger>
//     </AccordionPrimitive.Header>
//   )
// }

// function AccordionContent({
//   className,
//   children,
//   ...props
// }: AccordionPrimitive.Panel.Props) {
//   return (
//     <AccordionPrimitive.Panel
//       data-slot="accordion-content"
//       className="overflow-hidden text-sm data-open:animate-accordion-down data-closed:animate-accordion-up"
//       {...props}
//     >
//       <div
//         className={cn(
//           "h-(--accordion-panel-height) pt-0 pb-2.5 data-ending-style:h-0 data-starting-style:h-0 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
//           className
//         )}
//       >
//         {children}
//       </div>
//     </AccordionPrimitive.Panel>
//   )
// }

// export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
