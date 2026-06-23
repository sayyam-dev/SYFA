export const SITE = {
  name: "SYFA Digital",
  ceo: "Sayyam Shahid",
  tagline: "Transforming Ideas into Digital Success",
  description:
    "SYFA Digital is a modern software and IT services company delivering reliable, scalable, and innovative digital solutions. We specialize in full-stack development, AI solutions, SaaS products, enterprise software, and digital growth services to help startups and businesses scale faster.",
  phone: "+92 347 0542300",
  phoneRaw: "923470542300",
  email: "syfadigital@gmail.com",
  whatsapp: "https://wa.me/923470542300",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Team", href: "/team" },
  { label: "SaaS", href: "/saas" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;

export const STATS = [
  { value: 100, suffix: "+", label: "Projects Delivered" },
  { value: 50, suffix: "+", label: "Global Clients" },
  { value: 99, suffix: "%", label: "Client Satisfaction" },
  { value: 24, suffix: "/7", label: "Remote Support" },
] as const;

export const SERVICES = [
  {
    slug: "ai-solutions",
    icon: "Bot",
    title: "AI Solutions & Automation",
    summary:
      "Intelligent agents and automations that work alongside your team.",
    features: [
      "AI Agents",
      "Workflow Automation",
      "GPT Integrations",
      "AI Assistants",
    ],
  },
  {
    slug: "web-development",
    icon: "Code2",
    title: "Full Stack Web Development",
    summary: "Production-grade web apps built on a modern JavaScript stack.",
    features: ["Next.js", "React", "Node.js", "MERN Stack"],
  },
  {
    slug: "mobile-development",
    icon: "Smartphone",
    title: "Mobile App Development",
    summary: "Native and cross-platform apps that feel fast and polished.",
    features: ["Android", "iOS", "React Native", "Flutter"],
  },
  {
    slug: "saas-development",
    icon: "Layers",
    title: "SaaS Development",
    summary: "Multi-tenant platforms engineered to scale with your business.",
    features: ["Multi-Tenant Systems", "Subscription Platforms", "CRM", "ERP"],
  },
  {
    slug: "backend-development",
    icon: "Server",
    title: "Backend Development",
    summary: "Reliable APIs and services that power your products.",
    features: ["APIs", "Microservices", "Authentication", "Databases"],
  },
  {
    slug: "seo-marketing",
    icon: "TrendingUp",
    title: "SEO & Digital Marketing",
    summary: "Data-driven growth across search and paid channels.",
    features: ["Technical SEO", "On-Page SEO", "Google Ads", "Facebook Ads"],
  },
  {
    slug: "fiverr-seo",
    icon: "Search",
    title: "Fiverr SEO & Gig Optimization",
    summary: "Rank higher and convert more on the Fiverr marketplace.",
    features: [
      "Profile Optimization",
      "Gig Ranking",
      "Keyword Research",
      "Conversion Optimization",
    ],
  },
  {
    slug: "cyber-security",
    icon: "ShieldCheck",
    title: "Cyber Security Solutions",
    summary: "Protect your products with proactive, layered security.",
    features: ["Security Audits", "Pen Testing", "Secure Architecture"],
  },
] as const;

export const WHY_US = [
  {
    icon: "Users",
    title: "Experienced Development Team",
    desc: "A skilled team of Full-Stack Developers, UI/UX Designers, and Software Engineers with hands-on industry experience.",
  },
  {
    icon: "Cpu",
    title: "Advanced Technologies",
    desc: "MERN Stack, Java, Python, C#, SQL, MongoDB, AI, and modern Cloud Infrastructure.",
  },
  {
    icon: "BadgeCheck",
    title: "Guaranteed Quality",
    desc: "Clean code, optimized performance, reliability, and scalability in every delivery.",
  },
  {
    icon: "Workflow",
    title: "Agile Workflow",
    desc: "Transparent communication and rapid, iterative development cycles.",
  },
] as const;

export const TECH_GROUPS = [
  { group: "Frontend", items: ["React", "Next.js", "Tailwind"] },
  { group: "Backend", items: ["Node.js", "Express"] },
  { group: "Database", items: ["MongoDB", "MySQL", "PostgreSQL"] },
  { group: "Languages", items: ["Java", "Python", "C#", "C++", "JavaScript"] },
  { group: "Cloud", items: ["AWS", "Azure", "Vercel"] },
  { group: "AI", items: ["OpenAI", "LangChain", "Vector DBs"] },
] as const;

export const SAAS_PRODUCTS = [
  {
    icon: "Boxes",
    title: "ERP Systems",
    tagline: "Inventory, HR, Finance",
    features: ["Inventory control", "HR & payroll", "Finance & reporting"],
    benefit: "Unify operations in one platform.",
  },
  {
    icon: "Contact",
    title: "CRM Software",
    tagline: "Customer Management",
    features: ["Lead pipelines", "Deal tracking", "Email automation"],
    benefit: "Close more deals with less effort.",
  },
  {
    icon: "GraduationCap",
    title: "School Management",
    tagline: "Students, Attendance",
    features: ["Student records", "Attendance", "Fee management"],
    benefit: "Run your institution with clarity.",
  },
  {
    icon: "HeartPulse",
    title: "Hospital Management",
    tagline: "Patients & Billing",
    features: ["Patient records", "Appointments", "Billing"],
    benefit: "Better care, simpler operations.",
  },
  {
    icon: "ShoppingCart",
    title: "POS Systems",
    tagline: "Retail Management",
    features: ["Fast checkout", "Stock sync", "Sales analytics"],
    benefit: "Sell faster across locations.",
  },
  {
    icon: "Building2",
    title: "Property Management",
    tagline: "Real Estate",
    features: ["Listings", "Tenant portal", "Maintenance"],
    benefit: "Manage portfolios effortlessly.",
  },
  {
    icon: "Truck",
    title: "Logistics Management",
    tagline: "Fleet Tracking",
    features: ["Live tracking", "Route planning", "Delivery proof"],
    benefit: "Deliver on time, every time.",
  },
  {
    icon: "Sparkles",
    title: "AI Business Assistants",
    tagline: "Automation & Analytics",
    features: ["Smart insights", "Task automation", "Natural language"],
    benefit: "Let AI handle the busywork.",
  },
 
] as const;

export const PORTFOLIO = [
  { title: "ERP Solution", category: "Enterprise Software", span: "lg" },
  {
    title: "AI Customer Support Platform",
    category: "AI Solutions",
    span: "md",
  },
  { title: "E-Commerce Marketplace", category: "Web Platform", span: "md" },
  { title: "Hospital Management System", category: "SaaS Product", span: "md" },
  { title: "Learning Management System", category: "EdTech", span: "md" },
  { title: "SaaS CRM", category: "SaaS Product", span: "lg" },
  { title: "Mobile Banking App", category: "FinTech", span: "md" },
  { title: "Real Estate Portal", category: "Web Platform", span: "md" },
] as const;

export const CASE_STUDIES = [
  {
    slug: "retail-erp",
    title: "Scaling a Retail Chain with a Custom ERP",
    client: "NorthLine Retail",
    industry: "Retail",
    problem:
      "Disconnected spreadsheets and legacy tools created inventory blind spots across 40+ stores, leading to stockouts and lost revenue.",
    solution:
      "We built a unified multi-tenant ERP with real-time inventory sync, automated purchasing, and finance dashboards.",
    results:
      "Inventory accuracy and faster month-end close transformed daily operations.",
    metrics: [
      { label: "Inventory accuracy", before: 71, after: 98, unit: "%" },
      { label: "Order processing time", before: 100, after: 38, unit: "%" },
      { label: "Annual savings", before: 0, after: 240, unit: "k" },
    ],
  },
  {
    slug: "ai-support",
    title: "Cutting Support Costs with an AI Assistant",
    client: "Helpwave SaaS",
    industry: "Software",
    problem:
      "A growing support queue meant slow response times and rising headcount costs as the customer base doubled.",
    solution:
      "We deployed an AI support agent integrated with their knowledge base and ticketing system, with human handoff for edge cases.",
    results:
      "Most tickets resolved instantly while satisfaction scores climbed.",
    metrics: [
      { label: "Tickets auto-resolved", before: 0, after: 64, unit: "%" },
      { label: "First response time", before: 100, after: 12, unit: "%" },
      { label: "CSAT score", before: 82, after: 95, unit: "%" },
    ],
  },
  {
    slug: "fintech-app",
    title: "Launching a Mobile Banking App",
    client: "PayBridge",
    industry: "FinTech",
    problem:
      "A fintech startup needed a secure, compliant mobile banking experience to launch in under two quarters.",
    solution:
      "We delivered native-quality React Native apps with biometric auth, real-time transactions, and a hardened backend.",
    results: "A fast, secure launch that earned strong early adoption.",
    metrics: [
      { label: "Onboarding completion", before: 0, after: 87, unit: "%" },
      { label: "App store rating", before: 0, after: 48, unit: "/5" },
      { label: "Active users (mo 3)", before: 0, after: 32, unit: "k" },
    ],
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Harry Robin",
    role: "Spain",
    rating: 5,
    quote:
      "Great experience! The seller designed a professional and responsive WordPress website exactly as I wanted. Highly recommended for web development projects!.",
  },
  {
    name: "Faseeh Khan",
    role: "Islamabad,Pakistan",
    rating: 5,
    quote:
      "As Faseeh, I’m really impressed with the work delivered on the Smart City AI project. The developer showed strong technical skills and built a clean, scalable solution that aligns well with real-world urban needs..",
  },
  {
    name: "Faisal PIAIC",
    role: "Islamabad,Pakistan",
    rating: 5,
    quote:
      "I’m highly satisfied with the experience working with Sitar Traders. Their team is professional, responsive, and delivers consistent quality in every interaction. The process was smooth from start to finish, with clear communication and timely execution.",
  },
  {
    name: "Sofia Mendez",
    role: "CEO, BrightLearn",
    rating: 5,
    quote:
      "From design to deployment, the polish was outstanding. Our LMS handles thousands of students without a hitch.",
  },
] as const;

export const PRICING = {
  web: {
    title: "Web Development",
    plans: [
      {
        name: "Starter",
        price: "$199",
        period: "",
        features: ["5 Pages", "Responsive Design", "Contact Form", "Basic SEO"],
        popular: false,
      },
      {
        name: "Business",
        price: "$499",
        period: "",
        features: ["15 Pages", "CMS", "Blog", "Advanced SEO"],
        popular: true,
      },
      {
        name: "Enterprise",
        price: "Custom",
        period: "",
        features: [
          "Unlimited Pages",
          "Custom Features",
          "API Integrations",
          "Priority Support",
        ],
        popular: false,
      },
    ],
  },
  seo: {
    title: "SEO",
    plans: [
      {
        name: "Starter",
        price: "$199",
        period: "/mo",
        features: ["Keyword research", "On-page SEO", "Monthly report"],
        popular: false,
      },
      {
        name: "Business",
        price: "$249",
        period: "/mo",
        features: ["Technical SEO", "Content strategy", "Link building"],
        popular: true,
      },
      {
        name: "Enterprise",
        price: "$449",
        period: "/mo",
        features: [
          "Full SEO program",
          "Dedicated strategist",
          "Weekly reports",
        ],
        popular: false,
      },
    ],
  },
  ai: {
    title: "AI Automation",
    plans: [
      {
        name: "Starter",
        price: "$349",
        period: "",
        features: ["1 Workflow", "GPT integration", "Basic dashboard"],
        popular: false,
      },
      {
        name: "Business",
        price: "$799",
        period: "",
        features: ["5 Workflows", "Custom AI agent", "Analytics"],
        popular: true,
      },
      {
        name: "Enterprise",
        price: "Custom",
        period: "",
        features: ["Unlimited workflows", "Bespoke models", "SLA support"],
        popular: false,
      },
    ],
  },
  saas: {
    title: "SaaS Development",
    plans: [
      {
        name: "Starter MVP",
        price: "$500",
        period: "",
        features: ["Core MVP", "Auth & billing", "Single tenant"],
        popular: false,
      },
      {
        name: "Growth",
        price: "$1000",
        period: "",
        features: ["Multi-tenant", "Admin dashboard", "Integrations"],
        popular: true,
      },
      {
        name: "Enterprise",
        price: "Custom",
        period: "",
        features: ["Custom architecture", "Scaling & SRE", "Dedicated team"],
        popular: false,
      },
    ],
  },
} as const;

export const SERVICE_OPTIONS = [
  "AI Solutions & Automation",
  "Full Stack Web Development",
  "Mobile App Development",
  "SaaS Development",
  "Backend Development",
  "SEO & Digital Marketing",
  "Fiverr SEO & Gig Optimization",
  "Cyber Security Solutions",
  "Other",
] as const;

export const BUDGET_OPTIONS = [
  "Under $1,000",
  "$1,000 - $5,000",
  "$5,000 - $15,000",
  "$15,000 - $50,000",
  "$50,000+",
] as const;

export const BLOG_CATEGORIES = [
  "AI",
  "SaaS",
  "SEO",
  "Web Development",
  "Mobile Apps",
  "Business Growth",
] as const;

// export type BlogPost = {
//   slug: string
//   title: string
//   excerpt: string
//   category: (typeof BLOG_CATEGORIES)[number]
//   date: string
//   readTime: string
//   tags: string[]
//   featured?: boolean
// }

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: (typeof BLOG_CATEGORIES)[number];
  date: string;
  readTime: string;
  tags: string[];
  featured?: boolean;
};
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "ai-agents-for-business",
    title: "How AI Agents Are Reshaping Modern Business Operations",
    excerpt:
      "From customer support to internal workflows, AI agents are quietly becoming the most valuable members of high-performing teams.",
    content: `
Artificial Intelligence is transforming the way companies operate.

AI agents can automate customer support, lead qualification, content generation, scheduling, and internal workflows.

Benefits include:

• Faster response times

• Reduced operational costs

• Increased productivity

• Better customer experiences

Businesses adopting AI today will gain a significant competitive advantage tomorrow.
`,
    image: "/blog/ai.png",
    category: "AI",
    date: "May 28, 2026",
    readTime: "6 min read",
    tags: ["AI Agents", "Automation", "GPT"],
    featured: true,
  },

  {
    slug: "building-multi-tenant-saas",
    title: "Building Multi-Tenant SaaS: Architecture That Scales",
    excerpt:
      "A practical guide to designing multi-tenant systems that stay fast, secure, and maintainable.",
    content: `
Multi-tenant SaaS architecture allows multiple customers to share the same infrastructure.

Key benefits:

• Lower costs

• Easier maintenance

• Better scalability

Design considerations:

• Data isolation

• Security

• Performance optimization

A properly designed SaaS platform can scale to thousands of customers efficiently.
`,
    image: "/blog/saas.png",
    category: "SaaS",
    date: "May 20, 2026",
    readTime: "9 min read",
    tags: ["SaaS", "Architecture", "Scaling"],
    featured: true,
  },

  {
    slug: "technical-seo-checklist",
    title: "The Technical SEO Checklist Every Founder Should Know",
    excerpt:
      "Core Web Vitals, crawlability, structured data, and the technical foundations that move rankings.",
    content: `
Technical SEO forms the foundation of every successful website.

Checklist:

• Fast loading pages

• Mobile responsiveness

• Structured data

• XML sitemap

• Proper indexing

Strong technical SEO improves rankings and user experience.
`,
    image: "/blog/default.png",
    category: "SEO",
    date: "May 12, 2026",
    readTime: "7 min read",
    tags: ["SEO", "Performance", "Core Web Vitals"],
  },
];
// export const BLOG_POSTS: BlogPost[] = [
//   {
//     slug: "ai-agents-for-business",
//     title: "How AI Agents Are Reshaping Modern Business Operations",
//     excerpt:
//       "From customer support to internal workflows, AI agents are quietly becoming the most valuable members of high-performing teams.",
//     category: "AI",
//     date: "May 28, 2026",
//     readTime: "6 min read",
//     tags: ["AI Agents", "Automation", "GPT"],
//     featured: true,
//   },
//   {
//     slug: "building-multi-tenant-saas",
//     title: "Building Multi-Tenant SaaS: Architecture That Scales",
//     excerpt:
//       "A practical guide to designing multi-tenant systems that stay fast, secure, and maintainable as you add thousands of customers.",
//     category: "SaaS",
//     date: "May 20, 2026",
//     readTime: "9 min read",
//     tags: ["SaaS", "Architecture", "Scaling"],
//     featured: true,
//   },
//   {
//     slug: "technical-seo-checklist",
//     title: "The Technical SEO Checklist Every Founder Should Know",
//     excerpt:
//       "Core Web Vitals, crawlability, structured data, and the technical foundations that move rankings.",
//     category: "SEO",
//     date: "May 12, 2026",
//     readTime: "7 min read",
//     tags: ["SEO", "Performance", "Core Web Vitals"],
//   },
//   {
//     slug: "nextjs-app-router-guide",
//     title: "Shipping Faster with the Next.js App Router",
//     excerpt:
//       "Server components, streaming, and caching strategies that make modern web apps feel instant.",
//     category: "Web Development",
//     date: "May 5, 2026",
//     readTime: "8 min read",
//     tags: ["Next.js", "React", "Performance"],
//   },
//   {
//     slug: "react-native-vs-flutter",
//     title: "React Native vs Flutter in 2026: What We Recommend",
//     excerpt:
//       "An honest comparison from a team that ships production apps on both frameworks every quarter.",
//     category: "Mobile Apps",
//     date: "Apr 26, 2026",
//     readTime: "6 min read",
//     tags: ["React Native", "Flutter", "Mobile"],
//   },
//   {
//     slug: "scaling-startup-tech",
//     title: "Scaling Your Startup's Tech Without Burning Cash",
//     excerpt:
//       "Pragmatic engineering decisions that keep your runway healthy while you grow.",
//     category: "Business Growth",
//     date: "Apr 18, 2026",
//     readTime: "5 min read",
//     tags: ["Startups", "Strategy", "Cloud"],
//   },
// ]

