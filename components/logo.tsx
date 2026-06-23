"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  showText = true,
}: {
  className?: string;
  showText?: boolean;
}) {
  return (
    <span className={cn("flex items-center", className)}>
      <Image
        src="/syfalogo.png"
        alt="SYFA Digital Logo"
        width={60}
        height={60}
        priority
        className="h-12 w-auto object-contain"
      />

      {showText && (
        <span className="flex flex-col leading-none">
          <span className="font-heading text-base font-bold tracking-tight text-foreground">
            SYFA<span className="brand-gradient-text"> Digital</span>
          </span>
        </span>
      )}
    </span>
  );
}
