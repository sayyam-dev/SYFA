
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Send,
} from "lucide-react";

type FormDataType = {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
};

const INITIAL_FORM: FormDataType = {
  name: "",
  email: "",
  phone: "",
  company: "",
  message: "",
};

const WHATSAPP_NUMBER = "923470542300";

const CONTACT_INFO = [
  {
    icon: MapPin,
    title: "Our Location",
    content:
      "Hostel City near Conset University Islamabad, Pakistan",
  },
  {
    icon: Phone,
    title: "Phone & WhatsApp",
    content: "+92 347 0542300",
    href: "tel:+923470542300",
  },
  {
    icon: Mail,
    title: "Email Address",
    content: "syfadigital@gmail.com",
    href: "mailto:syfadigital@gmail.com",
  },
  {
    icon: Clock,
    title: "Availability",
    content: "Send us your inquiry anytime",
  },
];

export default function ContactPage() {
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState<FormDataType>(INITIAL_FORM);
  const [formCount, setFormCount] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  // Load the visitor's locally stored submission count.
  useEffect(() => {
    const savedCount = localStorage.getItem("formCount");

    if (savedCount) {
      const parsedCount = Number(savedCount);

      if (Number.isFinite(parsedCount) && parsedCount >= 0) {
        setFormCount(parsedCount);
      }
    }
  }, []);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newCount = formCount + 1;

    const now = new Date();
    const date = now.toLocaleDateString("en-PK");
    const day = now.toLocaleDateString("en-US", {
      weekday: "long",
    });

    const message = [
      "New Contact Form Inquiry",
      "",
      `Form Number: ${newCount}`,
      `Date: ${date}`,
      `Day: ${day}`,
      "",
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone || "Not provided"}`,
      `Company: ${formData.company || "Not provided"}`,
      "",
      "Message:",
      formData.message,
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    setFormCount(newCount);
    setWhatsappUrl(url);
    setSubmitted(true);

    // This counter is local to the visitor's browser.
    localStorage.setItem("formCount", String(newCount));

    // Open WhatsApp. The visitor must press Send inside WhatsApp.
    window.open(url, "_blank", "noopener,noreferrer");

    setFormData(INITIAL_FORM);
  };

  const animationProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5 },
      };

  const inputClasses =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-[#081B33] shadow-sm outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10";

  return (
    <main className="min-h-screen bg-white">
      {/* Contact Hero */}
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
          {...animationProps}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-cyan-200 backdrop-blur-sm">
            <MessageCircle className="size-4" />
            Let's Start a Conversation
          </span>

          <h1 className="mt-7 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let's Build Something{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Great Together.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Have a project idea, business challenge, or question?
            Get in touch with SYFA Digital and let's discuss how we
            can help.
          </p>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-5 lg:gap-16">
          {/* Contact Information */}
          <motion.div
            {...animationProps}
            className="lg:col-span-2"
          >
            <span className="text-sm font-bold uppercase tracking-wider text-[#2563EB]">
              Contact Information
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#081B33]">
              We'd love to hear from you.
            </h2>

            <p className="mt-4 text-base leading-7 text-slate-600">
              Whether you're planning a new project or looking for
              technical guidance, reach out to our team.
            </p>

            <div className="mt-10 space-y-7">
              {CONTACT_INFO.map((info) => {
                const Icon = info.icon;

                return (
                  <div
                    key={info.title}
                    className="flex items-start gap-4"
                  >
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF1FF] text-[#2563EB]">
                      <Icon className="size-5" />
                    </div>

                    <div className="min-w-0 pt-1">
                      <h3 className="text-sm font-bold text-[#081B33]">
                        {info.title}
                      </h3>

                      {info.href ? (
                        <a
                          href={info.href}
                          className="mt-1 inline-block break-words text-sm leading-6 text-slate-600 transition-colors hover:text-[#2563EB]"
                        >
                          {info.content}
                        </a>
                      ) : (
                        <p className="mt-1 text-sm leading-6 text-slate-600">
                          {info.content}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 rounded-xl bg-[#EAF1FF] px-5 py-3 text-sm font-semibold text-[#2563EB] transition-colors hover:bg-[#DBEAFE]"
            >
              Chat on WhatsApp
              <ArrowUpRight className="size-4" />
            </a>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            {...animationProps}
            className="lg:col-span-3"
          >
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-9">
              {submitted ? (
                <div
                  className="flex min-h-[440px] flex-col items-center justify-center text-center"
                  role="status"
                  aria-live="polite"
                >
                  <div className="flex size-16 items-center justify-center rounded-full bg-green-50 text-green-600">
                    <CheckCircle2 className="size-9" />
                  </div>

                  <h3 className="mt-6 text-2xl font-bold text-[#081B33]">
                    Your inquiry is ready!
                  </h3>

                  <p className="mt-3 max-w-md text-sm leading-7 text-slate-600">
                    Your message has been prepared for WhatsApp.
                    Please review it and press Send in WhatsApp to
                    complete your inquiry.
                  </p>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
                  >
                    <MessageCircle className="size-4" />
                    Open WhatsApp
                    <ArrowUpRight className="size-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setWhatsappUrl("");
                    }}
                    className="mt-5 text-sm font-medium text-slate-500 transition-colors hover:text-[#2563EB]"
                  >
                    Submit another inquiry
                  </button>

                  <p className="mt-8 text-xs text-slate-400">
                    Local form reference: #{formCount}
                  </p>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-[#081B33]">
                      Send Us a Message
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      Fill out the form below. We'll prepare your
                      inquiry in WhatsApp.
                    </p>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-2 block text-sm font-semibold text-[#081B33]"
                        >
                          Your Name *
                        </label>

                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your name"
                          className={inputClasses}
                          required
                          maxLength={100}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-2 block text-sm font-semibold text-[#081B33]"
                        >
                          Email Address *
                        </label>

                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          className={inputClasses}
                          required
                          maxLength={254}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="mb-2 block text-sm font-semibold text-[#081B33]"
                        >
                          Phone Number
                        </label>

                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+92 300 1234567"
                          className={inputClasses}
                          maxLength={30}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-company"
                          className="mb-2 block text-sm font-semibold text-[#081B33]"
                        >
                          Company Name
                        </label>

                        <input
                          id="contact-company"
                          name="company"
                          type="text"
                          autoComplete="organization"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Your company"
                          className={inputClasses}
                          maxLength={150}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-2 block text-sm font-semibold text-[#081B33]"
                      >
                        Your Message *
                      </label>

                      <textarea
                        id="contact-message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project or inquiry..."
                        rows={6}
                        className={`${inputClasses} min-h-36 resize-y`}
                        required
                        maxLength={5000}
                      />
                    </div>

                    <button
                      type="submit"
                      className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/25 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2563EB]/20"
                    >
                      <Send className="size-4 transition-transform group-hover:translate-x-1" />
                      Continue to WhatsApp
                      <ArrowUpRight className="size-4" />
                    </button>

                    <p className="text-center text-xs leading-5 text-slate-400">
                      Your message will open in WhatsApp. You must
                      press Send there to complete your inquiry.
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}


// 'use client'

// import { motion } from 'framer-motion'
// import { useState, useEffect } from 'react'
// import { Navbar } from '@/components/navbar'
// import { Footer } from '@/components/footer'
// import { AnimatedBackground } from '@/components/AnimatedBackground'

// type FormDataType = {
//   name: string
//   email: string
//   phone: string
//   company: string
//   message: string
// }

// export default function Contact() {
//   const [formData, setFormData] = useState<FormDataType>({
//     name: '',
//     email: '',
//     phone: '',
//     company: '',
//     message: '',
//   })

//   const [submitted, setSubmitted] = useState(false)
//   const [formCount, setFormCount] = useState(0)

//   // Load saved count from localStorage
//   useEffect(() => {
//     const saved = localStorage.getItem('formCount')
//     if (saved) setFormCount(Number(saved))
//   }, [])

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     const { name, value } = e.target
//     setFormData((prev) => ({ ...prev, [name]: value }))
//   }

//   // 📅 DATE + DAY
//   const getDateInfo = () => {
//     const now = new Date()
//     return {
//       date: now.toLocaleDateString(),
//       day: now.toLocaleDateString('en-US', { weekday: 'long' }),
//     }
//   }

//   // 💬 WhatsApp send
//   const handleWhatsAppSend = (count: number) => {
//     const phone = "923470542300"
//     const { date, day } = getDateInfo()

//     const message = `
// 📩 New Contact Form Submission

// # Form No: ${count}
// 📅 Date: ${date}
// 📆 Day: ${day}

// 👤 Name: ${formData.name}
// 📧 Email: ${formData.email}
// 📞 Phone: ${formData.phone}
// 🏢 Company: ${formData.company}

// 💬 Message:
// ${formData.message}
//     `

//     const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
//     window.open(url, "_blank")
//   }

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault()

//     const newCount = formCount + 1
//     setFormCount(newCount)

//     handleWhatsAppSend(newCount)

//     // keep only count storage
//     localStorage.setItem('formCount', String(newCount))

//     setSubmitted(true)

//     setTimeout(() => setSubmitted(false), 5000)

//     setFormData({
//       name: '',
//       email: '',
//       phone: '',
//       company: '',
//       message: '',
//     })
//   }

//   const contactInfo = [
//     { icon: '📍', title: 'Address', content: 'Hostel City near Conset University Islamabad, Pakistan' },
//     { icon: '📞', title: 'Phone', content: '+92 347 0542300' },
//     { icon: '📧', title: 'Email', content: 'syfadigital@gmail.com' },
//     { icon: '⏰', title: 'Hours', content: 'Mon-Sun: 24/7 Hours' },
//   ]

//   return (
//     <>
//       <AnimatedBackground />
//       <Navbar />

//       {/* HERO */}
//       <section className="relative min-h-[60vh] flex items-center justify-center pt-20">
//         <div className="text-center px-4">
//           <motion.h1
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="text-5xl md:text-7xl font-bold text-white"
//           >
//             Get In Touch
//           </motion.h1>

//           <motion.p
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.2 }}
//             className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto"
//           >
//             Let’s build something powerful together. Drop your message below.
//           </motion.p>
//         </div>
//       </section>

