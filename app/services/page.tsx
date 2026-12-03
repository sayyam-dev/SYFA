
import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/sections/service-detail";
import { SERVICE_DETAILS } from "@/lib/service-details";

const slug = "web-development";
const service = SERVICE_DETAILS[slug];

export const metadata: Metadata = {
  title: "Full Stack Web Development | SYFA Digital",
  description:
    "Professional full-stack web development using Next.js, React, Node.js and modern technologies.",
};

export default function WebDevelopmentPage() {
  return <ServiceDetailPage slug={slug} service={service} />;
}



// import type { Metadata } from "next";

// import { PageHero } from "@/components/page-hero";
// import { ServicesGrid } from "@/components/sections/services-grid";
// import { TechStack } from "@/components/sections/tech-stack";
// import { WhyUs } from "@/components/sections/why-us";
// import { CtaSection } from "@/components/sections/cta-section";

// export const metadata: Metadata = {
//   title: "Our Services | SYFA Digital",
//   description:
//     "Explore SYFA Digital services, including AI solutions, full-stack web development, mobile applications, SaaS development, backend systems, SEO, and cybersecurity.",
//   openGraph: {
//     title: "Our Services | SYFA Digital",
//     description:
//       "Discover web development, AI, SaaS, SEO, and digital solutions offered by SYFA Digital.",
//     type: "website",
//   },
// };

// export default function ServicesPage() {
//   return (
//     <main>
//       <PageHero
//         eyebrow="What We Do"
//         title="Digital solutions for modern businesses"
//         description="From web development and AI automation to business software and SEO, explore digital services designed around your business requirements."
//       />

//       <ServicesGrid showHeader={false} />
//       <TechStack />
//       <WhyUs />
//       <CtaSection />
//     </main>
//   );
// }


// import type { Metadata } from "next"
// import { PageHero } from "@/components/page-hero"
// import { ServicesGrid } from "@/components/sections/services-grid"
// import { TechStack } from "@/components/sections/tech-stack"
// import { WhyUs } from "@/components/sections/why-us"
// import { CtaSection } from "@/components/sections/cta-section"

// export const metadata: Metadata = {
//   title: "Services",
//   description:
//     "Explore SYFA Digital's services: AI solutions, full-stack web development, mobile apps, SaaS, backend, SEO, and cyber security.",
// }

// export default function ServicesPage() {
//   return (
//     <>
//       <PageHero
//         eyebrow="What We Do"
//         title="Digital solutions for modern businesses"
//         description="From AI automation to enterprise software, we deliver end-to-end services that help you build, launch, and scale with confidence."
//       />
//       <ServicesGrid showHeader={false} />
//       <TechStack />
//       <WhyUs />
//       <CtaSection />
//     </>
//   )
// }
