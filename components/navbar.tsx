
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  MessageCircle,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { NAV_LINKS, SERVICES, SITE } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const servicesActive = isActive("/services");

  const navLinkClass = (active: boolean) =>
    cn(
      "rounded-full px-3 py-2 text-sm font-semibold transition-all duration-200",
      active
        ? "bg-blue-50 text-[#2563EB]"
        : "text-slate-600 hover:bg-slate-100 hover:text-[#081B33]"
    );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "border-slate-200 bg-white/95 shadow-sm backdrop-blur-xl"
          : "border-transparent bg-white/90 backdrop-blur-md"
      )}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        {/* Brand */}
        <div className="shrink-0">
          <Logo />
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const label = link.label.toLowerCase();

            if (label === "services") {
              return (
                <li key={link.href} className="group relative">
                  <Link
                    href="/services"
                    className={cn(
                      navLinkClass(servicesActive),
                      "inline-flex items-center gap-1"
                    )}
                    aria-haspopup="true"
                  >
                    Services
                    <ChevronDown
                      className="size-4 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                      aria-hidden="true"
                    />
                  </Link>

                  {/* Services dropdown */}
                  <div className="invisible absolute left-0 top-full z-50 w-72 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                      <Link
                        href="/services"
                        className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-bold text-[#081B33] transition-colors hover:bg-blue-50 hover:text-[#2563EB]"
                      >
                        All Services
                        <ArrowUpRight className="size-4" />
                      </Link>

                      <div className="my-1 border-t border-slate-100" />

                      {SERVICES.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          className={cn(
                            "flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors",
                            pathname === `/services/${service.slug}`
                              ? "bg-blue-50 font-semibold text-[#2563EB]"
                              : "text-slate-600 hover:bg-slate-50 hover:text-[#081B33]"
                          )}
                        >
                          <span>{service.title}</span>
                          <ArrowUpRight
                            className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                            aria-hidden="true"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                </li>
              );
            }

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={navLinkClass(isActive(link.href))}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden shrink-0 lg:flex">
          <Button
            size="lg"
            className="bg-[#2563EB] font-semibold text-white shadow-sm transition-all hover:bg-[#1D4ED8] hover:shadow-md"
            render={
              <Link href="/contact">
                <MessageCircle className="mr-2 size-4" />
                Book Free Consultation
              </Link>
            }
          />
        </div>

        {/* Mobile Menu Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <Button
            variant="ghost"
            size="icon"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((previous) => !previous)}
            className="text-[#081B33] hover:bg-blue-50"
          >
            {open ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </Button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {open && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-200 bg-white shadow-lg lg:hidden"
        >
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const label = link.label.toLowerCase();

                if (label === "services") {
                  return (
                    <li key={link.href}>
                      <div className="flex items-center gap-2">
                        <Link
                          href="/services"
                          onClick={() => setOpen(false)}
                          className={cn(
                            "flex-1 rounded-lg px-3 py-3 text-sm font-semibold transition-colors",
                            servicesActive
                              ? "bg-blue-50 text-[#2563EB]"
                              : "text-slate-600 hover:bg-slate-50 hover:text-[#081B33]"
                          )}
                        >
                          Services
                        </Link>

                        <button
                          type="button"
                          onClick={() =>
                            setServicesOpen((previous) => !previous)
                          }
                          aria-label={
                            servicesOpen
                              ? "Collapse services"
                              : "Expand services"
                          }
                          aria-expanded={servicesOpen}
                          className="flex size-10 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-blue-50 hover:text-[#2563EB]"
                        >
                          <ChevronDown
                            className={cn(
                              "size-4 transition-transform duration-200",
                              servicesOpen && "rotate-180"
                            )}
                          />
                        </button>
                      </div>

                      {servicesOpen && (
                        <ul className="ml-4 mt-1 flex flex-col gap-1 border-l-2 border-blue-100 pl-3">
                          {SERVICES.map((service) => (
                            <li key={service.slug}>
                              <Link
                                href={`/services/${service.slug}`}
                                onClick={() => setOpen(false)}
                                className={cn(
                                  "block rounded-lg px-3 py-2.5 text-sm transition-colors",
                                  pathname === `/services/${service.slug}`
                                    ? "bg-blue-50 font-semibold text-[#2563EB]"
                                    : "text-slate-500 hover:bg-slate-50 hover:text-[#081B33]"
                                )}
                              >
                                {service.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                }

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={cn(
                        "block rounded-lg px-3 py-3 text-sm font-semibold transition-colors",
                        isActive(link.href)
                          ? "bg-blue-50 text-[#2563EB]"
                          : "text-slate-600 hover:bg-slate-50 hover:text-[#081B33]"
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Mobile CTA */}
            <div className="mt-4 border-t border-slate-100 pt-4">
              <Button
                className="w-full bg-[#2563EB] font-semibold text-white hover:bg-[#1D4ED8]"
                size="lg"
                render={
                  <Link href="/contact">
                    <MessageCircle className="mr-2 size-4" />
                    Book Free Consultation
                  </Link>
                }
              />
              <p className="mt-3 text-center text-xs text-slate-500">
                Let's discuss your next digital project.
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}



// "use client"

// import { useEffect, useState } from "react"
// import Link from "next/link"
// import { usePathname } from "next/navigation"
// import { Menu, X, MessageCircle } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Logo } from "@/components/logo"
// import { ThemeToggle } from "@/components/theme-toggle"
// import { NAV_LINKS, SITE } from "@/lib/site-data"
// import { cn } from "@/lib/utils"

// export function Navbar() {
//   const pathname = usePathname()
//   const [scrolled, setScrolled] = useState(false)
//   const [open, setOpen] = useState(false)

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 8)
//     onScroll()
//     window.addEventListener("scroll", onScroll, { passive: true })
//     return () => window.removeEventListener("scroll", onScroll)
//   }, [])

