
export type ServiceDetail = {
  title: string;
  shortTitle: string;
  eyebrow: string;
  description: string;
  intro: string;
  outcomes: string[];
  capabilities: {
    title: string;
    description: string;
  }[];
  technologies: string[];
  benefits: string[];
  related: string[];
};

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  "ai-solutions": {
    title: "AI Solutions & Automation",
    shortTitle: "AI Solutions",
    eyebrow: "Intelligent Technology",
    description:
      "Build smarter business operations with AI-powered applications, intelligent assistants, and automated workflows.",
    intro:
      "SYFA Digital develops practical AI solutions that help businesses streamline repetitive tasks, improve workflows, and create better digital experiences. From AI assistants to custom integrations, we help turn AI capabilities into useful business tools.",
    outcomes: [
      "Reduce repetitive manual work",
      "Improve operational efficiency",
      "Connect AI with existing applications",
      "Build smarter customer experiences",
    ],
    capabilities: [
      {
        title: "AI Agents",
        description:
          "Develop AI-powered agents that can assist with defined tasks, process information, and support business workflows.",
      },
      {
        title: "Workflow Automation",
        description:
          "Connect business applications and automate repetitive processes using APIs and workflow automation tools.",
      },
      {
        title: "GPT Integrations",
        description:
          "Integrate language models into websites, applications, and internal business systems.",
      },
      {
        title: "AI Assistants",
        description:
          "Create conversational assistants that help users find information and interact with your services.",
      },
    ],
    technologies: [
      "OpenAI",
      "Python",
      "LangChain",
      "REST APIs",
      "n8n",
      "Vector Databases",
    ],
    benefits: [
      "Purpose-built AI functionality",
      "Integration with existing systems",
      "Flexible automation workflows",
      "Scalable application architecture",
    ],
    related: ["web-development", "saas-development", "backend-development"],
  },

  "web-development": {
    title: "Full Stack Web Development",
    shortTitle: "Web Development",
    eyebrow: "Modern Web Experiences",
    description:
      "Create fast, responsive, and scalable websites and web applications tailored to your business requirements.",
    intro:
      "We build modern web experiences that combine attractive interfaces with reliable backend systems. Whether you need a business website, an e-commerce platform, or a custom web application, our focus is on usability, performance, and maintainable code.",
    outcomes: [
      "Deliver responsive user experiences",
      "Build scalable web applications",
      "Improve website performance",
      "Connect frontend and backend systems",
    ],
    capabilities: [
      {
        title: "Business Websites",
        description:
          "Professional websites that communicate your services, build credibility, and help customers contact your business.",
      },
      {
        title: "Custom Web Applications",
        description:
          "Develop web-based platforms around your business processes, users, and operational requirements.",
      },
      {
        title: "E-commerce Development",
        description:
          "Build online stores with product catalogs, shopping experiences, and business-focused functionality.",
      },
      {
        title: "Frontend & Backend",
        description:
          "Develop complete applications with interactive interfaces, APIs, databases, and authentication.",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "PostgreSQL",
    ],
    benefits: [
      "Responsive across devices",
      "Modern and maintainable code",
      "Performance-focused development",
      "Custom functionality and integrations",
    ],
    related: ["backend-development", "saas-development", "seo-marketing"],
  },

  "mobile-development": {
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    eyebrow: "Mobile Experiences",
    description:
      "Build user-friendly Android and iOS applications designed around your product and customer needs.",
    intro:
      "We develop mobile applications that help businesses reach customers through convenient digital experiences. From application interfaces to API integrations, we focus on functionality, usability, and reliable performance.",
    outcomes: [
      "Reach customers on mobile devices",
      "Create intuitive application experiences",
      "Connect applications with backend systems",
      "Support product growth and new features",
    ],
    capabilities: [
      {
        title: "Android Applications",
        description:
          "Develop mobile applications for Android devices with practical features and responsive interfaces.",
      },
      {
        title: "iOS Applications",
        description:
          "Build iOS experiences designed around usability, consistency, and application requirements.",
      },
      {
        title: "Cross-Platform Development",
        description:
          "Develop applications for multiple platforms using shared development technologies.",
      },
      {
        title: "API & Backend Integration",
        description:
          "Connect mobile applications with databases, authentication systems, and backend services.",
      },
    ],
    technologies: [
      "React Native",
      "Flutter",
      "Firebase",
      "Node.js",
      "REST APIs",
    ],
    benefits: [
      "User-focused interfaces",
      "Cross-platform development options",
      "Backend connectivity",
      "Maintainable application structure",
    ],
    related: ["backend-development", "web-development", "saas-development"],
  },

  "saas-development": {
    title: "SaaS Development",
    shortTitle: "SaaS Platforms",
    eyebrow: "Software as a Service",
    description:
      "Turn your business idea into a scalable software platform with user accounts, dashboards, and subscription-ready architecture.",
    intro:
      "We help businesses and founders develop custom SaaS products, from initial MVPs to feature-rich software platforms. Our development approach focuses on a clear product structure, reliable data management, and room for future growth.",
    outcomes: [
      "Launch a structured software product",
      "Support multiple user accounts and roles",
      "Organize business data and workflows",
      "Prepare the platform for future growth",
    ],
    capabilities: [
      {
        title: "SaaS MVP Development",
        description:
          "Build an initial product with essential features to test your concept and gather user feedback.",
      },
      {
        title: "Multi-Tenant Systems",
        description:
          "Create platforms that support multiple organizations with appropriately separated data and access.",
      },
      {
        title: "Subscription Systems",
        description:
          "Integrate subscription plans, billing workflows, and payment services where required.",
      },
      {
        title: "Dashboards & Portals",
        description:
          "Develop user dashboards, administration panels, and portals for managing platform activity.",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "Stripe",
    ],
    benefits: [
      "Product-focused architecture",
      "Flexible user and role management",
      "Organized data workflows",
      "Room for future functionality",
    ],
    related: ["web-development", "backend-development", "ai-solutions"],
  },

  "backend-development": {
    title: "Backend Development",
    shortTitle: "Backend Systems",
    eyebrow: "Reliable Infrastructure",
    description:
      "Build secure and dependable backend systems, APIs, and database architectures for modern applications.",
    intro:
      "A reliable backend is essential to every successful digital product. We develop server-side systems that manage application data, user authentication, business logic, and integrations while keeping maintainability and scalability in mind.",
    outcomes: [
      "Organize application data reliably",
      "Connect applications through APIs",
      "Manage users and permissions",
      "Support frontend and third-party integrations",
    ],
    capabilities: [
      {
        title: "API Development",
        description:
          "Develop structured REST APIs that allow applications and services to exchange information.",
      },
      {
        title: "Database Design",
        description:
          "Design data structures and database relationships around application requirements.",
      },
      {
        title: "Authentication",
        description:
          "Implement user authentication, authorization, and role-based access workflows.",
      },
      {
        title: "Backend Architecture",
        description:
          "Structure server-side applications for maintainability, integration, and future expansion.",
      },
    ],
    technologies: [
      "Node.js",
      "Express.js",
      "Python",
      "FastAPI",
      "MongoDB",
      "PostgreSQL",
    ],
    benefits: [
      "Structured application architecture",
      "Reliable API communication",
      "Organized data management",
      "Maintainable backend services",
    ],
    related: ["web-development", "saas-development", "cyber-security"],
  },

  "seo-marketing": {
    title: "SEO & Digital Marketing",
    shortTitle: "SEO & Marketing",
    eyebrow: "Digital Growth",
    description:
      "Improve your online visibility through technical SEO, content optimization, keyword research, and digital marketing.",
    intro:
      "A strong digital presence helps potential customers discover your business. We focus on improving website search readiness, organizing useful content, and supporting digital marketing activities based on your business goals.",
    outcomes: [
      "Improve website search visibility",
      "Build a stronger technical SEO foundation",
      "Target relevant search queries",
      "Create a more useful website experience",
    ],
    capabilities: [
      {
        title: "Technical SEO",
        description:
          "Review website structure, indexing, crawlability, performance, and technical search requirements.",
      },
      {
        title: "On-Page SEO",
        description:
          "Improve page titles, headings, metadata, internal links, and content organization.",
      },
      {
        title: "Keyword & Content Research",
        description:
          "Identify relevant search topics and plan useful content around customer search intent.",
      },
      {
        title: "Digital Advertising",
        description:
          "Support paid campaign planning and optimization across relevant advertising platforms.",
      },
    ],
    technologies: [
      "Google Search Console",
      "Google Analytics",
      "Google Ads",
      "Google Business Profile",
      "SEO Tools",
    ],
    benefits: [
      "Search-focused website structure",
      "Relevant keyword targeting",
      "Improved content organization",
      "Measurable optimization activities",
    ],
    related: ["fiverr-seo", "web-development", "ai-solutions"],
  },

  "fiverr-seo": {
    title: "Fiverr SEO & Gig Optimization",
    shortTitle: "Fiverr SEO",
    eyebrow: "Marketplace Optimization",
    description:
      "Improve your Fiverr profile and gig presentation with relevant keywords, clear content, and conversion-focused optimization.",
    intro:
      "A well-organized Fiverr profile and gig can help potential buyers understand your services. We focus on marketplace presentation, keyword relevance, and clear service descriptions to help you build a stronger presence.",
    outcomes: [
      "Present your services more clearly",
      "Target relevant marketplace keywords",
      "Improve gig content and structure",
      "Create a more convincing buyer experience",
    ],
    capabilities: [
      {
        title: "Profile Optimization",
        description:
          "Improve profile descriptions, service positioning, and presentation of your professional skills.",
      },
      {
        title: "Gig Content Optimization",
        description:
          "Improve gig titles, descriptions, FAQs, and service information for clarity and relevance.",
      },
      {
        title: "Keyword Research",
        description:
          "Research relevant Fiverr search terms and identify opportunities for more focused gig content.",
      },
      {
        title: "Conversion Optimization",
        description:
          "Improve gig presentation, service packages, and calls to action to make buying decisions easier.",
      },
    ],
    technologies: [
      "Fiverr Search",
      "Keyword Research",
      "Competitor Analysis",
      "Content Optimization",
    ],
    benefits: [
      "Clearer service positioning",
      "Relevant keyword usage",
      "Improved gig presentation",
      "Buyer-focused content",
    ],
    related: ["seo-marketing", "web-development", "ai-solutions"],
  },

  "cyber-security": {
    title: "Cyber Security Solutions",
    shortTitle: "Cyber Security",
    eyebrow: "Security & Protection",
    description:
      "Strengthen application security through structured reviews, secure development practices, and practical recommendations.",
    intro:
      "Security should be considered throughout the software development lifecycle. We help identify common application security weaknesses and improve development practices with a focus on protecting systems, data, and user access.",
    outcomes: [
      "Identify potential security weaknesses",
      "Improve application security practices",
      "Review access and authentication workflows",
      "Strengthen secure application architecture",
    ],
    capabilities: [
      {
        title: "Security Audits",
        description:
          "Review application configurations, common vulnerabilities, and security-related implementation practices.",
      },
      {
        title: "Authorized Penetration Testing",
        description:
          "Assess agreed systems within an explicitly authorized scope to identify potential security issues.",
      },
      {
        title: "Secure Architecture",
        description:
          "Review application architecture and recommend improvements to data handling and access control.",
      },
      {
        title: "Security Recommendations",
        description:
          "Provide practical findings and recommendations to help prioritize remediation work.",
      },
    ],
    technologies: [
      "OWASP",
      "Application Security",
      "Access Control",
      "Secure APIs",
      "HTTPS",
    ],
    benefits: [
      "Security-aware development",
      "Structured review process",
      "Practical remediation guidance",
      "Better access management",
    ],
    related: ["backend-development", "web-development", "saas-development"],
  },

  "erp-development": {
    title: "Custom ERP Development",
    shortTitle: "ERP Systems",
    eyebrow: "Business Management Software",
    description:
      "Bring business operations together with custom ERP software for inventory, sales, purchasing, finance, and administration.",
    intro:
      "Every business has its own operational requirements. We develop custom ERP solutions that help organize business information and workflows in one system. From inventory tracking to reporting and administration, the platform can be planned around your organization's processes.",
    outcomes: [
      "Centralize business information",
      "Organize inventory and sales workflows",
      "Improve operational visibility",
      "Support informed business decisions",
    ],
    capabilities: [
      {
        title: "Inventory Management",
        description:
          "Manage products, stock levels, warehouses, and inventory-related workflows.",
      },
      {
        title: "Sales & Purchasing",
        description:
          "Organize customer orders, supplier records, purchasing activities, and sales processes.",
      },
      {
        title: "Finance & Reporting",
        description:
          "Structure financial records and generate useful operational reports based on system data.",
      },
      {
        title: "Staff & Administration",
        description:
          "Manage staff accounts, permissions, and administrative workflows from a centralized platform.",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "REST APIs",
    ],
    benefits: [
      "Business-specific workflows",
      "Centralized operational data",
      "Role-based access options",
      "Flexible reporting capabilities",
    ],
    related: ["saas-development", "backend-development", "web-development"],
  },
};

export const SERVICE_PROCESS = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We understand your business, goals, users, and project requirements.",
  },
  {
    number: "02",
    title: "Planning",
    description:
      "We define the project scope, technical direction, and development roadmap.",
  },
  {
    number: "03",
    title: "Development",
    description:
      "We build and refine the solution through implementation and testing.",
  },
  {
    number: "04",
    title: "Launch & Support",
    description:
      "We prepare the solution for launch and discuss ongoing improvements and support.",
  },
] as const;





