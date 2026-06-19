export interface SiteConfig {
  language: string
  siteTitle: string
  siteDescription: string
}

export interface NavigationLink {
  label: string
  target: string
}

export interface NavigationConfig {
  brandName: string
  links: NavigationLink[]
}

export interface HeroConfig {
  videoPath: string
  eyebrow: string
  titleLine: string
  titleEmphasis: string
  subtitleLine1: string
  subtitleLine2: string
  ctaText: string
  ctaTargetId: string
}

export interface ManifestoConfig {
  sectionLabel: string
  text: string
}

export interface AnatomyPillar {
  label: string
  title: string
  body: string
}

export interface AnatomyConfig {
  sectionLabel: string
  title: string
  pillars: AnatomyPillar[]
}

export interface TierConfig {
  name: string
  price: string
  frequency: string
  journeys: string
  image: string
  description: string
  amenities: string[]
  ctaText: string
  ctaHref: string
}

export interface TiersConfig {
  sectionLabel: string
  title: string
  tiers: TierConfig[]
}

export interface FooterLink {
  label: string
  href: string
}

export interface FooterColumn {
  heading: string
  links: FooterLink[]
}

export interface FooterConfig {
  ageGateText: string
  brandName: string
  brandTaglineLines: string[]
  columns: FooterColumn[]
  copyright: string
}

export const siteConfig: SiteConfig = {
  language: "en",
  siteTitle: "OMEGAELZ Group | Next-Generation Digital Solutions",
  siteDescription: "OMEGAELZ Group is a next-generation digital solutions agency specializing in web development, AI automation, CRM implementation, graphic design, data analytics, and business consultation. We help brands grow, scale, and stand out.",
}

export const navigationConfig: NavigationConfig = {
  brandName: "OMEGAELZ",
  links: [
    { label: "Services", target: "#anatomy" },
    { label: "Packages", target: "#tiers" },
    { label: "Contact", target: "#footer" },
  ],
}

export const heroConfig: HeroConfig = {
  videoPath: "videos/hero.mp4",
  eyebrow: "DIGITAL SOLUTIONS AGENCY",
  titleLine: "OMEGAELZ",
  titleEmphasis: "GROUP",
  subtitleLine1: "We build websites, brands, and digital experiences",
  subtitleLine2: "that make businesses impossible to ignore.",
  ctaText: "Start Your Project",
  ctaTargetId: "#tiers",
}

export const manifestoConfig: ManifestoConfig = {
  sectionLabel: "OUR MANIFESTO",
  text: "We are OMEGAELZ — a next-generation digital agency launched in 2026 to help brands grow, scale, and stand out. We combine creativity, technology, and strategic thinking to deliver impactful digital experiences that drive visibility, efficiency, and growth. From building strong online identities to streamlining operations with AI, we turn ideas into lasting results.",
}

export const anatomyConfig: AnatomyConfig = {
  sectionLabel: "OUR CAPABILITIES",
  title: "Six Pillars of Digital Excellence",
  pillars: [
    {
      label: "01 / 06",
      title: "Web Development",
      body: "We build modern, high-performance websites that look exceptional and function flawlessly. From sleek 4-page starter sites to complex 10+ page enterprise platforms with advanced SEO, e-commerce, and custom integrations — every site is designed to convert visitors into customers.",
    },
    {
      label: "02 / 06",
      title: "AI & Automation",
      body: "We deploy intelligent chatbots, workflow automation, AI sales systems, robotic process automation, and custom AI agents that work 24/7. From basic chatbots to full enterprise AI transformation — we help businesses work smarter, faster, and more efficiently.",
    },
    {
      label: "03 / 06",
      title: "Graphic Design",
      body: "From logos and brand identity packages to marketing materials, social media content, and video production — we create visually engaging content that helps brands stand out and connect with their audience. Every design is crafted to communicate your unique value.",
    },
    {
      label: "04 / 06",
      title: "CRM & Systems",
      body: "We implement and optimize CRM platforms including HubSpot, Salesforce, Zoho, Pipedrive, and Microsoft Dynamics 365. From setup and data migration to integration, training, and ongoing optimization — we ensure your customer relationships are managed with precision.",
    },
    {
      label: "05 / 06",
      title: "Data Analytics",
      body: "We build business intelligence dashboards, implement predictive analytics models, set up Google Analytics 4, create customer data platforms, and automate KPI reporting. Transform raw data into actionable insights that drive smarter business decisions.",
    },
    {
      label: "06 / 06",
      title: "Brand & Strategy",
      body: "We provide business consultation, strategic planning, contract negotiation, vendor management, and comprehensive training workshops. From company registration and business plans to partnership development — we guide businesses at every stage of growth.",
    },
  ],
}