//   useEffect(() => {
//     setOpen(false)
//   }, [pathname])

//   return (
//     <header
//       className={cn(
//         "fixed inset-x-0 top-0 z-50 transition-all duration-300",
//         scrolled ? "glass border-b border-border" : "border-b border-transparent",
//       )}
//     >
//       <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
//         <Link href="/" aria-label={`${SITE.name} home`} className="shrink-0">
//           <Logo />
//         </Link>

//         <ul className="hidden items-center gap-1 lg:flex">
//           {NAV_LINKS.map((link) => {
//             const active = pathname === link.href
//             return (
//               <li key={link.href}>
//                 <Link
//                   href={link.href}
//                   className={cn(
//                     "rounded-full px-3 py-2 text-sm font-medium transition-colors",
//                     active
//                       ? "bg-secondary text-foreground"
//                       : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
//                   )}
//                 >
//                   {link.label}
//                 </Link>
//               </li>
//             )
//           })}
//         </ul>

//         <div className="hidden items-center gap-2 lg:flex">
//           <ThemeToggle />
//           {/* <Button
//             variant="outline"
//             size="lg"
//             render={<Link href="/contact">Get Quote</Link>}
//           /> */}
//           <Button
//             size="lg"
//             className="brand-gradient text-white"
//             render={<Link href="/contact">Book Free Consultation</Link>}
//           />
//         </div>

//         <div className="flex items-center gap-1 lg:hidden">
//           <ThemeToggle />
//           <Button
//             variant="ghost"
//             size="icon"
//             aria-label={open ? "Close menu" : "Open menu"}
//             aria-expanded={open}
//             onClick={() => setOpen((v) => !v)}
//           >
//             {open ? <X /> : <Menu />}
//           </Button>
//         </div>
//       </nav>

//       {open && (
//         <div className="glass border-t border-border lg:hidden">
//           <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
//             {NAV_LINKS.map((link) => {
//               const active = pathname === link.href
//               return (
//                 <li key={link.href}>
//                   <Link
//                     href={link.href}
//                     className={cn(
//                       "block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
//                       active
//                         ? "bg-secondary text-foreground"
//                         : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
//                     )}
//                   >
//                     {link.label}
//                   </Link>
//                 </li>
//               )
//             })}
//             <li className="mt-2 flex flex-col gap-2">
//               <Button variant="outline" render={<Link href="/contact">Get Quote</Link>} />
//               <Button
//                 className="brand-gradient text-white"
//                 render={
//                   <Link href="/contact">
//                     <MessageCircle /> Book Free Consultation
//                   </Link>
//                 }
//               />
//             </li>
//           </ul>
//         </div>
//       )}
//     </header>
//   )
// }