// export type ServiceDetail = {
//   title: string;
//   shortTitle: string;
//   eyebrow: string;
//   description: string;
//   intro: string;
//   outcomes: string[];
//   capabilities: { title: string; description: string }[];
//   technologies: string[];
//   benefits: string[];
//   related: string[];
// };

// export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
//   "ai-solutions": {
//     title: "AI Solutions & Automation",
//     shortTitle: "AI Solutions",
//     eyebrow: "Intelligent Business Solutions",
//     description:
//       "Build smarter business operations with AI agents, intelligent assistants and workflow automation.",
//     intro:
//       "We help businesses put artificial intelligence to practical use. From connecting AI to existing applications to automating repetitive workflows, we design solutions around real business processes.",
//     outcomes: [
//       "Reduce repetitive manual work",
//       "Improve customer response workflows",
//       "Connect AI with existing business tools",
//       "Make information easier to access and use",
//     ],
//     capabilities: [
//       {
//         title: "AI Agents",
//         description:
//           "Create task-oriented AI agents that can assist with defined business workflows and connected tools.",
//       },
//       {
//         title: "Workflow Automation",
//         description:
//           "Connect applications and automate repetitive tasks, notifications and operational processes.",
//       },
//       {
//         title: "GPT Integrations",
//         description:
//           "Integrate language models into websites, applications and internal business systems.",
//       },
//       {
//         title: "AI Assistants",
//         description:
//           "Build conversational assistants that help users find information and complete supported tasks.",
//       },
//     ],
//     technologies: ["OpenAI", "Python", "LangChain", "APIs", "n8n", "Vector Databases"],
//     benefits: [
//       "Solutions designed around your actual workflows",
//       "Integration with existing systems where supported",
//       "Scalable architecture for future improvements",
//       "Clear handover and implementation guidance",
//     ],
//     related: ["web-development", "saas-development", "backend-development"],
//   },

