export interface Skill {
  name: string;
  level?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  responsibilities: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  features: string[];
  techStack: string[];
  category: "all" | "shopify" | "frontend" | "accessibility" | "performance";
  liveUrl: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface Education {
  degree: string;
  institution: string;
  board: string;
}

export interface WhyHireMeItem {
  title: string;
  description: string;
}

export const personalInfo = {
  name: "Javed Saifi",
  title: "Shopify Frontend Developer",
  subTitle: "Building High-Performance Shopify Stores That Drive Sales",
  description: "2+ years of experience building custom Shopify stores with a focus on performance, accessibility, and conversion rate optimization (CRO), helping brands increase sales through seamless user experiences and scalable eCommerce solutions.",
  about: "I'm a Shopify Frontend Developer passionate about creating fast, accessible, and conversion-focused ecommerce experiences. Currently working at Mobikasa Pvt Ltd, where I build custom Shopify features, optimize storefront performance, improve accessibility, and create scalable theme components. I enjoy solving complex frontend challenges using JavaScript, Liquid, and modern web technologies while keeping UX and performance as top priorities.",
  email: "saifijaved648@gmail.com",
  phone: "+91 84330 50733",
  whatsapp: "https://wa.me/918433050733?text=Hi%20Javed",
  linkedin: "https://www.linkedin.com/in/javed-saifi-485a4624b/",
  instagram: "https://www.instagram.com/javed.saifi007/",
  github: "https://github.com/javed-saifi",
  resumeUrl: "https://drive.google.com/file/d/1zEIJUYitOR_q_DUOmIaSlQX1nifAWAq9/view?usp=drive_link",
};

export const stats: Stat[] = [
  { value: 2, suffix: "+", label: "Years Experience", sublabel: "Working with Shopify Plus & themes" },
  { value: 30, suffix: "+", label: "Shopify Store", sublabel: "Built, customized & optimized" },
  { value: 1000, suffix: "+", label: "Bugs Fixed", sublabel: "Core Web Vitals & visual styling corrections" },
  { value: 97, suffix: "+", label: "Lighthouse Score", sublabel: "Consistent page speed standard" },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Shopify",
    skills: [
      "Shopify Liquid",
      "Theme Development",
      "Shopify Plus",
      "Metafields & Metaobjects",
      "Shopify Functions",
      "AJAX Cart & Section Rendering API"
    ],
  },
  {
    title: "Frontend",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js",
      "Responsive Design",
      "Web Components",
      "Pixel Perfection"
    ],
  },
  {
    title: "Performance",
    skills: [
      "Core Web Vitals",
      "Lighthouse",
      "Lazy Loading",
      "CLS Optimization",
      "LCP Optimization",
    ],
  },
  {
    title: "Accessibility",
    skills: [
      "WCAG 2.1/2.2 Compliance",
      "WAI-ARIA Implementation",
      "Keyboard Navigation",
      "Screen Reader Testing",
      "Color Contrast Analysis",
      "WAVE Accessibility",
      "axe DevTools",
      "Lighthouse Accessibility",
      "Agentic Browser Testing"
    ],
  },
  {
    title: "Libraries",
    skills: [
      "Swiper JS",
      "Slick Slider",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    title: "Tools",
    skills: [
      "Git & GitHub",
      "Cursor AI",
      "Antigravity",
      "Figma",
      "Jira",
      "Trello",
      "Monday.com",
      "Shopify CLI"
    ],
  },
];

export const experienceData: Experience[] = [
  {
    role: "Shopify Frontend Developer",
    company: "Mobikasa Pvt Ltd",
    period: "January 2025 – Present",
    responsibilities: [
      "Custom Shopify Theme Development matching layout designs with pixel-perfection.",
      "Accessibility (ADA) Improvements targeting clean WAVE and Lighthouse standards.",
      "Performance optimization focusing on CLS, LCP, and lazy-loading of heavy resources.",
      "Product Page (PDP) & dynamic Collection Page Customization utilizing Section Rendering API.",
      "Custom AJAX Cart Drawer development with shipping progress bars and discount logic.",
      "Judge.me Integration, badge refreshes and dynamic review switching.",
      "Shopify Plus features & Checkout customization testing.",
    ],
  },
];

