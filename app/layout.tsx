import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Inter, Sora, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ variable: "--font-geist-sans", subsets: ["latin"] });
const sora = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://syfadigital.com"),
  title: {
    default: "SYFA Digital — Transforming Ideas into Digital Success",
    template: "%s | SYFA Digital",
  },
  // icons: {
  //   icon: "/syfalogo.png ",
  // },
icons: {
  icon: [
    { url: "/syfalogo.png", sizes: "32x32", type: "image/png" },
    { url: "/syfalogo.png", sizes: "192x192", type: "image/png" },
  ],
},
  description:
    "SYFA Digital is a modern software and IT company delivering AI solutions, full-stack development, SaaS products, enterprise software, mobile apps, and digital growth services that help businesses scale faster.",
  keywords: [
    "SYFA Digital",
    "software company",
    "AI solutions",
    "SaaS development",
    "web development",
    "mobile app development",
    "SEO services",
    "Next.js development",
    "Web development in Islamabad",
    "App development in Islamabad",
    "Web development in Pakistan",
    "App development in Pakistan",
  ],
  authors: [{ name: "SYFA Digital" }],
  openGraph: {
    title: "SYFA Digital — Transforming Ideas into Digital Success",
    description:
      "AI automation, SaaS platforms, enterprise software, web & mobile apps, and digital marketing for ambitious businesses.",
    type: "website",
    siteName: "SYFA Digital",
  },
  twitter: {
    card: "summary_large_image",
    title: "SYFA Digital — Transforming Ideas into Digital Success",
    description:
      "AI, SaaS, web, mobile, and digital growth services for modern businesses.",
  },
  generator: "v0.app",
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#020817" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${sora.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <Providers>
          <Navbar />
          <div className="flex min-h-screen flex-col">
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <WhatsAppButton />
          <Toaster position="top-center" richColors />
        </Providers>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
