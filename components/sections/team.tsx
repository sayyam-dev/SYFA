"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Globe } from "lucide-react";
import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";

const team = [
  {
    name: "Sayyam Shahid",
    role: "Founder & CEO",
    image: "/team/ceo.png",
    desc: "Leads company strategy, client acquisition, business growth, and overall operations.",
    links: {
      twitter: "www.twitter.com/sayyam-shahid",
      linkedin: "www.linkedin.com/in/sayyam-shahid-939bb135a",
      facebook: "https://www.facebook.com/profile.php?id=61579662401125",
      website: "https://syfadigital.com/",
    },
  },
  {
    name: "Muhammad Haseeb",
    role: "Full Stack Developer & AI Expert",
    image: "/team/hasseb.png",
    desc: "Builds scalable Web, AI based applications, APIs, and complete end-to-end digital solutions.",
    links: {
      twitter: "#",
      linkedin: "#",
      facebook: "#",
      website: "#",
    },
  },

  {
    name: "Muhammad Ubaid",
    role: "Project Manager",
    image: "/team/ubaid.png",
    desc: "Coordinates projects, manages timelines, communicates with clients, and ensures successful project delivery.",
    links: {
      twitter: "#",
      linkedin: "#",
      facebook: "#",
      website: "#",
    },
  },
  {
    name: "Aliyan Shahid",
    role: "AI Engineer",
    image: "/team/aliyan.png",
    desc: "Builds AI-powered applications, chatbots, automation systems, and intelligent solutions.",
    links: {
      twitter: "#",
      linkedin: "#",
      facebook: "#",
      website: "#",
    },
  },

  {
    name: "Zainab Zaheen",
    role: "Sales & Client Relationship Manager",
    image: "/team/Zainab.png",
    desc: "Manages client relationships, business development, and customer satisfaction.",
    links: {
      twitter: "#",
      linkedin: "https://www.linkedin.com/in/zainab-zaheen-464486388",
      facebook: "#",
      website: "#",
    },
  },

  {
    name: "Taj ul Din",
    role: "SEO Expert",
    image: "/team/taj.png",
    desc: "Improves website rankings, increases organic traffic, and helps businesses grow through effective search engine optimization strategies.",
    links: {
      twitter: "#",
      linkedin: "#",
      facebook: "#",
      website: "#",
    },
  },
  {
    name: "Mahnoor Khan",
    role: "DevOps Engineer",
    image: "/team/mahnoor.png",
    desc: "Manages cloud infrastructure, deployment pipelines, server environments, and ensures reliable, secure, and scalable application delivery.",
    links: {
      twitter: "#",
      linkedin: "#",
      facebook: "#",
      website: "#",
    },
  },
  {
    name: "Muhammad Amman",
    role: "Mobile App Developer",
    image: "/team/amman.png",
    desc: "Develops high-performance Android and iOS applications using Flutter and modern mobile technologies.",
    links: {
      twitter: "#",
      linkedin: "#",
      facebook: "#",
      website: "#",
    },
  },

  {
    name: "Faryal Ali",
    role: "Creative Director",
    image: "/team/faryal.png",
    desc: "Leads design and branding direction for SYFA Digital.",
    links: {
      twitter: "#",
      linkedin:
        "https://www.linkedin.com/in/faryal-ali-b181b83b8?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      facebook: "#",
      website: "#",
    },
  },

  {
    name: "Shahbaz Iftikhar",
    role: "Cyber Security Expert",
    image: "/team/shabaz.png",
    desc: "Shielding your digital world from tomorrow’s cyber threats today",
    links: {
      twitter: "#",
      linkedin: "#",
      facebook: "#",
      website: "#",
    },
  },
  {
    name: "Talha Ali",
    role: "Graphic Designer",
    image: "/team/talha.png",
    desc: "Creates branding materials, social media creatives, marketing assets, and visually engaging designs.",
    links: {
      twitter: "#",
      linkedin: "#",
      facebook: "#",
      website: "#",
    },
  },
  {
    name: "Ayesha Noor",
    role: "QA / Software Tester",
    image: "/team/ayesha.png",
    desc: "Ensures software quality by testing applications, identifying bugs, and verifying that all features work smoothly before deployment.",
    links: {
      twitter: "#",
      linkedin: "#",
      facebook: "#",
      website: "#",
    },
  },
];

export function Team() {
  return (
    <section className="py-24  text-white">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-white">Meet Our Team</h2>
          <p className="text-blue-200 mt-2">
            Skilled professionals powering SYFA Digital
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, index) => (
            <Card
              key={index}
              className="
                group relative overflow-hidden
                border border-blue-700/40
                bg-blue-950/60
                backdrop-blur-md
                shadow-lg
                transition-all duration-300
                hover:-translate-y-2
                hover:shadow-[0_0_25px_rgba(59,130,246,0.35)]
              "
            >
              <CardContent className="p-6 text-center">
                {/* Image */}
                <div className="relative w-28 h-28 mx-auto mb-4">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="
                      rounded-full object-cover
                      border-4 border-blue-500
                      group-hover:scale-105
                      transition
                    "
                  />
                </div>

                {/* Name */}
                <h3 className="text-lg font-semibold text-white">
                  {member.name}
                </h3>

                {/* Role */}
                <p className="text-sm text-blue-300">{member.role}</p>

                {/* Description */}
                <p className="text-xs mt-2 text-blue-100/70 line-clamp-3">
                  {member.desc}
                </p>

                {/* Divider */}
                <div className="my-4 h-px bg-blue-800/40" />

                {/* Social Links */}
                <div className="flex justify-center gap-4 text-blue-300">
                  <a
                    href={member.links.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                    aria-label="Twitter"
                  >
                    <FaTwitter size={16} />
                  </a>

                  <a
                    href={member.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin size={16} />
                  </a>

                  <a
                    href={member.links.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                    aria-label="Facebook"
                  >
                    <FaFacebook size={16} />
                  </a>

                  <a
                    href={member.links.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                    aria-label="Website"
                  >
                    <Globe size={16} />
                  </a>
                </div>
              </CardContent>

              {/* Glow overlay */}
              <div
                className="
                  absolute inset-0 opacity-0 group-hover:opacity-100
                  transition
                  bg-gradient-to-b from-blue-500/10 to-transparent
                  pointer-events-none
                "
              />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
