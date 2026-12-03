
import type { Metadata } from "next";

import { Team } from "@/components/sections/team";

export const metadata: Metadata = {
  title: "Our Team | SYFA Digital",
  description:
    "Meet the people behind SYFA Digital and learn about the team working on web development, AI solutions, and digital services.",
  openGraph: {
    title: "Our Team | SYFA Digital",
    description:
      "Get to know the people behind SYFA Digital and the work we do.",
    type: "website",
  },
};

export default function TeamPage() {
  return (
    <main>
      <Team />
    </main>
  );
}


// import { Team } from "@/components/sections/team"

// export const metadata = {
//   title: "Our Team",
//   description: "Meet the talented professionals behind SYFA Digital",
// }

// export default function TeamPage() {
//   return (
//     <main>
//       <Team />
//     </main>
//   )
// }