//   "web-development": {
//     title: "Full Stack Web Development",
//     shortTitle: "Web Development",
//     eyebrow: "Websites & Web Applications",
//     description:
//       "Launch fast, responsive and scalable web experiences built around your business goals.",
//     intro:
//       "From professional business websites to complex web applications, we develop complete digital experiences with thoughtful interfaces, reliable backend systems and maintainable code.",
//     outcomes: [
//       "Deliver a professional online presence",
//       "Create smooth experiences across devices",
//       "Connect websites with business systems",
//       "Build a foundation for future growth",
//     ],
//     capabilities: [
//       {
//         title: "Business Websites",
//         description:
//           "Modern, responsive websites designed to communicate your services and convert visitors into enquiries.",
//       },
//       {
//         title: "Custom Web Applications",
//         description:
//           "Interactive applications with user accounts, dashboards, forms and business-specific functionality.",
//       },
//       {
//         title: "E-commerce Development",
//         description:
//           "Online stores with product catalogues, shopping experiences and integrations suited to your requirements.",
//       },
//       {
//         title: "Frontend & Backend",
//         description:
//           "Complete application development, from polished user interfaces to APIs and database integration.",
//       },
//     ],
//     technologies: ["Next.js", "React", "TypeScript", "Node.js", "MongoDB", "PostgreSQL"],
//     benefits: [
//       "Responsive and accessible interfaces",
//       "Maintainable application architecture",
//       "Performance-conscious development",
//       "Integration-ready solutions",
//     ],
//     related: ["backend-development", "saas-development", "seo-marketing"],
//   },

