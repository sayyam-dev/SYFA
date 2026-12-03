
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export function Logo({
  className,
  showText = true,
}: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="SYFA Digital - Home"
      className={cn(
        "inline-flex w-fit items-center gap-2.5 rounded-md transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2",
        className
      )}
    >
      <Image
        src="/syfalogo.png"
        alt="SYFA Digital"
        width={60}
        height={60}
        priority
        sizes="48px"
        className="h-11 w-11 shrink-0 object-contain sm:h-12 sm:w-12"
      />

      {showText && (
        <span className="flex flex-col leading-tight">
          <span className="font-heading text-base font-bold tracking-tight text-[#081B33] sm:text-lg">
            SYFA
            <span className="brand-gradient-text"> Digital</span>
          </span>

          {/* <span className="mt-0.5 text-[10px] font-medium tracking-wide text-slate-500 sm:text-xs">
            Transforming Ideas into Digital Success
          </span> */}
        </span>
      )}
    </Link>
  );
}


// "use client";

// import Image from "next/image";
// import { cn } from "@/lib/utils";

// export function Logo({
//   className,
//   showText = true,
// }: {
//   className?: string;
//   showText?: boolean;
// }) {
//   return (
//     <span className={cn("flex items-center", className)}>
//       <Image
//         src="/syfalogo.png"
//         alt="SYFA Digital Logo"
//         width={60}
//         height={60}
//         priority
//         className="h-12 w-auto object-contain"
//       />

//       {showText && (
//         <span className="flex flex-col leading-none">
//           <span className="font-heading text-base font-bold tracking-tight text-foreground">
//             SYFA<span className="brand-gradient-text"> Digital</span>
//           </span>
//         </span>
//       )}
//     </span>
//   );
// }
