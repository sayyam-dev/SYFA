
"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  ChevronDown,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

import { CtaSection } from "@/components/sections/cta-section";

const FAQS = [
  {
    question: "What services does SYFA Digital provide?",
    answer:
      "SYFA Digital works across web development, e-commerce solutions, AI-powered applications, business automation, and digital marketing. Contact us to discuss your requirements and identify the right solution for your project.",
  },
  {
    question: "What industries do you work with?",
    answer:
      "We welcome projects from businesses and organizations across different industries. Our approach starts with understanding your business, audience, and specific requirements before recommending a suitable technical solution.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Project timelines depend on the scope, features, integrations, and complexity involved. After understanding your requirements, we can discuss a realistic timeline and important project milestones.",
  },
  {
    question: "Do you provide support after project delivery?",
    answer:
      "Post-launch support and maintenance requirements can be discussed as part of your project. Contact our team to explain the type of ongoing assistance you need.",
  },
  {
    question: "What is your development process?",
    answer:
      "We begin by understanding your goals and requirements, followed by project planning, design, development, testing, and delivery. We aim to keep communication clear throughout the process.",
  },
  {
    question: "Can you work with an existing website or application?",
    answer:
      "Yes, you can contact us about improving an existing website or application. We can review your current setup, understand the problems you want to solve, and discuss possible improvements.",
  },
  {
    question: "Can you develop custom AI solutions and automation?",
    answer:
      "We work on AI-powered applications, intelligent assistants, and workflow automation solutions. The appropriate approach depends on your use case, available data, integrations, and business requirements.",
  },
  {
    question: "How much does a project cost?",
    answer:
      "Project costs depend on the features, complexity, technology, and delivery requirements. Share your project details with us so we can discuss an appropriate scope and quotation.",
  },
  {
    question: "How can I start a project with SYFA Digital?",
    answer:
      "Start by contacting us through our website or WhatsApp. Tell us about your idea, goals, and requirements. We can then discuss the next steps for your project.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-[#081B33] px-4 pb-20 pt-36 sm:px-6 sm:pb-28 sm:pt-44 lg:px-8">
        <div
          className="absolute -right-32 -top-32 -z-10 size-96 rounded-full bg-[#2563EB]/30 blur-3xl"
          aria-hidden="true"
        />

        <div
          className="absolute -bottom-40 -left-20 -z-10 size-96 rounded-full bg-[#06B6D4]/20 blur-3xl"
          aria-hidden="true"
        />

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-cyan-200">
            Help & Support
          </span>

          <h1 className="mt-7 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Questions
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Find answers about our services, development process,
            project planning, and how to work with SYFA Digital.
          </p>
        </motion.div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-[#2563EB]">
              Common Questions
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#081B33] sm:text-4xl">
              How can we help you?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-600">
              Here are answers to some common questions about
              working with our team.
            </p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              const answerId = `faq-answer-${index}`;

              return (
                <motion.div
                  key={faq.question}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 12 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: shouldReduceMotion ? 0 : index * 0.04,
                  }}
                  className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
                    isOpen
                      ? "border-[#2563EB]/30 bg-[#F8FAFF] shadow-md shadow-blue-900/5"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      id={`faq-question-${index}`}
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() =>
                        setOpenIndex(isOpen ? null : index)
                      }
                      className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7 sm:py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB]"
                    >
                      <span className="text-base font-semibold leading-7 text-[#081B33] sm:text-lg">
                        {faq.question}
                      </span>

                      <span
                        className={`flex size-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isOpen
                            ? "bg-[#2563EB] text-white"
                            : "bg-[#EAF1FF] text-[#2563EB]"
                        }`}
                      >
                        <ChevronDown
                          className={`size-5 transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={answerId}
                        role="region"
                        aria-labelledby={`faq-question-${index}`}
                        initial={
                          shouldReduceMotion
                            ? false
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.25,
                        }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-slate-200 px-5 pb-6 pt-4 sm:px-7">
                          <p className="text-sm leading-7 text-slate-600 sm:text-base">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Additional Help */}
          <div className="mt-12 rounded-2xl border border-[#2563EB]/10 bg-[#F8FAFF] p-7 text-center sm:p-10">
            <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-[#EAF1FF] text-[#2563EB]">
              <MessageCircle className="size-6" />
            </div>

            <h2 className="mt-5 text-xl font-bold text-[#081B33] sm:text-2xl">
              Still have questions?
            </h2>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-600">
              Tell us what you need. Our team will be happy to
              discuss your questions and project requirements.
            </p>

            <a
              href="/contact"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
            >
              Contact Our Team
              <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </section>

      <CtaSection />
    </main>
  );
}



// 'use client'

// import { motion } from 'framer-motion'
// import { useState } from 'react'
// import { Navbar } from '@/components/navbar'
// import { Footer } from '@/components/footer'
// import { AnimatedBackground } from '@/components/AnimatedBackground'

// export default function FAQ() {
//   const [openIndex, setOpenIndex] = useState<number | null>(null)

//   const faqs = [
//     {
//       question: 'What industries do you serve?',
//       answer: 'We serve a wide range of industries including finance, healthcare, retail, manufacturing, and more. Our expertise spans across different sectors, and we tailor our solutions to meet industry-specific requirements and compliance standards.',
//     },
//     {
//       question: 'How long does a typical project take?',
//       answer: 'Project timelines vary based on scope and complexity. Small projects typically take 4-8 weeks, while larger transformations can span 6-12 months. We provide detailed timelines during the planning phase.',
//     },
//     {
//       question: 'Do you offer ongoing support?',
//       answer: 'Yes, we offer comprehensive post-launch support including maintenance, updates, and optimization. We can provide support packages tailored to your needs, from basic technical support to full managed services.',
//     },
//     {
//       question: 'What is your development methodology?',
//       answer: 'We follow Agile methodologies with regular sprint cycles, continuous integration, and client collaboration. This ensures flexibility, faster feedback loops, and continuous delivery of value.',
//     },
//     {
//       question: 'How do you ensure code quality?',
//       answer: 'We maintain high code quality through code reviews, automated testing, continuous integration pipelines, and adherence to industry best practices. Security and performance are built into every stage of development.',
//     },
//     {
//       question: 'Can you work with our existing technology stack?',
//       answer: 'Absolutely. We have experience with diverse technology stacks and can integrate seamlessly with your existing systems. We assess your current infrastructure and recommend upgrades or optimizations where needed.',
//     },
//     {
//       question: 'How do you handle data security?',
//       answer: 'Security is paramount. We implement industry-standard encryption, secure authentication, regular security audits, and compliance with regulations like GDPR, HIPAA, and SOC 2. We conduct threat assessments and penetration testing.',
//     },
//     {
//       question: 'What is your pricing model?',
//       answer: 'We offer flexible pricing models including fixed-price projects, time-and-materials, and retainer-based support. Each engagement is customized based on your project scope and requirements.',
//     },
//   ]

//   return (
//     <>
//       <AnimatedBackground />
//       <Navbar />

//       {/* Hero Section */}
//       <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
//           <motion.h1
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="text-5xl md:text-7xl font-bold mb-6 text-gray-900 dark:text-white text-balance"
//           >
//             Frequently Asked Questions
//           </motion.h1>
//           <motion.p
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.1 }}
//             className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-balance"
//           >
//             Find answers to common questions about our services and process
//           </motion.p>
//         </div>
//       </section>

//       {/* FAQ Section */}
//       <section className="py-20 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-4xl mx-auto">
//           <div className="space-y-4">
//             {faqs.map((faq, i) => (
//               <motion.div
//                 key={i}
//                 initial={{ opacity: 0, y: 10 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ delay: i * 0.05 }}
//                 viewport={{ once: true }}
//                 className="rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden"
//               >
//                 <button
//                   onClick={() => setOpenIndex(openIndex === i ? null : i)}
//                   className="w-full px-6 py-4 flex items-center justify-between bg-white dark:bg-slate-900/50 hover:bg-gray-50 dark:hover:bg-slate-900 transition-colors"
//                 >
//                   <span className="text-lg font-semibold text-gray-900 dark:text-white text-left">
//                     {faq.question}
//                   </span>
//                   <motion.svg
//                     className="w-6 h-6 text-blue-600 dark:text-cyan-400 flex-shrink-0 ml-4"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                     animate={{ rotate: openIndex === i ? 180 : 0 }}
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M19 14l-7 7m0 0l-7-7m7 7V3"
//                     />
//                   </motion.svg>
//                 </button>

//                 <motion.div
//                   initial={{ height: 0, opacity: 0 }}
//                   animate={{
//                     height: openIndex === i ? 'auto' : 0,
//                     opacity: openIndex === i ? 1 : 0,
//                   }}
//                   transition={{ duration: 0.3 }}
//                   className="overflow-hidden"
//                 >
//                   <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-slate-900/30">
//                     <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
//                       {faq.answer}
//                     </p>
//                   </div>
//                 </motion.div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-cyan-500">
//         <div className="max-w-4xl mx-auto text-center">
//           <h2 className="text-4xl font-bold mb-6 text-white">Didn&apos;t find your answer?</h2>
//           <p className="text-xl text-blue-100 mb-8">
//             Contact our team directly for more information
//           </p>
//           <a
//             href="/contact"
//             className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
//           >
//             Get in Touch
//           </a>
//         </div>
//       </section>

//       <Footer />
//     </>
//   )
// }