//   "mobile-development": {
//     title: "Mobile App Development",
//     shortTitle: "Mobile Apps",
//     eyebrow: "Android & iOS Applications",
//     description:
//       "Turn your product idea into a polished mobile application for Android and iOS users.",
//     intro:
//       "We build mobile experiences that make your services accessible on the go. Whether you need a customer-facing application or an internal business tool, we focus on usability, performance and reliable integrations.",
//     outcomes: [
//       "Reach customers on mobile devices",
//       "Make important services accessible anywhere",
//       "Connect apps with existing backend systems",
//       "Create consistent experiences across platforms",
//     ],
//     capabilities: [
//       {
//         title: "Android Applications",
//         description:
//           "Develop Android applications tailored to your product, users and business requirements.",
//       },
//       {
//         title: "iOS Applications",
//         description:
//           "Build iOS experiences with intuitive navigation and platform-conscious design.",
//       },
//       {
//         title: "Cross-Platform Apps",
//         description:
//           "Use cross-platform technologies to support multiple mobile platforms from a shared codebase.",
//       },
//       {
//         title: "API & Backend Integration",
//         description:
//           "Connect mobile applications to authentication, databases and other application services.",
//       },
//     ],
//     technologies: ["React Native", "Flutter", "Firebase", "Node.js", "REST APIs"],
//     benefits: [
//       "User-focused mobile interfaces",
//       "Consistent cross-platform experiences",
//       "Secure API communication",
//       "Architecture that can evolve with your product",
//     ],
//     related: ["backend-development", "web-development", "saas-development"],
//   },