export const FAQS = [
  {
    q: "How much does it cost to build a website?",
    a: "Our website packages start at $499 for a 5-page responsive site and scale up to custom enterprise builds. Final pricing depends on the number of pages, features, integrations, and design complexity. We provide a detailed quote after a free consultation.",
  },
  {
    q: "How long does a typical project take?",
    a: "A standard marketing website takes 2-4 weeks, while complex SaaS products and enterprise platforms typically run 8-16 weeks. We share a clear timeline with milestones before we start.",
  },
  {
    q: "Do you offer SEO services?",
    a: "Yes. We provide technical SEO, on-page optimization, content strategy, and paid advertising on Google and Facebook. SEO retainers start at $149/month.",
  },
  {
    q: "Can you build a custom SaaS product for my business?",
    a: "Absolutely. We specialize in multi-tenant SaaS, subscription billing, CRMs, ERPs, and more. We can start with an MVP and scale into a full platform.",
  },
  {
    q: "Do you integrate AI into existing applications?",
    a: "Yes. We build AI agents, GPT integrations, workflow automation, and AI assistants that connect to your existing tools and data.",
  },
  {
    q: "What technologies do you work with?",
    a: "We work with React, Next.js, Node.js, the MERN stack, Java, Python, C#, SQL, MongoDB, and major cloud providers including AWS, Azure, and Vercel.",
  },
  {
    q: "Do you provide ongoing support and maintenance?",
    a: "Yes. We offer flexible support and maintenance plans covering updates, monitoring, bug fixes, and feature enhancements.",
  },
  {
    q: "Do you work with startups?",
    a: "Definitely. We love helping startups move from idea to launch quickly with MVPs that are built to scale.",
  },
  {
    q: "Can you optimize my Fiverr gigs?",
    a: "Yes. We offer Fiverr profile optimization, gig ranking, keyword research, and conversion optimization to help you win more orders.",
  },
  {
    q: "How do you handle project communication?",
    a: "We follow an agile workflow with transparent communication, regular updates, and shared project boards so you always know the status.",
  },
  {
    q: "Do you sign NDAs?",
    a: "Yes. We're happy to sign an NDA before discussing the details of your project.",
  },
  {
    q: "Who owns the code once the project is complete?",
    a: "You do. Upon final payment, you receive full ownership of the source code and all related assets.",
  },
  {
    q: "Do you offer mobile app development?",
    a: "Yes, for both Android and iOS using React Native and Flutter, as well as fully native builds when required.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Of course. We can refresh your design, improve performance, and modernize your stack while preserving your content and SEO.",
  },
  {
    q: "What is your payment structure?",
    a: "Typically we work with a milestone-based structure: an initial deposit, payments at key milestones, and a final payment on delivery.",
  },
  {
    q: "Do you provide cyber security services?",
    a: "Yes. We offer security audits, penetration testing, and secure architecture reviews to protect your applications.",
  },
  {
    q: "Can you scale my application as it grows?",
    a: "Yes. We design with scalability in mind and can re-architect, optimize, and add cloud infrastructure as your user base grows.",
  },
  {
    q: "Do you offer free consultations?",
    a: "Yes. Book a free consultation and we'll discuss your goals, scope, and the best approach for your budget.",
  },
  {
    q: "Which industries do you serve?",
    a: "We work across retail, healthcare, education, fintech, real estate, logistics, and software, among others.",
  },
  {
    q: "How do I get started?",
    a: "Reach out through our contact form or WhatsApp. We'll schedule a free consultation, understand your needs, and send a tailored proposal.",
  },
];