export const projectsData: Project[] = [
  {
    id: "proj-1",
    title: "Nulo",
    description: "Premium pet food brand storefront built for high performance, custom animations, and automated subscription setups.",
    features: [
      "Liquid theme customizer integration & modular schema designs",
      "Custom AJAX cart drawer with smart product upsell recommendations",
      "Shopify Section Rendering API configuration for product selections",
      "Mobile-responsive optimization scoring 95+ on Google PageSpeed",
    ],
    techStack: ["Shopify Liquid", "JavaScript", "Tailwind CSS", "AJAX Cart API"],
    category: "shopify",
    liveUrl: "https://nulo.com/",
  },
  {
    id: "proj-2",
    title: "Curry & Paxton",
    description: "Bespoke storefront implementation for historic premium British optical and eyewear brand.",
    features: [
      "Custom optical lens selector wizard and prescription file uploads",
      "Dynamic PDP slides and product variant swatch custom layouts",
      "Performance audits optimizing high-resolution imagery rendering",
      "Complex multi-currency setup adjustments for global shipping",
    ],
    techStack: ["Shopify Liquid", "Alpine.js", "Vanilla JS", "Tailwind CSS"],
    category: "frontend",
    liveUrl: "https://www.curryandpaxton.com/",
  },
  {
    id: "proj-3",
    title: "Kizen Skincare",
    description: "A clean, minimalist beauty and skincare brand storefront built with high performance and conversions in mind.",
    features: [
      "Shopify Plus checkout customization and third-party app overrides",
      "Bespoke ingredients badges and product details metafield panels",
      "Custom cart drawer shipping bar calculating threshold benefits",
      "Resource prefetching configurations driving LCP load metrics down",
    ],
    techStack: ["Shopify Liquid", "JavaScript", "Metafields & Metaobjects", "CSS Modules"],
    category: "performance",
    liveUrl: "https://kizenskincare.com/",
  },
  {
    id: "proj-4",
    title: "Perfumania",
    description: "High-volume ecommerce fragrance retail storefront requiring extensive custom features on Shopify Plus.",
    features: [
      "Shopify Plus scripts automation handling complex checkout discount logic",
      "Product collection smart filters overrides supporting deep indexes",
      "Custom gift card and promotion trigger popups integration",
      "Cart drawer upgrades with instant stock levels validation",
    ],
    techStack: ["Shopify Plus", "Liquid Scripting", "AJAX Cart API", "CSS Grid"],
    category: "shopify",
    liveUrl: "https://perfumania.com/",
  },
  {
    id: "proj-5",
    title: "Aashirvaad Chakki",
    description: "Indian grocery brand storefront requiring precise delivery slots scheduling and location tracking features.",
    features: [
      "Location-based real-time delivery slot selector widget",
      "Dynamic checkout date picker blocking holidays and regional closures",
      "Liquid metadata validation for item shipping rules",
      "Performance Tuning optimizing checkout page shifts (CLS)",
    ],
    techStack: ["Liquid Themes", "Google Maps API", "CSS Grid", "Metafields"],
    category: "frontend",
    liveUrl: "https://aashirvaadchakki.com/",
  },
  {
    id: "proj-6",
    title: "Samsung Parts USA",
    description: "Massive replacement appliance parts catalog requiring strict layouts accessibility audits.",
    features: [
      "WAI-ARIA semantics validation on heavy search and catalog filter drawers",
      "Complete keyboard-navigation focusing logic fixing accessibility traps",
      "Mobile screen readers optimizations using NVDA/VoiceOver parameters",
      "Accessibility score improvements on WAVE & Axe DevTools to 99%",
    ],
    techStack: ["ADA Accessibility", "WAI-ARIA", "HTML5 Semantics", "Liquid"],
    category: "accessibility",
    liveUrl: "https://samsungpartsusa.com/",
  },
  {
    id: "proj-7",
    title: "Sony Parts",
    description: "Replacement parts catalog requiring Core Web Vitals speed optimization and accessibility support.",
    features: [
      "Core Web Vitals layout shift adjustments stabilizing CLS parameters",
      "Keyboard travel navigability compliance targeting WCAG 2.2 guidelines",
      "Optimized load sequences and custom asset minification strategies",
      "Shopify Section Rendering API integrations",
    ],
    techStack: ["Shopify Plus", "JavaScript", "WCAG Compliance", "CSS Variables"],
    category: "performance",
    liveUrl: "https://sonyparts.com/",
  },
];