//   "saas-development": {
//     title: "SaaS Development",
//     shortTitle: "SaaS Development",
//     eyebrow: "Software as a Service",
//     description:
//       "Build subscription-based software products with the architecture and features your business needs.",
//     intro:
//       "We help turn software ideas into usable SaaS products. From an initial MVP to more advanced platforms, we plan the application structure, user experience and core functionality around your product goals.",
//     outcomes: [
//       "Turn an idea into a working software product",
//       "Organize users and account permissions",
//       "Support subscription-based business models",
//       "Prepare the product for future expansion",
//     ],
//     capabilities: [
//       {
//         title: "SaaS MVP Development",
//         description:
//           "Build an initial product with the essential features needed to test and validate your idea.",
//       },
//       {
//         title: "Multi-Tenant Platforms",
//         description:
//           "Design systems that support multiple customer organizations with appropriate data separation.",
//       },
//       {
//         title: "Subscription Systems",
//         description:
//           "Implement subscription plans, billing workflows and account-level feature access.",
//       },
//       {
//         title: "Dashboards & Portals",
//         description:
//           "Create customer, staff and administrator dashboards for managing platform activities.",
//       },
//     ],
//     technologies: ["Next.js", "React", "Node.js", "PostgreSQL", "MongoDB", "Stripe"],
//     benefits: [
//       "Product-focused development",
//       "Structured user and permission management",
//       "Scalable application foundations",
//       "Flexible integrations and feature expansion",
//     ],
//     related: ["web-development", "backend-development", "ai-solutions"],
//   },

