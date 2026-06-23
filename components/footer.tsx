"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail, Phone, Send } from "lucide-react";
import { Logo } from "@/components/logo";
import {
  LinkedInIcon,
  XIcon,
  GitHubIcon,
  FacebookIcon,
} from "@/components/social-icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { NAV_LINKS, SERVICES, SITE } from "@/lib/site-data";

export function Footer() {
  const [email, setEmail] = useState("");

  const onSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success(
      "Subscribed! Thanks for joining the SYFA Digital newsletter.",
    );
    setEmail("");
  };

  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {SITE.description}
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[
              {
                Icon: LinkedInIcon,
                href: "https://www.linkedin.com/in/sayyam-shahid-939bb135a",
              },
              {
                Icon: XIcon,
                href: "#",
              },
              {
                Icon: GitHubIcon,
                href: "#",
              },
              {
                Icon: FacebookIcon,
                href: "https://www.facebook.com/profile.php?id=61579662401125",
              },
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                aria-label="Social link"
                target={href !== "#" ? "_blank" : undefined}
                rel={href !== "#" ? "noopener noreferrer" : undefined}
                className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
          {/* <div className="mt-6 flex items-center gap-3">
              {[LinkedInIcon, XIcon, GitHubIcon, FacebookIcon].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div> */}
        </div>

        <div className="lg:col-span-2">
          <h3 className="font-heading text-sm font-semibold">Quick Links</h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-heading text-sm font-semibold">Services</h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            {SERVICES.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link
                  href="/services"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-heading text-sm font-semibold">
            Stay in the loop
          </h3>
          <p className="mt-4 text-sm text-muted-foreground">
            Subscribe for insights on AI, SaaS, and digital growth.
          </p>
          <form onSubmit={onSubscribe} className="mt-4 flex gap-2">
            <Input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              aria-label="Email address"
            />
            <Button
              type="submit"
              size="lg"
              className="brand-gradient text-white"
              aria-label="Subscribe"
            >
              <Send />
            </Button>
          </form>
          <div className="mt-6 flex flex-col gap-2.5 text-sm text-muted-foreground">
            <a
              href={`tel:${SITE.phoneRaw}`}
              className="flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <Phone className="size-4 text-primary" /> {SITE.phone}
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <Mail className="size-4 text-primary" /> {SITE.email}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 {SITE.name}. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-foreground"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-foreground"
            >
              Terms & Conditions
            </Link>
            <Link
              href="/careers"
              className="transition-colors hover:text-foreground"
            >
              Careers
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