export const tiersConfig: TiersConfig = {
  sectionLabel: "SERVICE PACKAGES",
  title: "Choose Your Growth Path",
  tiers: [
    {
      name: "Starter",
      price: "5,000",
      frequency: "ZAR one-time",
      journeys: "FOR STARTING BUSINESSES",
      image: "images/tier-01.jpg",
      description: "4-page responsive website, basic SEO, .co.za domain, 3 months hosting, contact form, 2-month digital marketing on 1 social platform, Google Business setup, and 2 weeks technical support.",
      amenities: [
        "4 Pages Mobile-Friendly Design",
        "Basic SEO Setup",
        ".co.za Domain + 3 Months Hosting",
        "1 Social Media Platform",
        "2 Weeks Technical Support",
      ],
      ctaText: "Get Started",
      ctaHref: "mailto:info@omegaelz.com?subject=Starter%20Package%20Inquiry",
    },
    {
      name: "Standard",
      price: "4,750",
      frequency: "ZAR one-time",
      journeys: "FOR GROWING BUSINESSES",
      image: "images/tier-02.jpg",
      description: "8-page responsive website with WhatsApp chat, basic SEO optimization, .co.za domain, 6 months hosting, business email, 4-month digital marketing across 2 social platforms with 6 posts/month, Google Business optimization, and 1 month technical support.",
      amenities: [
        "8 Pages + WhatsApp Chat",
        "SEO Optimization",
        ".co.za Domain + 6 Months Hosting + Business Email",
        "2 Social Media Platforms",
        "1 Month Technical Support",
      ],
      ctaText: "Get Started",
      ctaHref: "mailto:info@omegaelz.com?subject=Standard%20Package%20Inquiry",
    },
    {
      name: "Premium",
      price: "7,800",
      frequency: "ZAR one-time",
      journeys: "FOR ESTABLISHED ENTERPRISES",
      image: "images/tier-03.jpg",
      description: "10+ page responsive website with advanced SEO, .co.za domain, 12 months hosting, business email, full website analytics, 6-month digital marketing across 3 social platforms with 8 posts/month, Google Business optimization, monthly marketing reports, and 12 months technical support.",
      amenities: [
        "10+ Pages + WhatsApp Chat + Advanced SEO",
        ".co.za Domain + 12 Months Hosting + Business Email + Analytics",
        "3 Social Media Platforms + Monthly Reports",
        "12 Months Technical Support",
      ],
      ctaText: "Get Started",
      ctaHref: "mailto:info@omegaelz.com?subject=Premium%20Package%20Inquiry",
    },
  ],
}

export const footerConfig: FooterConfig = {
  ageGateText: "Ready to transform your business? Let's build something extraordinary together.",
  brandName: "OMEGAELZ",
  brandTaglineLines: [
    "GROUP",
    "Next-generation digital solutions",
    "+27 70 757 9866",
  ],
  columns: [
    {
      heading: "Services",
      links: [
        { label: "Web Development", href: "#anatomy" },
        { label: "AI & Automation", href: "#anatomy" },
        { label: "Graphic Design", href: "#anatomy" },
        { label: "CRM Systems", href: "#anatomy" },
        { label: "Data Analytics", href: "#anatomy" },
        { label: "Consultation", href: "#anatomy" },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "About", href: "#manifesto" },
        { label: "Careers", href: "#" },
        { label: "Contact", href: "mailto:info@omegaelz.com" },
        { label: "Terms", href: "#" },
      ],
    },
    {
      heading: "Connect",
      links: [
        { label: "LinkedIn", href: "https://linkedin.com" },
        { label: "Twitter/X", href: "https://twitter.com" },
        { label: "Instagram", href: "https://instagram.com" },
        { label: "Dribbble", href: "https://dribbble.com" },
      ],
    },
  ],
  copyright: "\u00A9 2026 OMEGAELZ Group. All rights reserved. Crafted with precision in South Africa.",
}