export const servicesData: Service[] = [
  {
    title: "Shopify Store Development",
    description: "Creating bespoke, highly scalable custom Shopify themes from design mockups using performant Liquid code.",
    icon: "ShopifyIcon",
  },
  {
    title: "Accessibility (ADA) Fixes",
    description: "Optimizing code to comply with WCAG standards, resolving WAVE errors, and ensuring full screen reader accessibility.",
    icon: "AccessibilityIcon",
  },
  {
    title: "Performance Optimization",
    description: "Boosting Core Web Vitals, shrinking LCP, optimizing unused theme files, and getting your Lighthouse score to 95+.",
    icon: "PerformanceIcon",
  },
  {
    title: "Custom Cart Drawers",
    description: "Building AJAX-powered flyout cart drawers featuring up-sells, free gift progressions, and instant loading updates.",
    icon: "CartIcon",
  },
  {
    title: "JavaScript Development",
    description: "Writing clean, vanilla ES6+ JS and custom web components to handle complex client-side calculations and UI state.",
    icon: "JsIcon",
  },
  {
    title: "Theme Customizations",
    description: "Integrating review apps, loyalty programs, search overrides, subscription models, and metafield customization scripts.",
    icon: "CustomIcon",
  },
  {
    title: "CRO & Sales Enhancement",
    description: "Analyzing storefront funnel, cart workflows, and checkout bottlenecks to provide actionable suggestions that increase average order value (AOV) and conversion rates.",
    icon: "CroIcon",
  },
  {
    title: "Quality Assurance (QA) Testing",
    description: "Rigorous cross-device and cross-browser testing for responsive layout breakages, functional checkout logic, and ecommerce edge-case behaviors (e.g. cart drawer updates).",
    icon: "QaIcon",
  },
  {
    title: "Accessibility (ADA) Audit & Testing",
    description: "Comprehensive testing leveraging screen readers (NVDA/VoiceOver), keyboard-only traversal, WAVE, and axe DevTools to guarantee WCAG compliance.",
    icon: "AccessibilityTestingIcon",
  },
];

export const whyHireMeData: WhyHireMeItem[] = [
  {
    title: "Pixel-Perfect Development",
    description: "Strictly matching design mocks down to the pixel across all viewport dimensions using polished layouts.",
  },
  {
    title: "Clean, Scalable Code",
    description: "Writing lightweight, comment-described, modular Liquid and JavaScript that is easily readable by other engineers.",
  },
  {
    title: "Mobile-First Architecture",
    description: "Since 75%+ of ecommerce traffic is mobile, interfaces are designed explicitly to feel native and fast on phones.",
  },
  {
    title: "Accessibility Focused",
    description: "We don't treat ADA as an afterthought; keyboard navigation and screen-reader support are baked in from day one.",
  },
  {
    title: "Performance Oriented",
    description: "Prioritizing asset minification, lazy loading, and avoiding heavy third-party bundle footprints to secure 95+ speed scores.",
  },
  {
    title: "SEO Friendly Structure",
    description: "Applying correct semantic header tags (H1-H6), Schema markup, and alt tags for high organic search rankings.",
  },
  {
    title: "Fast & Reliable Delivery",
    description: "Following agile workflows, using Jira/Monday efficiently to track work, and delivering tasks on time.",
  },
  {
    title: "Deep Shopify Ecosystem Knowledge",
    description: "Advanced familiarity with Section rendering, Metaobjects, AJAX API, Shopify CLI, and Shopify Flow automation.",
  },
];

export const educationData: Education[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Chandigarh Group of Colleges, Mohali (IKGPTU)",
    board: "Post-Graduate Degree in Computer Applications",
  },
];
