
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { Analytics } from "@vercel/analytics/next";
import { Inter, Sora, Geist_Mono } from "next/font/google";

import "./globals.css";

import { Providers } from "@/components/providers";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Toaster } from "@/components/ui/sonner";
import { N8nChat } from "@/components/n8n-chat";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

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

  description:
    "SYFA Digital provides web development, AI solutions, SaaS development, business software, and digital growth services for businesses.",

  keywords: [
    "SYFA Digital",
    "software development company",
    "AI solutions",
    "AI automation",
    "SaaS development",
    "web development",
    "Next.js development",
    "mobile app development",
    "SEO services",
    "web development in Islamabad",
    "web development in Pakistan",
  ],

  authors: [{ name: "SYFA Digital" }],

  openGraph: {
    title: "SYFA Digital — Transforming Ideas into Digital Success",
    description:
      "Explore web development, AI solutions, SaaS platforms, and digital services from SYFA Digital.",
    type: "website",
    siteName: "SYFA Digital",
    url: "https://syfadigital.com",
    images: [
      {
        url: "/syfalogo.png",
        width: 192,
        height: 192,
        alt: "SYFA Digital Logo",
      },
    ],
  },

  twitter: {
    card: "summary",
    title: "SYFA Digital — Transforming Ideas into Digital Success",
    description:
      "Web development, AI solutions, SaaS, and digital services for modern businesses.",
    images: ["/syfalogo.png"],
  },

  icons: {
    icon: [
      { url: "/syfalogo.png", sizes: "32x32", type: "image/png" },
      { url: "/syfalogo.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/syfalogo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} ${geistMono.variable} bg-background`}
    >
      <body className="min-h-screen font-sans antialiased">
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Navbar />

            <main className="flex-1">{children}</main>

            <Footer />
          </div>

          <N8nChat />
          <WhatsAppButton />
          <Toaster position="top-center" richColors />

          {process.env.NODE_ENV === "production" && <Analytics />}
        </Providers>
      </body>
    </html>
  );
}




// import { Analytics } from "@vercel/analytics/next";
// import type { Metadata } from "next";
// import { Inter, Sora, Geist_Mono } from "next/font/google";
// import "./globals.css";
// import { Providers } from "@/components/providers";
// import { Navbar } from "@/components/navbar";
// import { Footer } from "@/components/footer";
// import { WhatsAppButton } from "@/components/whatsapp-button";
// import { Toaster } from "@/components/ui/sonner";
// import N8NChat from "@/components/N8NChat";

// const inter = Inter({ variable: "--font-geist-sans", subsets: ["latin"] });
// const sora = Sora({
//   variable: "--font-heading",
//   subsets: ["latin"],
//   weight: ["500", "600", "700", "800"],
// });
// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata: Metadata = {
//   metadataBase: new URL("https://syfadigital.com"),
//   title: {
//     default: "SYFA Digital — Transforming Ideas into Digital Success",
//     template: "%s | SYFA Digital",
//   },
//   // icons: {
//   //   icon: "/syfalogo.png ",
//   // },
//   icons: {
//     icon: [
//       { url: "/syfalogo.png", sizes: "32x32", type: "image/png" },
//       { url: "/syfalogo.png", sizes: "192x192", type: "image/png" },
//     ],
//   },
//   description:
//     "SYFA Digital is a modern software and IT company delivering AI solutions, full-stack development, SaaS products, enterprise software, mobile apps, and digital growth services that help businesses scale faster.",
//   keywords: [
//     "SYFA Digital",
//     "software company",
//     "AI solutions",
//     "SaaS development",
//     "web development",
//     "mobile app development",
//     "SEO services",
//     "Next.js development",
//     "Web development in Islamabad",
//     "App development in Islamabad",
//     "Web development in Pakistan",
//     "App development in Pakistan",
//   ],
//   authors: [{ name: "SYFA Digital" }],
//   openGraph: {
//     title: "SYFA Digital — Transforming Ideas into Digital Success",
//     description:
//       "AI automation, SaaS platforms, enterprise software, web & mobile apps, and digital marketing for ambitious businesses.",
//     type: "website",
//     siteName: "SYFA Digital",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "SYFA Digital — Transforming Ideas into Digital Success",
//     description:
//       "AI, SaaS, web, mobile, and digital growth services for modern businesses.",
//   },
//   generator: "v0.app",
// };

// export const viewport = {
//   themeColor: [
//     { media: "(prefers-color-scheme: light)", color: "#ffffff" },
//     { media: "(prefers-color-scheme: dark)", color: "#020817" },
//   ],
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html
//       lang="en"
//       suppressHydrationWarning
//       className={`${inter.variable} ${sora.variable} ${geistMono.variable} bg-background`}
//     >
//       <body className="font-sans antialiased">
//         <Providers>
//           <Navbar />
//           <div className="flex min-h-screen flex-col">
//             <main className="flex-1">{children}</main>
//             <Footer />
//           </div>
//           <N8NChat />
//           {process.env.NODE_ENV === "production" && <Analytics />}
//           <WhatsAppButton />
//           <Toaster position="top-center" richColors />
//         </Providers>
//         {process.env.NODE_ENV === "production" && <Analytics />}
//       </body>
//     </html>
//   );
// }
