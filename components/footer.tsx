
"use client";

import Link from "next/link";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/logo";
import { LinkedInIcon, FacebookIcon } from "@/components/social-icons";
import { NAV_LINKS, SERVICES, SITE } from "@/lib/site-data";

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sayyam-shahid-939bb135a",
    Icon: LinkedInIcon,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61579662401125",
    Icon: FacebookIcon,
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white text-[#081B33]">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Company information */}
        <div className="lg:col-span-4">
          <Logo />

          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-600">
            {SITE.description}
          </p>

          <p className="mt-3 text-sm font-semibold text-[#2563EB]">
            Transforming Ideas into Digital Success.
          </p>

          {/* Social links */}
          <div className="mt-7 flex items-center gap-3">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit SYFA Digital on ${label}`}
                className="flex size-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-all duration-200 hover:border-[#2563EB] hover:bg-blue-50 hover:text-[#2563EB]"
              >
                <Icon className="size-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick navigation */}
        <div className="lg:col-span-2">
          <h3 className="text-sm font-bold text-[#081B33]">
            Quick Links
          </h3>

          <ul className="mt-5 flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex items-center text-sm text-slate-600 transition-colors hover:text-[#2563EB]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="lg:col-span-3">
          <h3 className="text-sm font-bold text-[#081B33]">
            Our Services
          </h3>

          <ul className="mt-5 flex flex-col gap-3">
            {SERVICES.slice(0, 8).map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group inline-flex items-center gap-1 text-sm text-slate-600 transition-colors hover:text-[#2563EB]"
                >
                  {service.title}
                  <ArrowUpRight
                    className="size-3 opacity-0 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/services"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
          >
            Explore All Services
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Contact information */}
        <div className="lg:col-span-3">
          <h3 className="text-sm font-bold text-[#081B33]">
            Let's Work Together
          </h3>

          <p className="mt-5 text-sm leading-7 text-slate-600">
            Have a project or business idea? Get in touch with our team
            and let's discuss how we can help.
          </p>

          <Link
            href="/contact"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1D4ED8] hover:shadow-md"
          >
            Contact Our Team
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>

          <div className="mt-7 flex flex-col gap-4">
            <a
              href={`tel:${SITE.phoneRaw}`}
              className="flex items-start gap-3 text-sm text-slate-600 transition-colors hover:text-[#2563EB]"
            >
              <Phone
                className="mt-0.5 size-4 shrink-0 text-[#2563EB]"
                aria-hidden="true"
              />
              <span>{SITE.phone}</span>
            </a>

            <a
              href={`mailto:${SITE.email}`}
              className="flex items-start gap-3 text-sm text-slate-600 transition-colors hover:text-[#2563EB]"
            >
              <Mail
                className="mt-0.5 size-4 shrink-0 text-[#2563EB]"
                aria-hidden="true"
              />
              <span className="break-all">{SITE.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom footer */}
      <div className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 py-6 sm:px-6 md:flex-row lg:px-8">
          <p className="text-center text-xs leading-6 text-slate-500 sm:text-sm">
            © {currentYear} {SITE.name}. All Rights Reserved.
          </p>

          <nav
            aria-label="Legal navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
          >
            <Link
              href="/privacy-policy"
              className="text-xs text-slate-500 transition-colors hover:text-[#2563EB] sm:text-sm"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="text-xs text-slate-500 transition-colors hover:text-[#2563EB] sm:text-sm"
            >
              Terms & Conditions
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}



// "use client";

// import Link from "next/link";
// import { useState } from "react";
// import { Mail, Phone, Send } from "lucide-react";
// import { Logo } from "@/components/logo";
// import {
//   LinkedInIcon,
//   XIcon,
//   GitHubIcon,
//   FacebookIcon,
// } from "@/components/social-icons";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { toast } from "sonner";
// import { NAV_LINKS, SERVICES, SITE } from "@/lib/site-data";

// export function Footer() {
//   const [email, setEmail] = useState("");

//   const onSubscribe = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!email) return;
//     toast.success(
//       "Subscribed! Thanks for joining the SYFA Digital newsletter.",
//     );
//     setEmail("");
//   };

//   return (
//     <footer className="border-t border-border bg-card/40">
//       <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
//         <div className="lg:col-span-4">
//           <Logo />
//           <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
//             {SITE.description}
//           </p>
//           <div className="mt-6 flex items-center gap-3">
//             {[
//               {
//                 Icon: LinkedInIcon,
//                 href: "https://www.linkedin.com/in/sayyam-shahid-939bb135a",
//               },
//               {
//                 Icon: XIcon,
//                 href: "#",
//               },
//               {
//                 Icon: GitHubIcon,
//                 href: "#",
//               },
//               {
//                 Icon: FacebookIcon,
//                 href: "https://www.facebook.com/profile.php?id=61579662401125",
//               },
//             ].map(({ Icon, href }, i) => (
//               <a
//                 key={i}
//                 href={href}
//                 aria-label="Social link"
//                 target={href !== "#" ? "_blank" : undefined}
//                 rel={href !== "#" ? "noopener noreferrer" : undefined}
//                 className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
//               >
//                 <Icon className="size-4" />
//               </a>
//             ))}
//           </div>
//           {/* <div className="mt-6 flex items-center gap-3">
//               {[LinkedInIcon, XIcon, GitHubIcon, FacebookIcon].map((Icon, i) => (
//               <a
//                 key={i}
//                 href="#"
//                 aria-label="Social link"
//                 className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
//               >
//                 <Icon className="size-4" />
//               </a>
//             ))}
//           </div> */}
//         </div>

//         <div className="lg:col-span-2">
//           <h3 className="font-heading text-sm font-semibold">Quick Links</h3>
//           <ul className="mt-4 flex flex-col gap-2.5">
//             {NAV_LINKS.map((l) => (
//               <li key={l.href}>
//                 <Link
//                   href={l.href}
//                   className="text-sm text-muted-foreground transition-colors hover:text-foreground"
//                 >
//                   {l.label}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </div>

//         <div className="lg:col-span-3">
//           <h3 className="font-heading text-sm font-semibold">Services</h3>
//           <ul className="mt-4 flex flex-col gap-2.5">
//             {SERVICES.slice(0, 6).map((s) => (
//               <li key={s.slug}>
//                 <Link
//                   href="/services"
//                   className="text-sm text-muted-foreground transition-colors hover:text-foreground"
//                 >
//                   {s.title}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </div>

//         <div className="lg:col-span-3">
//           <h3 className="font-heading text-sm font-semibold">
//             Stay in the loop
//           </h3>
//           <p className="mt-4 text-sm text-muted-foreground">
//             Subscribe for insights on AI, SaaS, and digital growth.
//           </p>
//           <form onSubmit={onSubscribe} className="mt-4 flex gap-2">
//             <Input
//               type="email"
//               required
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="you@company.com"
//               aria-label="Email address"
//             />
//             <Button
//               type="submit"
//               size="lg"
//               className="brand-gradient text-white"
//               aria-label="Subscribe"
//             >
//               <Send />
//             </Button>
//           </form>
//           <div className="mt-6 flex flex-col gap-2.5 text-sm text-muted-foreground">
//             <a
//               href={`tel:${SITE.phoneRaw}`}
//               className="flex items-center gap-2 transition-colors hover:text-foreground"
//             >
//               <Phone className="size-4 text-primary" /> {SITE.phone}
//             </a>
//             <a
//               href={`mailto:${SITE.email}`}
//               className="flex items-center gap-2 transition-colors hover:text-foreground"
//             >
//               <Mail className="size-4 text-primary" /> {SITE.email}
//             </a>
//           </div>
//         </div>
//       </div>

//       <div className="border-t border-border">
//         <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
//           <p>© 2026 {SITE.name}. All Rights Reserved.</p>
//           <div className="flex items-center gap-6">
//             <Link
//               href="/privacy-policy"
//               className="transition-colors hover:text-foreground"
//             >
//               Privacy Policy
//             </Link>
//             <Link
//               href="/terms"
//               className="transition-colors hover:text-foreground"
//             >
//               Terms & Conditions
//             </Link>
//             <Link
//               href="/careers"
//               className="transition-colors hover:text-foreground"
//             >
//               Careers
//             </Link>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }
