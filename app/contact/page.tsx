'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { AnimatedBackground } from '@/components/AnimatedBackground'

type FormDataType = {
  name: string
  email: string
  phone: string
  company: string
  message: string
}

export default function Contact() {
  const [formData, setFormData] = useState<FormDataType>({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [formCount, setFormCount] = useState(0)

  // Load saved count from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('formCount')
    if (saved) setFormCount(Number(saved))
  }, [])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // 📅 DATE + DAY
  const getDateInfo = () => {
    const now = new Date()
    return {
      date: now.toLocaleDateString(),
      day: now.toLocaleDateString('en-US', { weekday: 'long' }),
    }
  }

  // 💬 WhatsApp send
  const handleWhatsAppSend = (count: number) => {
    const phone = "923470542300"
    const { date, day } = getDateInfo()

    const message = `
📩 New Contact Form Submission

# Form No: ${count}
📅 Date: ${date}
📆 Day: ${day}

👤 Name: ${formData.name}
📧 Email: ${formData.email}
📞 Phone: ${formData.phone}
🏢 Company: ${formData.company}

💬 Message:
${formData.message}
    `

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
    window.open(url, "_blank")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newCount = formCount + 1
    setFormCount(newCount)

    handleWhatsAppSend(newCount)

    // keep only count storage
    localStorage.setItem('formCount', String(newCount))

    setSubmitted(true)

    setTimeout(() => setSubmitted(false), 5000)

    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      message: '',
    })
  }

  const contactInfo = [
    { icon: '📍', title: 'Address', content: 'Hostel City near Conset University Islamabad, Pakistan' },
    { icon: '📞', title: 'Phone', content: '+92 347 0542300' },
    { icon: '📧', title: 'Email', content: 'syfadigital@gmail.com' },
    { icon: '⏰', title: 'Hours', content: 'Mon-Sun: 24/7 Hours' },
  ]

  return (
    <>
      <AnimatedBackground />
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-[60vh] flex items-center justify-center pt-20">
        <div className="text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold text-white"
          >
            Get In Touch
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto"
          >
            Let’s build something powerful together. Drop your message below.
          </motion.p>
        </div>
      </section>

      {/* SECTION */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-10">

          {/* LEFT */}
          <div className="space-y-8 text-white">
            <h2 className="text-2xl font-bold">Contact Information</h2>

            {contactInfo.map((info) => (
              <div key={info.title} className="flex gap-4">
                <div className="text-2xl">{info.icon}</div>
                <div>
                  <p className="font-semibold">{info.title}</p>
                  <p className="text-gray-400 text-sm">{info.content}</p>
                </div>
              </div>
            ))}
          </div>

          {/* FORM */}
          <div className="lg:col-span-2">
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 shadow-xl">

              {submitted ? (
                <div className="text-center py-20 text-white">
                  <div className="text-5xl mb-3">✓</div>
                  <h3 className="text-2xl font-bold">Message Sent</h3>
                  <p className="text-gray-400">
                    Form #{formCount} submitted successfully
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">

                  <div className="grid md:grid-cols-2 gap-4">

                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white"
                    />

                    <input
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email Address"
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white"
                    />

                    <input
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone"
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white"
                    />

                    <input
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Company"
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white"
                    />
                  </div>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message..."
                    rows={6}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white"
                  />

                  <button
                    type="submit"
                    className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold"
                  >
                    Send Message
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>
      </section>

      {/* <Footer /> */}
    </>
  )
}












// 'use client'

// import { motion } from 'framer-motion'
// import { useState } from 'react'
// import { Navbar } from '@/components/navbar'
// import { Footer } from '@/components/footer'
// import { AnimatedBackground } from '@/components/AnimatedBackground'

// export default function Contact() {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     company: '',
//     message: '',
//   })
//   const [submitted, setSubmitted] = useState(false)

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     const { name, value } = e.target
//     setFormData((prev) => ({ ...prev, [name]: value }))
//   }

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault()
//     // Form submission logic here
//     setSubmitted(true)
//     setTimeout(() => setSubmitted(false), 5000)
//     setFormData({ name: '', email: '', phone: '', company: '', message: '' })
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

//       {/* Hero Section */}
//       <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
//           <motion.h1
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="text-5xl md:text-7xl font-bold mb-6 text-gray-900 dark:text-white text-balance"
//           >
//             Get In Touch
//           </motion.h1>
//           <motion.p
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.1 }}
//             className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-balance"
//           >
//             Ready to start your digital transformation journey? Let&apos;s talk.
//           </motion.p>
//         </div>
//       </section>

//       {/* Contact Section */}
//       <section className="py-20 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-7xl mx-auto">
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
//             {/* Contact Info */}
//             <motion.div
//               initial={{ opacity: 0, x: -20 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//             >
//               <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
//                 Contact Information
//               </h2>

//               <div className="space-y-8">
//                 {contactInfo.map((info, i) => (
//                   <motion.div
//                     key={info.title}
//                     initial={{ opacity: 0, y: 20 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     transition={{ delay: i * 0.1 }}
//                     viewport={{ once: true }}
//                   >
//                     <div className="flex gap-4">
//                       <span className="text-4xl">{info.icon}</span>
//                       <div>
//                         <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-1">
//                           {info.title}
//                         </h3>
//                         <p className="text-gray-600 dark:text-gray-400">{info.content}</p>
//                       </div>
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>

//               {/* Social Links */}
//               <div className="mt-12">
//                 <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-4">
//                   Connect With Us
//                 </h3>
//                 <div className="flex gap-4">
//                   {['Twitter', 'LinkedIn', 'GitHub', 'Facebook'].map((social) => (
//                     <a
//                       key={social}
//                       href="#"
//                       className="p-3 rounded-lg border border-gray-200 dark:border-gray-800 hover:border-blue-600 dark:hover:border-cyan-400 transition-colors"
//                     >
//                       <span className="text-lg">{social[0]}</span>
//                     </a>
//                   ))}
//                 </div>
//               </div>
//             </motion.div>

//             {/* Contact Form */}
//             <motion.div
//               initial={{ opacity: 0, x: 20 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               className="lg:col-span-2"
//             >
//               <div className="p-8 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-slate-900/50 backdrop-blur-sm">
//                 {submitted ? (
//                   <motion.div
//                     initial={{ opacity: 0, scale: 0.9 }}
//                     animate={{ opacity: 1, scale: 1 }}
//                     className="text-center py-12"
//                   >
//                     <div className="text-6xl mb-4">✓</div>
//                     <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
//                       Message Sent!
//                     </h3>
//                     <p className="text-gray-600 dark:text-gray-400">
//                       Thank you for reaching out. We&apos;ll get back to you shortly.
//                     </p>
//                   </motion.div>
//                 ) : (
//                   <form onSubmit={handleSubmit} className="space-y-6">
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                       <div>
//                         <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
//                           Full Name
//                         </label>
//                         <input
//                           type="text"
//                           name="name"
//                           value={formData.name}
//                           onChange={handleChange}
//                           required
//                           className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
//                           placeholder="Sayyam Shahid"
//                         />
//                       </div>

//                       <div>
//                         <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
//                           Email
//                         </label>
//                         <input
//                           type="email"
//                           name="email"
//                           value={formData.email}
//                           onChange={handleChange}
//                           required
//                           className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
//                           placeholder="syfadigital@gmail.com"
//                         />
//                       </div>

//                       <div>
//                         <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
//                           Phone
//                         </label>
//                         <input
//                           type="tel"
//                           name="phone"
//                           value={formData.phone}
//                           onChange={handleChange}
//                           className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
//                           placeholder="+92 3470542300"
//                         />
//                       </div>

//                       <div>
//                         <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
//                           Company
//                         </label>
//                         <input
//                           type="text"
//                           name="company"
//                           value={formData.company}
//                           onChange={handleChange}
//                           className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
//                           placeholder="Your Company"
//                         />
//                       </div>
//                     </div>

//                     <div>
//                       <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
//                         Message
//                       </label>
//                       <textarea
//                         name="message"
//                         value={formData.message}
//                         onChange={handleChange}
//                         required
//                         rows={6}
//                         className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
//                         placeholder="Tell us about your project..."
//                       />
//                     </div>

//                     <button
//                       type="submit"
//                       className="w-full px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
//                     >
//                       Send Message
//                     </button>
//                   </form>
//                 )}
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       <Footer />
//     </>
//   )
// }
