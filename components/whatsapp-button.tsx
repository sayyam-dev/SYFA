
"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/site-data";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.82 9.82 0 001.519 5.26l-.999 3.648 3.969-1.027zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}

export function WhatsAppButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
  }, []);

  const message =
    "Hi SYFA Digital, I'd like to discuss a project.";

  const whatsappUrl = `${SITE.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SYFA Digital on WhatsApp"
      className={`group fixed bottom-5 right-5 z-50 flex items-center gap-3 transition-all duration-300 motion-reduce:transition-none ${
        show
          ? "translate-y-0 opacity-100"
          : "translate-y-3 opacity-0"
      }`}
    >
      <span className="hidden rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#081B33] shadow-lg transition-colors group-hover:border-[#25D366] sm:block">
        Chat with us
      </span>

      <span className="relative flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/25 transition-transform duration-200 group-hover:scale-105 group-focus-visible:outline-none group-focus-visible:ring-4 group-focus-visible:ring-[#25D366]/30">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] opacity-20 motion-safe:animate-ping"
        />

        <span className="absolute -right-0.5 -top-0.5 flex size-3.5 items-center justify-center">
          <span className="absolute size-3.5 rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
          <span className="relative size-3 rounded-full border-2 border-white bg-emerald-500" />
        </span>

        <WhatsAppIcon className="relative size-7" />
      </span>
    </a>
  );
}



// "use client"

// import { useEffect, useState } from "react"
// import { SITE } from "@/lib/site-data"

// function WhatsAppIcon({ className }: { className?: string }) {
//   return (
//     <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
//       <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.82 9.82 0 001.519 5.26l-.999 3.648 3.969-1.027zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
//     </svg>
//   )
// }

// export function WhatsAppButton() {
//   const [show, setShow] = useState(false)
//   useEffect(() => {
//     const t = setTimeout(() => setShow(true), 600)
//     return () => clearTimeout(t)
//   }, [])

//   return (
//     <a
//       href={`${SITE.whatsapp}?text=${encodeURIComponent("Hi SYFA Digital, I'd like to discuss a project.")}`}
//       target="_blank"
//       rel="noreferrer"
//       aria-label="Chat with us on WhatsApp"
//       className={`group fixed bottom-5 right-5 z-50 flex items-center gap-3 transition-all duration-500 ${
//         show ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
//       }`}
//     >
//       <span className="hidden rounded-full border border-border bg-card px-3 py-2 text-sm font-medium shadow-lg sm:block">
//         Chat with us
//       </span>
//       <span className="relative flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/30 transition-transform group-hover:scale-105">
//         <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]" />
//         <span className="absolute -right-0.5 -top-0.5 flex size-3.5 items-center justify-center">
//           <span className="absolute size-3.5 animate-ping rounded-full bg-[#10B981] opacity-75" />
//           <span className="size-3 rounded-full border-2 border-white bg-[#10B981]" />
//         </span>
//         <WhatsAppIcon className="relative size-7" />
//       </span>
//     </a>
//   )
// }
