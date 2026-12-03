
"use client";

import Image from "next/image";
import { Globe } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import {
  LinkedInIcon,
  FacebookIcon,
  XIcon,
} from "@/components/social-icons";

type TeamMember = {
  name: string;
  role: string;
  image: string;
  desc: string;
  links: {
    twitter?: string;
    linkedin?: string;
    facebook?: string;
    website?: string;
  };
};

const team: TeamMember[] = [
  {
    name: "Sayyam Shahid",
    role: "Founder & CEO",
    image: "/team/ceo.png",
    desc: "Leads company strategy, client acquisition, business growth, and overall operations.",
    links: {
      twitter: "https://www.twitter.com/sayyam-shahid",
      linkedin: "https://www.linkedin.com/in/sayyam-shahid-939bb135a",
      facebook: "https://www.facebook.com/profile.php?id=61579662401125",
      website: "https://syfadigital.com/",
    },
  },
  {
    name: "Muhammad Haseeb",
    role: "Full Stack Developer & AI Expert",
    image: "/team/hasseb.png",
    desc: "Builds scalable web and AI-based applications, APIs, and complete end-to-end digital solutions.",
    links: {},
  },
  {
    name: "Muhammad Ubaid",
    role: "Project Manager",
    image: "/team/ubaid.png",
    desc: "Coordinates projects, manages timelines, communicates with clients, and ensures successful project delivery.",
    links: {},
  },
  {
    name: "Aliyan Shahid",
    role: "AI Engineer",
    image: "/team/aliyan.png",
    desc: "Builds AI-powered applications, chatbots, automation systems, and intelligent solutions.",
    links: {},
  },
  {
    name: "Zainab Zaheen",
    role: "Sales & Client Relationship Manager",
    image: "/team/Zainab.png",
    desc: "Manages client relationships, business development, and customer satisfaction.",
    links: {
      linkedin: "https://www.linkedin.com/in/zainab-zaheen-464486388",
    },
  },
  {
    name: "Taj ul Din",
    role: "SEO Expert",
    image: "/team/Taj.png",
    desc: "Improves website rankings, increases organic traffic, and helps businesses grow through effective search engine optimization strategies.",
    links: {},
  },
  {
    name: "Mahnoor Khan",
    role: "DevOps Engineer",
    image: "/team/mahnoor.png",
    desc: "Manages cloud infrastructure, deployment pipelines, server environments, and reliable application delivery.",
    links: {},
  },
  {
    name: "Muhammad Amman",
    role: "Mobile App Developer",
    image: "/team/amman.png",
    desc: "Develops Android and iOS applications using Flutter and modern mobile technologies.",
    links: {},
  },
  {
    name: "Faryal Ali",
    role: "Creative Director",
    image: "/team/faryal.png",
    desc: "Leads design and branding direction for SYFA Digital.",
    links: {
      linkedin:
        "https://www.linkedin.com/in/faryal-ali-b181b83b8?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    },
  },
  {
    name: "Shahbaz Iftikhar",
    role: "Cyber Security Expert",
    image: "/team/shabaz.png",
    desc: "Helps protect digital systems and applications through cybersecurity expertise.",
    links: {},
  },
  {
    name: "Talha Ali",
    role: "Graphic Designer",
    image: "/team/talha.png",
    desc: "Creates branding materials, social media creatives, marketing assets, and visually engaging designs.",
    links: {},
  },
  {
    name: "Ayesha Noor",
    role: "QA / Software Tester",
    image: "/team/ayesha.png",
    desc: "Ensures software quality by testing applications, identifying bugs, and verifying that features work smoothly before deployment.",
    links: {},
  },
];

export function Team() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      {/* Background decoration */}
      <div
        className="pointer-events-none absolute -right-40 top-0 size-96 rounded-full bg-[#06B6D4]/5 blur-3xl"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -bottom-40 -left-40 size-96 rounded-full bg-[#2563EB]/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#2563EB]/15 bg-[#EAF1FF] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
            The People Behind SYFA
          </span>

          <h2 className="mt-5 font-heading text-3xl font-bold tracking-tight text-[#081B33] sm:text-4xl lg:text-5xl">
            Meet Our Team
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600">
            Skilled professionals bringing together technology, creativity,
            and expertise to deliver digital solutions.
          </p>
        </div>

        {/* Team grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {team.map((member) => {
            const socialLinks = [
              {
                label: "LinkedIn",
                href: member.links.linkedin,
                icon: LinkedInIcon,
              },
              {
                label: "Facebook",
                href: member.links.facebook,
                icon: FacebookIcon,
              },
              {
                label: "Twitter",
                href: member.links.twitter,
                icon: XIcon,
              },
              {
                label: "Website",
                href: member.links.website,
                icon: Globe,
              },
            ].filter(
              (link) => link.href && link.href !== "#"
            );

            return (
              <Card
                key={member.name}
                className="group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#2563EB]/30 hover:shadow-xl hover:shadow-[#081B33]/10"
              >
                <CardContent className="relative flex h-full flex-col items-center p-6 text-center">
                  {/* Profile image */}
                  <div className="relative mb-5 size-28 shrink-0 overflow-hidden rounded-full border-4 border-[#EAF1FF] bg-slate-100 ring-1 ring-[#2563EB]/15 transition-all duration-300 group-hover:border-[#2563EB]/30 group-hover:ring-4 group-hover:ring-[#2563EB]/10">
                    <Image
                      src={member.image}
                      alt={`${member.name} - ${member.role}`}
                      fill
                      sizes="112px"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  {/* Name and role */}
                  <h3 className="text-lg font-bold text-[#081B33]">
                    {member.name}
                  </h3>

                  <p className="mt-1 min-h-10 text-sm font-semibold leading-relaxed text-[#2563EB]">
                    {member.role}
                  </p>

                  {/* Description */}
                  <p className="mt-3 line-clamp-4 min-h-20 text-sm leading-relaxed text-slate-500">
                    {member.desc}
                  </p>

                  {/* Social links */}
                  {socialLinks.length > 0 ? (
                    <div className="mt-auto flex items-center justify-center gap-3 border-t border-slate-100 pt-5">
                      {socialLinks.map((link) => {
                        const Icon = link.icon;

                        return (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name} on ${link.label}`}
                            className="flex size-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-all duration-200 hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                          >
                            <Icon className="size-4" />
                          </a>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="mt-auto border-t border-slate-100 pt-5">
                      <span className="text-xs font-medium text-slate-400">
                        SYFA Digital Team
                      </span>
                    </div>
                  )}
                </CardContent>

                {/* Hover accent */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] transition-transform duration-300 group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// "use client";

// import Image from "next/image";
// import { Card, CardContent } from "@/components/ui/card";
// import { Globe } from "lucide-react";
// import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";

// const team = [
//   {
//     name: "Sayyam Shahid",
//     role: "Founder & CEO",
//     image: "/team/ceo.png",
//     desc: "Leads company strategy, client acquisition, business growth, and overall operations.",
//     links: {
//       twitter: "www.twitter.com/sayyam-shahid",
//       linkedin: "www.linkedin.com/in/sayyam-shahid-939bb135a",
//       facebook: "https://www.facebook.com/profile.php?id=61579662401125",
//       website: "https://syfadigital.com/",
//     },
//   },
//   {
//     name: "Muhammad Haseeb",
//     role: "Full Stack Developer & AI Expert",
//     image: "/team/hasseb.png",
//     desc: "Builds scalable Web, AI based applications, APIs, and complete end-to-end digital solutions.",
//     links: {
//       twitter: "#",
//       linkedin: "#",
//       facebook: "#",
//       website: "#",
//     },
//   },

//   {
//     name: "Muhammad Ubaid",
//     role: "Project Manager",
//     image: "/team/ubaid.png",
//     desc: "Coordinates projects, manages timelines, communicates with clients, and ensures successful project delivery.",
//     links: {
//       twitter: "#",
//       linkedin: "#",
//       facebook: "#",
//       website: "#",
//     },
//   },
//   {
//     name: "Aliyan Shahid",
//     role: "AI Engineer",
//     image: "/team/aliyan.png",
//     desc: "Builds AI-powered applications, chatbots, automation systems, and intelligent solutions.",
//     links: {
//       twitter: "#",
//       linkedin: "#",
//       facebook: "#",
//       website: "#",
//     },
//   },

//   {
//     name: "Zainab Zaheen",
//     role: "Sales & Client Relationship Manager",
//     image: "/team/Zainab.png",
//     desc: "Manages client relationships, business development, and customer satisfaction.",
//     links: {
//       twitter: "#",
//       linkedin: "https://www.linkedin.com/in/zainab-zaheen-464486388",
//       facebook: "#",
//       website: "#",
//     },
//   },

//   {
//     name: "Taj ul Din",
//     role: "SEO Expert",
//     image: "/team/Taj.png",
//     desc: "Improves website rankings, increases organic traffic, and helps businesses grow through effective search engine optimization strategies.",
//     links: {
//       twitter: "#",
//       linkedin: "#",
//       facebook: "#",
//       website: "#",
//     },
//   },
//   {
//     name: "Mahnoor Khan",
//     role: "DevOps Engineer",
//     image: "/team/mahnoor.png",
//     desc: "Manages cloud infrastructure, deployment pipelines, server environments, and ensures reliable, secure, and scalable application delivery.",
//     links: {
//       twitter: "#",
//       linkedin: "#",
//       facebook: "#",
//       website: "#",
//     },
//   },
//   {
//     name: "Muhammad Amman",
//     role: "Mobile App Developer",
//     image: "/team/amman.png",
//     desc: "Develops high-performance Android and iOS applications using Flutter and modern mobile technologies.",
//     links: {
//       twitter: "#",
//       linkedin: "#",
//       facebook: "#",
//       website: "#",
//     },
//   },

//   {
//     name: "Faryal Ali",
//     role: "Creative Director",
//     image: "/team/faryal.png",
//     desc: "Leads design and branding direction for SYFA Digital.",
//     links: {
//       twitter: "#",
//       linkedin:
//         "https://www.linkedin.com/in/faryal-ali-b181b83b8?utm_source=share_via&utm_content=profile&utm_medium=member_android",
//       facebook: "#",
//       website: "#",
//     },
//   },

//   {
//     name: "Shahbaz Iftikhar",
//     role: "Cyber Security Expert",
//     image: "/team/shabaz.png",
//     desc: "Shielding your digital world from tomorrow’s cyber threats today",
//     links: {
//       twitter: "#",
//       linkedin: "#",
//       facebook: "#",
//       website: "#",
//     },
//   },
//   {
//     name: "Talha Ali",
//     role: "Graphic Designer",
//     image: "/team/talha.png",
//     desc: "Creates branding materials, social media creatives, marketing assets, and visually engaging designs.",
//     links: {
//       twitter: "#",
//       linkedin: "#",
//       facebook: "#",
//       website: "#",
//     },
//   },
//   {
//     name: "Ayesha Noor",
//     role: "QA / Software Tester",
//     image: "/team/ayesha.png",
//     desc: "Ensures software quality by testing applications, identifying bugs, and verifying that all features work smoothly before deployment.",
//     links: {
//       twitter: "#",
//       linkedin: "#",
//       facebook: "#",
//       website: "#",
//     },
//   },
// ];

// export function Team() {
//   return (
//     <section className="py-24  text-white">
//       <div className="container mx-auto px-4">
//         {/* Heading */}
//         <div className="text-center mb-14">
//           <h2 className="text-4xl font-bold text-white">Meet Our Team</h2>
//           <p className="text-blue-200 mt-2">
//             Skilled professionals powering SYFA Digital
//           </p>
//         </div>

//         {/* Grid */}
//         <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
//           {team.map((member, index) => (
//             <Card
//               key={index}
//               className="
//                 group relative overflow-hidden
//                 border border-blue-700/40
//                 bg-blue-950/60
//                 backdrop-blur-md
//                 shadow-lg
//                 transition-all duration-300
//                 hover:-translate-y-2
//                 hover:shadow-[0_0_25px_rgba(59,130,246,0.35)]
//               "
//             >
//               <CardContent className="p-6 text-center">
//                 {/* Image */}
//                 <div className="relative w-28 h-28 mx-auto mb-4">
//                   <Image
//                     src={member.image}
//                     alt={member.name}
//                     fill
//                     className="
//                       rounded-full object-cover
//                       border-4 border-blue-500
//                       group-hover:scale-105
//                       transition
//                     "
//                   />
//                 </div>

//                 {/* Name */}
//                 <h3 className="text-lg font-semibold text-white">
//                   {member.name}
//                 </h3>

//                 {/* Role */}
//                 <p className="text-sm text-blue-300">{member.role}</p>

//                 {/* Description */}
//                 <p className="text-xs mt-2 text-blue-100/70 line-clamp-3">
//                   {member.desc}
//                 </p>

//                 {/* Divider */}
//                 <div className="my-4 h-px bg-blue-800/40" />

//                 {/* Social Links */}
//                 <div className="flex justify-center gap-4 text-blue-300">
//                   <a
//                     href={member.links.twitter}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="hover:text-white transition"
//                     aria-label="Twitter"
//                   >
//                     <FaTwitter size={16} />
//                   </a>

//                   <a
//                     href={member.links.linkedin}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="hover:text-white transition"
//                     aria-label="LinkedIn"
//                   >
//                     <FaLinkedin size={16} />
//                   </a>

//                   <a
//                     href={member.links.facebook}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="hover:text-white transition"
//                     aria-label="Facebook"
//                   >
//                     <FaFacebook size={16} />
//                   </a>

//                   <a
//                     href={member.links.website}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="hover:text-white transition"
//                     aria-label="Website"
//                   >
//                     <Globe size={16} />
//                   </a>
//                 </div>
//               </CardContent>

//               {/* Glow overlay */}
//               <div
//                 className="
//                   absolute inset-0 opacity-0 group-hover:opacity-100
//                   transition
//                   bg-gradient-to-b from-blue-500/10 to-transparent
//                   pointer-events-none
//                 "
//               />
//             </Card>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