//       {/* SECTION */}
//       <section className="py-16 px-4">
//         <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-10">

//           {/* LEFT */}
//           <div className="space-y-8 text-white">
//             <h2 className="text-2xl font-bold">Contact Information</h2>

//             {contactInfo.map((info) => (
//               <div key={info.title} className="flex gap-4">
//                 <div className="text-2xl">{info.icon}</div>
//                 <div>
//                   <p className="font-semibold">{info.title}</p>
//                   <p className="text-gray-400 text-sm">{info.content}</p>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* FORM */}
//           <div className="lg:col-span-2">
//             <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 shadow-xl">

//               {submitted ? (
//                 <div className="text-center py-20 text-white">
//                   <div className="text-5xl mb-3">✓</div>
//                   <h3 className="text-2xl font-bold">Message Sent</h3>
//                   <p className="text-gray-400">
//                     Form #{formCount} submitted successfully
//                   </p>
//                 </div>
//               ) : (
//                 <form onSubmit={handleSubmit} className="space-y-6">

//                   <div className="grid md:grid-cols-2 gap-4">

//                     <input
//                       name="name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       placeholder="Your Name"
//                       className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white"
//                     />

//                     <input
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       placeholder="Email Address"
//                       className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white"
//                     />

//                     <input
//                       name="phone"
//                       value={formData.phone}
//                       onChange={handleChange}
//                       placeholder="Phone"
//                       className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white"
//                     />

//                     <input
//                       name="company"
//                       value={formData.company}
//                       onChange={handleChange}
//                       placeholder="Company"
//                       className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white"
//                     />
//                   </div>

//                   <textarea
//                     name="message"
//                     value={formData.message}
//                     onChange={handleChange}
//                     placeholder="Write your message..."
//                     rows={6}
//                     className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white"
//                   />

//                   <button
//                     type="submit"
//                     className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold"
//                   >
//                     Send Message
//                   </button>

//                 </form>
//               )}

//             </div>
//           </div>

//         </div>
//       </section>

//       {/* <Footer /> */}
//     </>
//   )
// }