export const CAREERS = [
  {
    title: "Senior Full-Stack Engineer",
    type: "Full-time",
    location: "Remote",
    department: "Engineering",
  },
  {
    title: "AI / ML Engineer",
    type: "Full-time",
    location: "Remote",
    department: "AI",
  },
  {
    title: "Mobile Developer (React Native)",
    type: "Full-time",
    location: "Remote",
    department: "Engineering",
  },
  {
    title: "UI/UX Designer",
    type: "Full-time",
    location: "Remote",
    department: "Design",
  },
  {
    title: "SEO Specialist",
    type: "Contract",
    location: "Remote",
    department: "Marketing",
  },
  {
    title: "DevOps Engineer",
    type: "Full-time",
    location: "Remote",
    department: "Infrastructure",
  },
];

export const VALUES = [
  {
    icon: "Target",
    title: "Outcome-Driven",
    desc: "We measure success by the results we deliver, not the hours we bill.",
  },
  {
    icon: "ShieldCheck",
    title: "Integrity",
    desc: "Transparent communication and honest advice on every project.",
  },
  {
    icon: "Zap",
    title: "Velocity",
    desc: "We move fast with agile cycles without sacrificing quality.",
  },
  {
    icon: "Heart",
    title: "Craftsmanship",
    desc: "Clean, maintainable code and pixel-perfect design as a standard.",
  },
];