//   "backend-development": {
//     title: "Backend Development",
//     shortTitle: "Backend Development",
//     eyebrow: "APIs, Databases & Infrastructure",
//     description:
//       "Power your applications with reliable APIs, secure data handling and maintainable backend systems.",
//     intro:
//       "A dependable backend is essential to every serious digital product. We develop server-side systems that manage application logic, connect services and provide structured access to your data.",
//     outcomes: [
//       "Connect applications through reliable APIs",
//       "Organize and manage application data",
//       "Implement authentication and permissions",
//       "Build a foundation for application growth",
//     ],
//     capabilities: [
//       {
//         title: "API Development",
//         description:
//           "Create REST APIs and application services for websites, mobile apps and third-party integrations.",
//       },
//       {
//         title: "Database Design",
//         description:
//           "Structure data models and database relationships around application requirements.",
//       },
//       {
//         title: "Authentication",
//         description:
//           "Implement user authentication, authorization and role-based access controls.",
//       },
//       {
//         title: "Backend Architecture",
//         description:
//           "Organize application services for maintainability, integration and future development.",
//       },
//     ],
//     technologies: ["Node.js", "Express", "Python", "FastAPI", "MongoDB", "PostgreSQL"],
//     benefits: [
//       "Structured and maintainable code",
//       "Careful handling of application data",
//       "Integration with frontend and mobile systems",
//       "Architecture planned around your requirements",
//     ],
//     related: ["web-development", "saas-development", "cyber-security"],
//   },

//   "seo-marketing": {
//     title: "SEO & Digital Marketing",
//     shortTitle: "SEO & Marketing",
//     eyebrow: "Search Visibility & Digital Growth",
//     description:
//       "Improve your online visibility with technical SEO, content optimization and digital marketing support.",
//     intro:
//       "A strong digital presence helps the right people discover your business. We work on the technical and content foundations of your website, alongside digital marketing activities aligned with your goals.",
//     outcomes: [
//       "Improve website search visibility",
//       "Make important pages easier to discover",
//       "Build a stronger content structure",
//       "Understand website performance through reporting",
//     ],
//     capabilities: [
//       {
//         title: "Technical SEO",
//         description:
//           "Review crawlability, indexing, site structure, page performance and technical SEO issues.",
//       },
//       {
//         title: "On-Page SEO",
//         description:
//           "Improve page titles, headings, content structure, internal links and search relevance.",
//       },
//       {
//         title: "Keyword & Content Research",
//         description:
//           "Identify relevant search topics and plan useful content around your target audience.",
//       },
//       {
//         title: "Digital Advertising",
//         description:
//           "Support campaign planning and optimization for platforms such as Google Ads and Facebook Ads.",
//       },
//     ],
//     technologies: ["Google Search Console", "Google Analytics", "Google Ads", "Google Business Profile"],
//     benefits: [
//       "Work based on website and search data",
//       "Prioritized optimization recommendations",
//       "Clear reporting and progress tracking",
//       "SEO activities aligned with business objectives",
//     ],
//     related: ["fiverr-seo", "web-development", "ai-solutions"],
//   },

//   "fiverr-seo": {
//     title: "Fiverr SEO & Gig Optimization",
//     shortTitle: "Fiverr SEO",
//     eyebrow: "Fiverr Profile & Gig Growth",
//     description:
//       "Improve how your Fiverr profile and gigs present your services to potential buyers.",
//     intro:
//       "Your Fiverr presence should clearly communicate what you offer and why buyers should consider your service. We help improve profile presentation, gig content and keyword relevance while keeping the offer aligned with your actual work.",
//     outcomes: [
//       "Present your services more clearly",
//       "Improve gig titles and descriptions",
//       "Target relevant marketplace search terms",
//       "Make your gig offer easier to understand",
//     ],
//     capabilities: [
//       {
//         title: "Profile Optimization",
//         description:
//           "Improve your profile introduction, service positioning and professional presentation.",
//       },
//       {
//         title: "Gig Content Optimization",
//         description:
//           "Refine gig titles, descriptions, FAQs and package information for clarity and relevance.",
//       },
//       {
//         title: "Keyword Research",
//         description:
//           "Research relevant search phrases for your service category and target buyers.",
//       },
//       {
//         title: "Conversion Optimization",
//         description:
//           "Improve gig images, offer structure and calls to action to help buyers understand your service.",
//       },
//     ],
//     technologies: ["Fiverr Search", "Keyword Research", "Competitor Analysis", "Content Optimization"],
//     benefits: [
//       "Marketplace-focused optimization",
//       "Clearer service positioning",
//       "Relevant keyword targeting",
//       "Practical recommendations without ranking guarantees",
//     ],
//     related: ["seo-marketing", "web-development", "ai-solutions"],
//   },

