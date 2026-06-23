'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { AnimatedBackground } from '@/components/AnimatedBackground'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: 'What industries do you serve?',
      answer: 'We serve a wide range of industries including finance, healthcare, retail, manufacturing, and more. Our expertise spans across different sectors, and we tailor our solutions to meet industry-specific requirements and compliance standards.',
    },
    {
      question: 'How long does a typical project take?',
      answer: 'Project timelines vary based on scope and complexity. Small projects typically take 4-8 weeks, while larger transformations can span 6-12 months. We provide detailed timelines during the planning phase.',
    },
    {
      question: 'Do you offer ongoing support?',
      answer: 'Yes, we offer comprehensive post-launch support including maintenance, updates, and optimization. We can provide support packages tailored to your needs, from basic technical support to full managed services.',
    },
    {
      question: 'What is your development methodology?',
      answer: 'We follow Agile methodologies with regular sprint cycles, continuous integration, and client collaboration. This ensures flexibility, faster feedback loops, and continuous delivery of value.',
    },
    {
      question: 'How do you ensure code quality?',
      answer: 'We maintain high code quality through code reviews, automated testing, continuous integration pipelines, and adherence to industry best practices. Security and performance are built into every stage of development.',
    },
    {
      question: 'Can you work with our existing technology stack?',
      answer: 'Absolutely. We have experience with diverse technology stacks and can integrate seamlessly with your existing systems. We assess your current infrastructure and recommend upgrades or optimizations where needed.',
    },
    {
      question: 'How do you handle data security?',
      answer: 'Security is paramount. We implement industry-standard encryption, secure authentication, regular security audits, and compliance with regulations like GDPR, HIPAA, and SOC 2. We conduct threat assessments and penetration testing.',
    },
    {
      question: 'What is your pricing model?',
      answer: 'We offer flexible pricing models including fixed-price projects, time-and-materials, and retainer-based support. Each engagement is customized based on your project scope and requirements.',
    },
  ]

  return (
    <>
      <AnimatedBackground />
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold mb-6 text-gray-900 dark:text-white text-balance"
          >
            Frequently Asked Questions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-balance"
          >
            Find answers to common questions about our services and process
          </motion.p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                className="rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full px-6 py-4 flex items-center justify-between bg-white dark:bg-slate-900/50 hover:bg-gray-50 dark:hover:bg-slate-900 transition-colors"
                >
                  <span className="text-lg font-semibold text-gray-900 dark:text-white text-left">
                    {faq.question}
                  </span>
                  <motion.svg
                    className="w-6 h-6 text-blue-600 dark:text-cyan-400 flex-shrink-0 ml-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 14l-7 7m0 0l-7-7m7 7V3"
                    />
                  </motion.svg>
                </button>

                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{
                    height: openIndex === i ? 'auto' : 0,
                    opacity: openIndex === i ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-slate-900/30">
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-cyan-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-white">Didn&apos;t find your answer?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Contact our team directly for more information
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </section>

      <Footer />
    </>
  )
}
