export interface ShowcaseItem {
  id: string
  title: string
  shortDescription: string
  fullDescription: string
  tags: string[]
  thumbnail: string
  galleryImages: string[]
  techStack: string[]
  liveLink?: string
  category: "website" | "automation"
}

export const showcaseItems: ShowcaseItem[] = [
  {
    id: "conversion-business-website",
    title: "Conversion-Focused Business Website",
    shortDescription: "A high-converting business website designed to turn visitors into customers with strategic CTAs and optimized user flow.",
    fullDescription: "This business website was built with a singular focus: converting visitors into paying customers. Every element, from the hero section to the footer, is strategically designed to guide users through a conversion funnel. The site features optimized loading speeds, mobile-first responsive design, clear value propositions, and strategically placed call-to-action buttons. The clean, professional aesthetic builds trust while the intuitive navigation keeps users engaged.",
    tags: ["UI", "Business", "Conversion"],
    thumbnail: "/showcase/business-website.jpg",
    galleryImages: ["/showcase/business-website.jpg", "/showcase/business-website-2.jpg"],
    techStack: ["Next.js", "Tailwind CSS", "Framer Motion", "Vercel"],
    liveLink: "#",
    category: "website"
  },
  {
    id: "high-impact-landing-page",
    title: "High-Impact Landing Page",
    shortDescription: "A single-page landing experience optimized for lead generation and maximum conversion rates.",
    fullDescription: "This landing page was designed to capture attention instantly and convert visitors into leads. With a compelling above-the-fold section, social proof elements, and a streamlined form, the page achieves high conversion rates. Performance optimization ensures fast loading times, while the responsive design delivers a seamless experience across all devices.",
    tags: ["Landing Page", "Lead Gen", "UI"],
    thumbnail: "/showcase/landing-page.jpg",
    galleryImages: ["/showcase/landing-page.jpg", "/showcase/landing-page-2.jpg"],
    techStack: ["React", "Tailwind CSS", "TypeScript"],
    liveLink: "#",
    category: "website"
  },
  {
    id: "brand-portfolio-interface",
    title: "Brand-Centric Portfolio Interface",
    shortDescription: "A visually stunning portfolio website that puts the brand front and center with immersive design.",
    fullDescription: "This portfolio interface was crafted to showcase work in the most compelling way possible. The design emphasizes visual hierarchy, allowing projects to speak for themselves while maintaining brand consistency throughout. Smooth animations and micro-interactions create an engaging browsing experience that leaves a lasting impression on visitors.",
    tags: ["Portfolio", "UI", "Branding"],
    thumbnail: "/showcase/portfolio-interface.jpg",
    galleryImages: ["/showcase/portfolio-interface.jpg", "/showcase/portfolio-interface-2.jpg"],
    techStack: ["Next.js", "Framer Motion", "GSAP", "Tailwind CSS"],
    liveLink: "#",
    category: "website"
  },
  {
    id: "service-based-website",
    title: "Service-Based Website Structure",
    shortDescription: "A professional service website with clear service offerings, pricing, and booking capabilities.",
    fullDescription: "Designed for service-based businesses, this website clearly communicates service offerings while making it easy for potential clients to take action. The structure includes detailed service pages, transparent pricing sections, and integrated booking functionality. SEO-friendly architecture ensures the site ranks well for relevant searches.",
    tags: ["Services", "Business", "SEO"],
    thumbnail: "/showcase/service-website.jpg",
    galleryImages: ["/showcase/service-website.jpg", "/showcase/service-website-2.jpg"],
    techStack: ["Next.js", "Tailwind CSS", "Cal.com Integration"],
    liveLink: "#",
    category: "website"
  },
  {
    id: "automated-lead-handling",
    title: "Automated Lead Handling System",
    shortDescription: "An intelligent automation workflow that captures, qualifies, and routes leads automatically.",
    fullDescription: "This automation system transforms how businesses handle incoming leads. When a lead comes in through any channel (website form, email, social media), the system automatically captures the data, enriches it with additional information, scores the lead based on custom criteria, and routes it to the appropriate team member. Notifications are sent instantly, and all interactions are logged for follow-up.",
    tags: ["Automation", "Lead Gen", "n8n"],
    thumbnail: "/showcase/lead-automation.jpg",
    galleryImages: ["/showcase/lead-automation.jpg", "/showcase/lead-automation-2.jpg"],
    techStack: ["n8n", "Webhooks", "API Integration", "Email Automation"],
    liveLink: "#",
    category: "automation"
  },
  {
    id: "follow-up-automation",
    title: "Follow-Up Automation Workflow",
    shortDescription: "A smart follow-up system that nurtures leads with personalized, timed sequences.",
    fullDescription: "Never let a lead go cold again. This automation workflow sends personalized follow-up messages based on user behavior and engagement. The system tracks opens, clicks, and responses to adjust the sequence in real-time. It integrates with CRM systems to maintain a complete picture of each lead's journey.",
    tags: ["Automation", "Email", "CRM"],
    thumbnail: "/showcase/follow-up-system.jpg",
    galleryImages: ["/showcase/follow-up-system.jpg", "/showcase/follow-up-system-2.jpg"],
    techStack: ["n8n", "OpenAI API", "Email APIs", "CRM Integration"],
    liveLink: "#",
    category: "automation"
  },
  {
    id: "business-process-automation",
    title: "Business Process Automation",
    shortDescription: "End-to-end automation of repetitive business processes to save time and reduce errors.",
    fullDescription: "This comprehensive automation solution eliminates manual, repetitive tasks that drain productivity. From data entry and report generation to invoice processing and inventory updates, the system handles it all automatically. Custom triggers and conditions ensure processes run exactly when needed, while error handling and logging provide full visibility into operations.",
    tags: ["Automation", "Workflow", "Productivity"],
    thumbnail: "/showcase/process-automation.jpg",
    galleryImages: ["/showcase/process-automation.jpg", "/showcase/process-automation-2.jpg"],
    techStack: ["n8n", "Python", "APIs", "Database Integration"],
    liveLink: "#",
    category: "automation"
  },
  {
    id: "ai-utility-system",
    title: "Custom AI-Based Utility System",
    shortDescription: "An AI-powered tool that automates complex tasks using GPT and custom logic.",
    fullDescription: "This AI utility system leverages GPT models to automate tasks that traditionally require human judgment. Whether it's content generation, data analysis, customer support responses, or document processing, the system handles complex tasks with high accuracy. Custom prompt engineering ensures outputs match specific requirements and brand voice.",
    tags: ["AI", "GPT", "Automation"],
    thumbnail: "/showcase/ai-utility.jpg",
    galleryImages: ["/showcase/ai-utility.jpg", "/showcase/ai-utility-2.jpg"],
    techStack: ["OpenAI API", "Python", "n8n", "Custom Prompts"],
    liveLink: "#",
    category: "automation"
  }
]

export function getShowcaseById(id: string): ShowcaseItem | undefined {
  return showcaseItems.find(item => item.id === id)
}

export function getShowcaseByCategory(category: "website" | "automation"): ShowcaseItem[] {
  return showcaseItems.filter(item => item.category === category)
}