//   "cyber-security": {
//     title: "Cyber Security Solutions",
//     shortTitle: "Cyber Security",
//     eyebrow: "Application Security & Protection",
//     description:
//       "Strengthen your applications with security reviews, safer architecture and practical risk reduction.",
//     intro:
//       "Security should be considered throughout the development lifecycle. We help review application risks, identify potential weaknesses and improve the way systems handle data, access and integrations.",
//     outcomes: [
//       "Identify potential application weaknesses",
//       "Improve access and permission controls",
//       "Reduce avoidable security risks",
//       "Build security into application architecture",
//     ],
//     capabilities: [
//       {
//         title: "Security Audits",
//         description:
//           "Review application configurations, access controls and common security weaknesses.",
//       },
//       {
//         title: "Authorized Penetration Testing",
//         description:
//           "Assess agreed systems within a clearly defined and authorized testing scope.",
//       },
//       {
//         title: "Secure Architecture",
//         description:
//           "Review application architecture and recommend security-conscious design improvements.",
//       },
//       {
//         title: "Security Recommendations",
//         description:
//           "Provide practical findings and remediation guidance based on the agreed review.",
//       },
//     ],
//     technologies: ["OWASP", "Application Security", "Access Control", "Secure APIs", "HTTPS"],
//     benefits: [
//       "Scope-based security reviews",
//       "Prioritized findings and recommendations",
//       "Security-conscious development practices",
//       "Clear remediation guidance",
//     ],
//     related: ["backend-development", "web-development", "saas-development"],
//   },

//   "erp-development": {
//     title: "Custom ERP Development",
//     shortTitle: "ERP Development",
//     eyebrow: "Enterprise Resource Planning",
//     description:
//       "Bring your business operations together with custom ERP software designed around your workflows.",
//     intro:
//       "A custom ERP can help organize the way your business manages information and daily operations. We develop business systems around your processes, with modules and dashboards suited to your operational requirements.",
//     outcomes: [
//       "Bring business information into a connected system",
//       "Organize daily operational workflows",
//       "Improve visibility across business activities",
//       "Reduce disconnected manual processes",
//     ],
//     capabilities: [
//       {
//         title: "Inventory Management",
//         description:
//           "Manage product records, stock movements and inventory information through a central system.",
//       },
//       {
//         title: "Sales & Purchasing",
//         description:
//           "Organize customer orders, supplier information and purchasing workflows.",
//       },
//       {
//         title: "Finance & Reporting",
//         description:
//           "Structure financial records and operational reports around your business requirements.",
//       },
//       {
//         title: "Staff & Administration",
//         description:
//           "Manage staff information, roles, permissions and administrative workflows.",
//       },
//     ],
//     technologies: ["Next.js", "React", "Node.js", "PostgreSQL", "MongoDB", "REST APIs"],
//     benefits: [
//       "Modules planned around your operations",
//       "Centralized business information",
//       "Role-based access and dashboards",
//       "Room to expand as business requirements change",
//     ],
//     related: ["saas-development", "backend-development", "web-development"],
//   },
// };

// export const SERVICE_PROCESS = [
//   {
//     number: "01",
//     title: "Discovery",
//     description:
//       "We learn about your business, goals, users and project requirements.",
//   },
//   {
//     number: "02",
//     title: "Planning",
//     description:
//       "We define the scope, technical approach, priorities and delivery milestones.",
//   },
//   {
//     number: "03",
//     title: "Development",
//     description:
//       "We build the solution in focused stages and share progress along the way.",
//   },
//   {
//     number: "04",
//     title: "Launch & Support",
//     description:
//       "We prepare the agreed solution for launch and discuss ongoing support needs.",
//   },
// ];
