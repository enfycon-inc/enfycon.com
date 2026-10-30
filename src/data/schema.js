export const ORGANIZATION_SCHEMA = {
  "@type": "Organization",
  "@id": "https://www.enfycon.com/#organization",
  "name": "enfycon Inc",
  "legalName": "enfycon India Private Limited",
  "url": "https://www.enfycon.com",
  "logo": {
    "@type": "ImageObject",
    "url": "https://www.enfycon.com/images/logos/logo-large.webp",
    "width": 400,
    "height": 100
  },
  "image": "https://www.enfycon.com/images/logos/logo-large.webp",
  "description": "enfycon is a global technology and talent partner specializing in AI-driven digital transformation, Digital Engineering Solutions, cybersecurity, GCC setup, and enterprise solutions.",
  "foundingDate": "2004",
  "numberOfEmployees": {
    "@type": "QuantitativeValue",
    "minValue": 50,
    "maxValue": 500
  },
  "address": [
    {
      "@type": "PostalAddress",
      "streetAddress": "3921 Long Prairie Road, Building 5",
      "addressLocality": "Flower Mound",
      "addressRegion": "TX",
      "postalCode": "75028",
      "addressCountry": "US"
    },
    {
      "@type": "PostalAddress",
      "streetAddress": "N4/345, Block N4, IRC Village",
      "addressLocality": "Bhubaneswar",
      "addressRegion": "Odisha",
      "postalCode": "751015",
      "addressCountry": "IN"
    },
    {
      "@type": "PostalAddress",
      "streetAddress": "Hill No 2, Plot C2, IT PARK Rushikonda",
      "addressLocality": "Visakhapatnam",
      "addressRegion": "Andhra Pradesh",
      "postalCode": "530048",
      "addressCountry": "IN"
    },
    {
      "@type": "PostalAddress",
      "streetAddress": "Unit No. 308 & 309, Jains Sadguru Image's Capital Park, Madhapur",
      "addressLocality": "Hyderabad",
      "addressRegion": "Telangana",
      "postalCode": "500084",
      "addressCountry": "IN"
    }
  ],
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+1-201-201-7078",
      "contactType": "customer service",
      "areaServed": ["US", "IN", "AE"],
      "availableLanguage": ["English"]
    },
    {
      "@type": "ContactPoint",
      "email": "office@enfycon.com",
      "contactType": "sales",
      "areaServed": ["US", "IN", "AE"]
    }
  ],
  "sameAs": [
    "https://www.linkedin.com/company/enfycon",
    "https://twitter.com/enfycon",
    "https://www.facebook.com/enfycon"
  ],
  "areaServed": ["United States", "India", "United Arab Emirates"],
  "knowsAbout": [
    "Artificial Intelligence",
    "Digital Engineering",
    "Global Capability Centers",
    "Cybersecurity",
    "Digital Transformation",
    "Data Analytics",
    "Digital Marketing"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "enfycon Services",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Digital Engineering Solutions" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Custom Professional AI Services" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Global Capability Center Setup" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Cybersecurity Services" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Data & Analytics" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Digital Marketing Services" } }
    ]
  }
};

export const HOMEPAGE_SCHEMA = [
  {
    "@type": "WebPage",
    "@id": "https://www.enfycon.com/#webpage",
    "url": "https://www.enfycon.com/",
    "name": "enfycon | Enterprise AI, Cybersecurity & Digital Engineering Solutions",
    "description": "enfycon accelerates your digital future with AI-driven innovation, Digital Engineering Solutions, cybersecurity, and GCC setup solutions for enterprises worldwide.",
    "isPartOf": { "@id": "https://www.enfycon.com/#website" },
    "about": { "@id": "https://www.enfycon.com/#organization" },
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.enfycon.com/" }
      ]
    },
    "inLanguage": "en-US",
    "dateModified": "2026-03-19"
  },
  {
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What services does enfycon Inc offer?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon Inc is a global technology and talent partner specializing in AI-driven digital transformation. Our services include Digital Engineering Solutions, Custom Professional AI Services, Data & Analytics, Cybersecurity Services, Digital Marketing, and Global Capability Center (GCC) setup in India."
        }
      },
      {
        "@type": "Question",
        "name": "What is enfycon's mission and vision?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our mission is to enable enterprises to become intelligent, agile, and future-ready by delivering world-class technology, talent, and AI-driven solutions. We create lasting value for clients, employees, partners, and communities using technology responsibly."
        }
      },
      {
        "@type": "Question",
        "name": "Where does enfycon operate?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon operates across three major regions — USA (Flower Mound, TX), India (Bhubaneswar and Hyderabad), and UAE. We serve global clients across these and other markets."
        }
      },
      {
        "@type": "Question",
        "name": "What is enfycon's track record?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "With over 20 years of experience, enfycon has achieved a 98% client satisfaction rate and serves clients across USA, India, and UAE, with a mission to digitally transform over a million businesses worldwide."
        }
      },
      {
        "@type": "Question",
        "name": "How do I get started with enfycon?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Simply reach out via our contact form at enfycon.com/contact-us or call +1 201.201.7078. We'll schedule a consultation to discuss your digital transformation needs."
        }
      }
    ]
  }
];

export const ABOUT_PAGE_SCHEMA = [
  {
    "@type": "AboutPage",
    "@id": "https://www.enfycon.com/about/#webpage",
    "url": "https://www.enfycon.com/about",
    "name": "About enfycon | Our Story, Leadership & Values",
    "description": "Learn about enfycon's journey, leadership team, core values, and what drives us forward in the digital age.",
    "isPartOf": { "@id": "https://www.enfycon.com/#website" },
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.enfycon.com/" },
        { "@type": "ListItem", "position": 2, "name": "About Us", "item": "https://www.enfycon.com/about" }
      ]
    }
  },
  {
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is enfycon and what does the company do?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon is a global technology and talent partner founded in 2004, with offices in the USA, India, and UAE. We help enterprises accelerate their digital future through AI-driven solutions, Digital Engineering Solutions, cybersecurity, data analytics, digital marketing, and Global Capability Center (GCC) setup in India."
        }
      },
      {
        "@type": "Question",
        "name": "Who leads enfycon and what is the company's leadership background?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon is led by a seasoned leadership team with deep expertise across global technology management, enterprise AI, workforce transformation, and business strategy. Our leaders bring decades of combined experience operating across US, Indian, and Middle Eastern markets, ensuring world-class delivery aligned to local market realities."
        }
      },
      {
        "@type": "Question",
        "name": "What is enfycon's global reach and client footprint?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon serves clients across USA, India, and the UAE with a 98% client satisfaction rate and over 20 years of experience. Our mission is to digitally transform over a million businesses worldwide through a combination of technology innovation, talent excellence, and strategic consulting."
        }
      }
    ]
  }
];

export const GCC_PAGE_SCHEMA = [
  {
    "@type": "WebPage",
    "@id": "https://www.enfycon.com/global-capability-center/#webpage",
    "url": "https://www.enfycon.com/global-capability-center",
    "name": "Global Capability Center (GCC) Setup in India | enfycon",
    "description": "Launch your Global Capability Center in India in 2–4 weeks. Fully managed infrastructure, hiring, compliance, and operations support. 40–60% cost savings.",
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.enfycon.com/" },
        { "@type": "ListItem", "position": 2, "name": "GCC Solutions", "item": "https://www.enfycon.com/global-capability-center" }
      ]
    }
  },
  {
    "@type": "Service",
    "@id": "https://www.enfycon.com/global-capability-center/#service",
    "name": "Global Capability Center Setup & Operations",
    "alternateName": "GCC Setup India",
    "description": "enfycon India enables global organizations to establish and scale their Global Capability Centers (GCCs) in India with speed, control, and cost efficiency. Launch in 2–4 weeks with fully managed infrastructure, hiring, and operations.",
    "provider": { "@id": "https://www.enfycon.com/#organization" },
    "serviceType": "Global Capability Center Facility & Operations",
    "areaServed": [
      { "@type": "Country", "name": "India" },
      { "@type": "Country", "name": "United States" }
    ],
    "serviceOutput": "Fully operational offshore GCC team",
    "offers": [
      {
        "@type": "Offer",
        "name": "Dedicated GCC Setup",
        "description": "Fully customized GCC designed exclusively for your organization.",
        "category": "GCC Setup"
      },
      {
        "@type": "Offer",
        "name": "Shared Facility Model",
        "description": "Plug-and-play shared GCC infrastructure for cost-efficient offshore operations.",
        "category": "GCC Setup"
      },
      {
        "@type": "Offer",
        "name": "Hybrid GCC Model",
        "description": "Blend of managed services and direct client control.",
        "category": "GCC Setup"
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "GCC Services",
      "itemListElement": [
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Fully Managed GCC Infrastructure" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Build-Operate-Support Model" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Talent Enablement Support" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Compliance & Administration" } }
      ]
    }
  },
  {
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How fast can enfycon set up a GCC in India?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon can launch a fully operational Global Capability Center in India in 2–4 weeks, with the average team going live in under 21 days. This includes office infrastructure, IT setup, hiring, and compliance."
        }
      },
      {
        "@type": "Question",
        "name": "How much cost savings can I expect with a GCC in India?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Organizations typically see 40–60% operational cost savings compared to equivalent in-house or onshore operations, with no large upfront infrastructure investment required."
        }
      },
      {
        "@type": "Question",
        "name": "What types of teams can enfycon build for my GCC?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon builds IT & engineering support centers, non-IT back office operations, recruitment & staffing delivery centers, finance & HR shared services, customer support teams, and program governance teams."
        }
      },
      {
        "@type": "Question",
        "name": "Where are enfycon's GCC facilities located in India?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon operates GCC facilities in Bhubaneswar (N4/345, Block N4, IRC Village, Odisha 751015) and Hyderabad (Unit No. 308 & 309, Jains Sadguru Image's Capital Park, Madhapur, Hyderabad 500084)."
        }
      },
      {
        "@type": "Question",
        "name": "Do I maintain control over my GCC team?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. You maintain 100% operational control over your teams, processes, and deliverables. enfycon provides the infrastructure and support platform while you drive the outcomes."
        }
      }
    ]
  },
  {
    "@type": "HowTo",
    "name": "How to Set Up a GCC in India with enfycon",
    "description": "A simple 4-step process to launch your Global Capability Center in India in 2–4 weeks.",
    "totalTime": "P28D",
    "step": [
      {
        "@type": "HowToStep",
        "position": 1,
        "name": "Discovery Call",
        "text": "We understand your business goals, team size, and operational requirements.",
        "url": "https://www.enfycon.com/global-capability-center#process"
      },
      {
        "@type": "HowToStep",
        "position": 2,
        "name": "GCC Setup Plan",
        "text": "We design the right GCC model, governance framework, and infrastructure blueprint.",
        "url": "https://www.enfycon.com/global-capability-center#process"
      },
      {
        "@type": "HowToStep",
        "position": 3,
        "name": "Infrastructure + Hiring",
        "text": "Office and IT infrastructure stood up. Talent sourced, screened, and onboarded.",
        "url": "https://www.enfycon.com/global-capability-center#process"
      },
      {
        "@type": "HowToStep",
        "position": 4,
        "name": "Go Live & Scale",
        "text": "Your team goes live with ongoing operational support as your business grows.",
        "url": "https://www.enfycon.com/global-capability-center#process"
      }
    ]
  }
];

export const SITE_NAVIGATION_ITEMS = [
  {
    "@type": "SiteNavigationElement",
    "@id": "https://www.enfycon.com/#nav-about",
    "position": 1,
    "name": "About Us",
    "description": "Learn about enfycon's journey, leadership, core values, and vision.",
    "url": "https://www.enfycon.com/about"
  },
  {
    "@type": "SiteNavigationElement",
    "@id": "https://www.enfycon.com/#nav-services",
    "position": 2,
    "name": "Services",
    "description": "Enterprise AI, Digital Engineering, Cybersecurity, and Data & Analytics services.",
    "url": "https://www.enfycon.com/services"
  },
  {
    "@type": "SiteNavigationElement",
    "@id": "https://www.enfycon.com/#nav-gcc",
    "position": 3,
    "name": "GCC Solutions",
    "description": "Global Capability Center setup and operations management in India.",
    "url": "https://www.enfycon.com/global-capability-center"
  },
  {
    "@type": "SiteNavigationElement",
    "@id": "https://www.enfycon.com/#nav-products",
    "position": 4,
    "name": "Products",
    "description": "AI-native enterprise software products including enfysync, iVaak.ai, Truefix.ai, and iCognito.ai.",
    "url": "https://www.enfycon.com/products"
  },
  {
    "@type": "SiteNavigationElement",
    "@id": "https://www.enfycon.com/#nav-industries",
    "position": 5,
    "name": "Industries",
    "description": "Bespoke digital solutions for Banking, HCM, Healthcare, Government, Logistics, and Manufacturing.",
    "url": "https://www.enfycon.com/industries"
  },
  {
    "@type": "SiteNavigationElement",
    "@id": "https://www.enfycon.com/#nav-blogs",
    "position": 6,
    "name": "Blogs & Insights",
    "description": "Latest thought leadership, articles, and insights on AI and digital transformation.",
    "url": "https://www.enfycon.com/blogs"
  },
  {
    "@type": "SiteNavigationElement",
    "@id": "https://www.enfycon.com/#nav-contact",
    "position": 7,
    "name": "Contact Us",
    "description": "Get in touch with enfycon's global team in the USA, India, and UAE.",
    "url": "https://www.enfycon.com/contact-us"
  }
];

export const WEBSITE_SCHEMA = {
  "@type": "WebSite",
  "@id": "https://www.enfycon.com/#website",
  "url": "https://www.enfycon.com",
  "name": "enfycon",
  "description": "Enterprise AI, Cybersecurity & Digital Engineering Solutions",
  "publisher": { "@id": "https://www.enfycon.com/#organization" },
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://www.enfycon.com/blogs?search={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  },
  "hasPart": SITE_NAVIGATION_ITEMS.map(nav => ({
    "@type": "WebPage",
    "name": nav.name,
    "url": nav.url,
    "description": nav.description
  })),
  "inLanguage": "en-US"
};

export const SITE_NAVIGATION_SCHEMA = {
  "@type": "ItemList",
  "@id": "https://www.enfycon.com/#site-navigation",
  "name": "Primary Site Navigation",
  "itemListElement": SITE_NAVIGATION_ITEMS
};

export const GLOBAL_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [ORGANIZATION_SCHEMA, WEBSITE_SCHEMA, SITE_NAVIGATION_SCHEMA, ...SITE_NAVIGATION_ITEMS]
};

export const IT_STAFFING_SCHEMA = [
  {
    "@type": "WebPage",
    "@id": "https://www.enfycon.com/services/it-professional-staffing/#webpage",
    "url": "https://www.enfycon.com/services/it-professional-staffing",
    "name": "IT Professional Staffing Services | enfycon",
    "description": "Connect with top-tier IT talent to power your digital transformation. enfycon provides skilled technology professionals across all domains for US and domestic markets.",
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.enfycon.com/" },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.enfycon.com/services" },
        { "@type": "ListItem", "position": 3, "name": "IT Professional Staffing", "item": "https://www.enfycon.com/services/it-professional-staffing" }
      ]
    }
  },
  {
    "@type": "ProfessionalService",
    "@id": "https://www.enfycon.com/services/it-professional-staffing/#service",
    "name": "IT Professional Staffing",
    "description": "enfycon connects businesses with top-tier IT talent to power digital transformation. We provide skilled professionals across all technology domains for US staffing, domestic IT staffing, and offshore dedicated teams.",
    "provider": { "@id": "https://www.enfycon.com/#organization" },
    "serviceType": "IT Staffing & Technology Recruitment",
    "areaServed": ["United States", "India"],
    "offers": [
      {
        "@type": "Offer",
        "name": "Technology Digital Engineering Solutions",
        "description": "Technology Digital Engineering Solutions — modernizing legacy applications and cloud-native development.",
        "url": "https://www.enfycon.com/services/digital-engineering-solutions/technology-digital-engineering"
      },
      {
        "@type": "Offer",
        "name": "Regional Digital Engineering",
        "description": "Regional Digital Engineering solutions aligned with local enterprise operations.",
        "url": "https://www.enfycon.com/services/digital-engineering-solutions/regional-digital-engineering"
      },
      {
        "@type": "Offer",
        "name": "Global Capability Centers (GCC)",
        "description": "Build high-performance Global Capability Centers integrated with global operations.",
        "url": "https://www.enfycon.com/services/digital-engineering-solutions/global-capability-centers"
      }
    ]
  },
  {
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What types of IT staffing models does enfycon offer?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon offers three primary IT staffing models: US IT Staffing (contract, contract-to-hire, and full-time placements for the US market), Domestic IT Staffing (IT talent solutions for the Indian market), and Offshore Dedicated Teams (fully integrated offshore technology teams working as an extension of your global operations)."
        }
      },
      {
        "@type": "Question",
        "name": "How quickly can enfycon fill an IT staffing requirement?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon maintains a pre-vetted talent pool across all major technology domains. Depending on the specialization, we can typically shortlist qualified candidates within 48–72 hours, with full placement completed within 1–2 weeks for standard roles."
        }
      },
      {
        "@type": "Question",
        "name": "What technology domains does enfycon cover for IT staffing?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon covers a broad spectrum of technology domains including software engineering, cloud & DevOps, cybersecurity, data science & analytics, AI/ML engineering, ERP & enterprise systems, QA & testing, and IT project management, among others."
        }
      },
      {
        "@type": "Question",
        "name": "Does enfycon handle compliance and payroll for placed IT contractors?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. enfycon handles all employment compliance, payroll management, benefits, and statutory obligations for contractors placed through our staffing model, allowing your business to focus entirely on project delivery."
        }
      }
    ]
  }
];

export const AI_SERVICES_SCHEMA = [
  {
    "@type": "WebPage",
    "@id": "https://www.enfycon.com/services/ai-allied-services/#webpage",
    "url": "https://www.enfycon.com/services/ai-allied-services",
    "name": "Custom Professional AI Services | enfycon",
    "description": "Transform your business with cutting-edge AI solutions. enfycon builds intelligent systems using machine learning, agentic AI, and AI-first platform engineering.",
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.enfycon.com/" },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.enfycon.com/services" },
        { "@type": "ListItem", "position": 3, "name": "Custom Professional AI Services", "item": "https://www.enfycon.com/services/ai-allied-services" }
      ]
    }
  },
  {
    "@type": "Service",
    "@id": "https://www.enfycon.com/services/ai-allied-services/#service",
    "name": "Custom Professional AI Services",
    "description": "enfycon harnesses machine learning and emerging technologies to build intelligent systems that automate processes, enhance decision-making, and drive innovation across enterprises.",
    "provider": { "@id": "https://www.enfycon.com/#organization" },
    "serviceType": "Artificial Intelligence & Machine Learning Solutions",
    "areaServed": ["United States", "India", "United Arab Emirates"],
    "offers": [
      {
        "@type": "Offer",
        "name": "AI & Agentic Solutions",
        "description": "Autonomous AI agents and agentic workflow solutions for enterprise automation.",
        "url": "https://www.enfycon.com/services/ai-allied-services/ai-agentic-solutions"
      },
      {
        "@type": "Offer",
        "name": "AI-First Platforms Engineering",
        "description": "Engineering AI-native platforms that embed intelligence at the core of business operations.",
        "url": "https://www.enfycon.com/services/ai-allied-services/ai-first-platforms"
      },
      {
        "@type": "Offer",
        "name": "Personalized Customer Engagement",
        "description": "AI-driven personalization to increase customer satisfaction and loyalty.",
        "url": "https://www.enfycon.com/services/ai-allied-services/personalized-customer-engagement"
      }
    ]
  },
  {
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What AI services does enfycon provide for enterprises?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon offers a full suite of enterprise AI services, including AI & Agentic Solutions (autonomous AI agents and workflow automation), AI-First Platforms Engineering (building AI-native platforms from the ground up), and Personalized Customer Engagement solutions powered by machine learning and real-time data."
        }
      },
      {
        "@type": "Question",
        "name": "What is an Agentic AI solution and how does it help my business?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Agentic AI solutions are autonomous systems that can perceive, reason, and act on multi-step tasks without constant human supervision. enfycon builds enterprise-grade agentic workflows that automate complex business processes, reduce operational costs, and dramatically accelerate decision-making cycles."
        }
      },
      {
        "@type": "Question",
        "name": "How does enfycon ensure responsible AI development?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon follows responsible AI principles — ensuring transparency, fairness, and accountability in every solution we build. We implement bias detection frameworks, explainability layers, and human-in-the-loop mechanisms to ensure AI systems remain trustworthy and aligned with your business ethics."
        }
      }
    ]
  }
];

export const CYBERSECURITY_SCHEMA = [
  {
    "@type": "WebPage",
    "@id": "https://www.enfycon.com/services/cybersecurity-services/#webpage",
    "url": "https://www.enfycon.com/services/cybersecurity-services",
    "name": "Cybersecurity Services | enfycon",
    "description": "Protect your digital assets with enfycon's enterprise-grade cybersecurity solutions including security assessment, threat detection, and compliance frameworks.",
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.enfycon.com/" },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.enfycon.com/services" },
        { "@type": "ListItem", "position": 3, "name": "Cybersecurity Services", "item": "https://www.enfycon.com/services/cybersecurity-services" }
      ]
    }
  },
  {
    "@type": "Service",
    "@id": "https://www.enfycon.com/services/cybersecurity-services/#service",
    "name": "Cybersecurity Services",
    "description": "enfycon's cybersecurity experts implement robust defense strategies, threat detection systems, and compliance frameworks to safeguard businesses from evolving threats.",
    "provider": { "@id": "https://www.enfycon.com/#organization" },
    "serviceType": "Cybersecurity & Information Security",
    "areaServed": ["United States", "India", "United Arab Emirates"],
    "offers": [
      {
        "@type": "Offer",
        "name": "Comprehensive Security Assessment",
        "description": "End-to-end security assessment identifying vulnerabilities and gaps in your infrastructure.",
        "url": "https://www.enfycon.com/services/cybersecurity-services/security-assessment"
      }
    ]
  },
  {
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What cybersecurity services does enfycon offer?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon provides enterprise-grade cybersecurity services including Comprehensive Security Assessment (identifying infrastructure gaps and vulnerabilities), threat detection & response, security compliance framework implementation (SOC 2, ISO 27001, GDPR), and ongoing managed security monitoring."
        }
      },
      {
        "@type": "Question",
        "name": "How does enfycon help protect businesses from cyber threats?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon's cybersecurity experts implement a layered defense strategy combining proactive threat intelligence, vulnerability scanning, penetration testing, incident response playbooks, and security training. Our approach reduces the risk of breaches and ensures business continuity."
        }
      },
      {
        "@type": "Question",
        "name": "Which compliance frameworks does enfycon support?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon helps organizations achieve and maintain compliance with major frameworks including SOC 2, ISO/IEC 27001, NIST Cybersecurity Framework, GDPR, HIPAA, and PCI-DSS, among others."
        }
      }
    ]
  }
];

export const DATA_ANALYTICS_SCHEMA = [
  {
    "@type": "WebPage",
    "@id": "https://www.enfycon.com/services/data-analytics/#webpage",
    "url": "https://www.enfycon.com/services/data-analytics",
    "name": "Data & Analytics Services | enfycon",
    "description": "Unlock the power of your data with enfycon's advanced analytics — data engineering, predictive modeling, and visualizations that drive better business decisions.",
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.enfycon.com/" },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.enfycon.com/services" },
        { "@type": "ListItem", "position": 3, "name": "Data & Analytics", "item": "https://www.enfycon.com/services/data-analytics" }
      ]
    }
  },
  {
    "@type": "Service",
    "@id": "https://www.enfycon.com/services/data-analytics/#service",
    "name": "Data & Analytics Services",
    "description": "Transform raw data into actionable insights through data engineering, predictive modeling, cloud modernization, and business intelligence visualizations.",
    "provider": { "@id": "https://www.enfycon.com/#organization" },
    "serviceType": "Data Engineering & Business Intelligence",
    "areaServed": ["United States", "India", "United Arab Emirates"]
  },
  {
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What data and analytics services does enfycon provide?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon delivers end-to-end data & analytics services including data engineering & pipeline development, cloud data modernization, predictive modeling & machine learning, and business intelligence dashboards (Power BI, Tableau). We help turn raw data into actionable insights that drive better business decisions."
        }
      },
      {
        "@type": "Question",
        "name": "How can data analytics reduce costs and improve decision-making for my business?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "By centralizing and analyzing operational data, enfycon helps businesses identify inefficiencies, forecast demand, reduce churn, and personalize customer experiences. Organizations leveraging data-driven decision-making typically see a 15-25% improvement in operational efficiency."
        }
      },
      {
        "@type": "Question",
        "name": "What cloud platforms does enfycon support for data analytics?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon supports all major cloud platforms for data modernization including AWS (Redshift, Glue, Athena), Microsoft Azure (Synapse, Data Factory), and Google Cloud Platform (BigQuery, Dataflow), as well as hybrid on-premise/cloud architectures."
        }
      }
    ]
  }
];

export const DIGITAL_MARKETING_SCHEMA = [
  {
    "@type": "WebPage",
    "@id": "https://www.enfycon.com/services/digital-marketing/#webpage",
    "url": "https://www.enfycon.com/services/digital-marketing",
    "name": "Digital Marketing Services | enfycon",
    "description": "Grow your brand's online presence with enfycon's full-spectrum digital marketing services — SEO, PPC, content marketing, and social media strategy.",
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.enfycon.com/" },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.enfycon.com/services" },
        { "@type": "ListItem", "position": 3, "name": "Digital Marketing", "item": "https://www.enfycon.com/services/digital-marketing" }
      ]
    }
  },
  {
    "@type": "Service",
    "@id": "https://www.enfycon.com/services/digital-marketing/#service",
    "name": "Digital Marketing Services",
    "description": "enfycon delivers end-to-end digital marketing strategies including SEO, paid media, content marketing, social media management, and performance analytics to drive measurable business growth.",
    "provider": { "@id": "https://www.enfycon.com/#organization" },
    "serviceType": "Digital Marketing & Growth",
    "areaServed": ["United States", "India", "United Arab Emirates"],
    "offers": [
      {
        "@type": "Offer",
        "name": "Search Engine Optimization (SEO)",
        "description": "Technical and content SEO strategies to drive organic traffic and search rankings."
      },
      {
        "@type": "Offer",
        "name": "Paid Media & PPC",
        "description": "Data-driven paid advertising across Google, LinkedIn, and Meta platforms."
      },
      {
        "@type": "Offer",
        "name": "Content Marketing",
        "description": "Strategic content creation to build brand authority and generate qualified leads."
      }
    ]
  },
  {
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What digital marketing services does enfycon offer?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon offers a full spectrum of digital marketing services: Search Engine Optimization (SEO) for organic growth, Paid Media & PPC campaigns across Google, LinkedIn, and Meta, Content Marketing & thought leadership, Social Media Management, and performance analytics & conversion rate optimization."
        }
      },
      {
        "@type": "Question",
        "name": "How does enfycon measure the success of digital marketing campaigns?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon uses a data-driven approach tied to your business KPIs. We track conversions, cost per acquisition (CPA), return on ad spend (ROAS), organic search rankings, click-through rates (CTR), and lead quality scores — delivering transparent monthly performance reports."
        }
      },
      {
        "@type": "Question",
        "name": "Can enfycon help B2B technology companies with digital marketing?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. enfycon specializes in B2B digital marketing for technology and enterprise services companies. We build targeted campaigns using LinkedIn, Google Ads, and SEO to reach CTOs, IT Directors, and enterprise decision-makers who are actively researching solutions like yours."
        }
      }
    ]
  }
];

export const SERVICES_PAGE_SCHEMA = [
  {
    "@type": "WebPage",
    "@id": "https://www.enfycon.com/services/#webpage",
    "url": "https://www.enfycon.com/services",
    "name": "AI, Digital Engineering, Data & Cybersecurity Solutions | enfycon Services",
    "description": "Discover the range of services enfycon offers to empower your business with cutting-edge technology — AI, Digital Engineering Solutions, cybersecurity, data analytics, and digital marketing.",
    "isPartOf": { "@id": "https://www.enfycon.com/#website" },
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.enfycon.com/" },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.enfycon.com/services" }
      ]
    }
  },
  {
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What core services does enfycon offer?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon offers six core service lines: Digital Engineering Solutions (cloud, enterprise modernization, and platform development), Custom Professional AI Services (agentic AI, ML, and AI-first platforms), Cybersecurity Services (threat detection, compliance), Data & Analytics (engineering, BI, predictive modeling), Digital Marketing (SEO, PPC, content), and Global Capability Center (GCC) setup & operations in India."
        }
      },
      {
        "@type": "Question",
        "name": "How do I know which enfycon service is right for my business?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon starts every engagement with a discovery session to understand your specific business objectives, technology landscape, and growth goals. Based on this assessment, we recommend a tailored combination of services designed to deliver maximum value and measurable outcomes."
        }
      }
    ]
  }
];

export const PHILOSOPHY_PAGE_SCHEMA = [
  {
    "@type": "WebPage",
    "@id": "https://www.enfycon.com/philosophy/#webpage",
    "url": "https://www.enfycon.com/philosophy",
    "name": "Our Philosophy | enfycon",
    "description": "Rooted in thought, driven by discipline. Discover the principles that guide enfycon's approach to technology and transformation.",
    "isPartOf": { "@id": "https://www.enfycon.com/#website" },
    "about": { "@id": "https://www.enfycon.com/#organization" },
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.enfycon.com/" },
        { "@type": "ListItem", "position": 2, "name": "About Us", "item": "https://www.enfycon.com/about" },
        { "@type": "ListItem", "position": 3, "name": "Philosophy", "item": "https://www.enfycon.com/philosophy" }
      ]
    }
  },
  {
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the core philosophy behind enfycon's approach to technology?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon's philosophy is rooted in the belief that technology, when applied with discipline and purpose, becomes a catalyst for human progress. We operate on first principles — dissecting complex problems to their fundamentals, then engineering solutions that are elegant, scalable, and lasting. We do not follow trends; we follow outcomes."
        }
      },
      {
        "@type": "Question",
        "name": "How does enfycon's philosophy influence its client partnerships?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We treat every client partnership as a long-term alliance built on trust, transparency, and shared responsibility. Our philosophy prioritizes the client's business outcomes over project scope — meaning we constantly ask 'does this decision move the needle for our client?' rather than simply delivering what was scoped."
        }
      }
    ]
  }
];

export const CSR_PAGE_SCHEMA = [
  {
    "@type": "WebPage",
    "@id": "https://www.enfycon.com/csr/#webpage",
    "url": "https://www.enfycon.com/csr",
    "name": "CSR - Corporate Social Responsibility | enfycon",
    "description": "Sustainable impact and transforming lives. Discover enfycon's CSR initiatives spanning education, digital inclusion, and community empowerment.",
    "isPartOf": { "@id": "https://www.enfycon.com/#website" },
    "about": { "@id": "https://www.enfycon.com/#organization" },
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.enfycon.com/" },
        { "@type": "ListItem", "position": 2, "name": "CSR", "item": "https://www.enfycon.com/csr" }
      ]
    }
  },
  {
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What CSR initiatives does enfycon support?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon's CSR initiatives focus on three pillars: Education & Digital Literacy (supporting technology education programs in underserved communities), Livelihood & Employment (creating pathways for youth to enter the technology workforce), and Community Empowerment (partnering with local NGOs and government bodies to drive social impact)."
        }
      },
      {
        "@type": "Question",
        "name": "How can I partner with enfycon on CSR initiatives?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Organizations interested in collaborating on CSR programs, internship pipelines, or community technology initiatives are welcome to reach out to enfycon at office@enfycon.com. We actively seek partnerships with NGOs, educational institutions, and enterprises with shared values."
        }
      }
    ]
  }
];

export const CULTURE_PAGE_SCHEMA = [
  {
    "@type": "WebPage",
    "@id": "https://www.enfycon.com/our-culture/#webpage",
    "url": "https://www.enfycon.com/our-culture",
    "name": "People & Culture | enfycon",
    "description": "Discover the culture that drives innovation at enfycon — built on collaboration, diversity, and a shared passion for technology.",
    "isPartOf": { "@id": "https://www.enfycon.com/#website" },
    "about": { "@id": "https://www.enfycon.com/#organization" },
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.enfycon.com/" },
        { "@type": "ListItem", "position": 2, "name": "People & Culture", "item": "https://www.enfycon.com/our-culture" }
      ]
    }
  },
  {
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What defines the culture at enfycon?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon's culture is defined by four pillars: Collaboration (diverse, global teams that work as one), Innovation (a relentless drive to challenge the status quo), Integrity (transparent and accountable relationships inside and outside the company), and Growth (continuous learning and a shared commitment to personal and professional development)."
        }
      },
      {
        "@type": "Question",
        "name": "Does enfycon promote diversity and inclusion in its teams?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. Diversity is at the core of enfycon's identity. Our globally distributed team spans the US, India, and UAE, bringing rich perspectives that fuel creative problem-solving. We promote an inclusive workplace where every individual is empowered to contribute, grow, and thrive."
        }
      }
    ]
  }
];

export const ETHICS_PAGE_SCHEMA = [
  {
    "@type": "WebPage",
    "@id": "https://www.enfycon.com/code-of-ethics/#webpage",
    "url": "https://www.enfycon.com/code-of-ethics",
    "name": "Code of Business Conduct and Ethics | enfycon",
    "description": "enfycon's Code of Ethics — a commitment to integrity, accountability, and responsible business practices across all our global operations.",
    "isPartOf": { "@id": "https://www.enfycon.com/#website" },
    "about": { "@id": "https://www.enfycon.com/#organization" },
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.enfycon.com/" },
        { "@type": "ListItem", "position": 2, "name": "Code of Ethics", "item": "https://www.enfycon.com/code-of-ethics" }
      ]
    }
  },
  {
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is enfycon's Code of Business Conduct and Ethics?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon's Code of Business Conduct and Ethics is a formal commitment to integrity, accountability, and responsible business practices across all global operations. It governs how we engage with clients, partners, employees, and communities — covering areas such as conflict of interest, anti-corruption, data privacy, fair competition, and human rights."
        }
      },
      {
        "@type": "Question",
        "name": "How does enfycon enforce its ethical standards?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon enforces its ethical standards through mandatory employee training, regular audits, a confidential reporting mechanism for violations, and a zero-tolerance policy for breaches of conduct. Leadership is held to the same standards as every team member, with no exceptions."
        }
      }
    ]
  }
];

export const PUBLICATIONS_PAGE_SCHEMA = [
  {
    "@type": "WebPage",
    "@id": "https://www.enfycon.com/publications/#webpage",
    "url": "https://www.enfycon.com/publications",
    "name": "Publications | enfycon",
    "description": "Explore enfycon's latest blogs, white papers, newsletters, and case studies on AI, digital transformation, Digital Engineering Solutions, and enterprise technology.",
    "isPartOf": { "@id": "https://www.enfycon.com/#website" },
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.enfycon.com/" },
        { "@type": "ListItem", "position": 2, "name": "Publications", "item": "https://www.enfycon.com/publications" }
      ]
    }
  },
  {
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What publications does enfycon produce?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon publishes a variety of thought leadership content including blog articles on AI, cybersecurity, Digital Engineering Solutions, and enterprise technology trends; white papers on GCC setup and digital transformation strategies; quarterly newsletters; and detailed case studies showcasing client success stories across industries."
        }
      },
      {
        "@type": "Question",
        "name": "How can I subscribe to enfycon's publications and newsletters?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can subscribe to enfycon's newsletter and stay updated on the latest insights by visiting our Publications page and submitting your email. You'll receive curated content on technology trends, industry analysis, and enfycon news directly to your inbox."
        }
      }
    ]
  }
];

/**
 * Returns the schema object for a given service ID.
 * @param {string} id - The service category ID
 * @returns {Object|null} The schema object or null if not found
 */
export function getServiceSchema(id) {
  switch (id) {
    case "digital-engineering-solutions":
    case "digital-engineering":
    case "it-professional-staffing":
    case "resource-augmentation":
    case "resource-augmentation-2":
      return IT_STAFFING_SCHEMA;
    case "ai-allied-services":
      return AI_SERVICES_SCHEMA;
    case "cybersecurity-services":
      return CYBERSECURITY_SCHEMA;
    case "data-analytics":
      return DATA_ANALYTICS_SCHEMA;
    case "digital-marketing":
      return DIGITAL_MARKETING_SCHEMA;
    default:
      return null;
  }
}

/**
 * Generates schema markup for an industry page.
 * @param {Object} industry - The industry data object
 * @returns {Object} The schema object
 */
export function generateIndustrySchema(industry) {
  if (!industry) return null;

  const url = `https://www.enfycon.com/industries/${industry.id}`;

  return [
    {
      "@type": "WebPage",
      "@id": `${url}/#webpage`,
      "url": url,
      "name": industry.metaTitle || `${industry.title} Solutions | enfycon`,
      "description": industry.metaDescription || industry.desc,
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.enfycon.com/" },
          { "@type": "ListItem", "position": 2, "name": "Industries", "item": "https://www.enfycon.com/industries" },
          { "@type": "ListItem", "position": 3, "name": industry.title, "item": url }
        ]
      }
    },
    {
      "@type": "Service",
      "@id": `${url}/#service`,
      "name": industry.title,
      "description": industry.desc,
      "provider": { "@id": "https://www.enfycon.com/#organization" },
      "areaServed": ["United States", "India", "United Arab Emirates"],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": `${industry.title} Solutions`,
        "itemListElement": industry.solutions?.map(sol => ({
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": sol.title,
            "description": sol.desc
          }
        })) || []
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": `What technology and AI solutions does enfycon offer for the ${industry.title} industry?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `enfycon delivers purpose-built technology solutions for the ${industry.title} sector, including AI-driven automation, Digital Engineering Solutions, cybersecurity, data analytics, and digital transformation consulting. Our sector experts design solutions that address the specific compliance, operational, and competitive challenges unique to the ${industry.title} industry.`
          }
        },
        {
          "@type": "Question",
          "name": `How does enfycon ensure its solutions meet the specific regulatory requirements of the ${industry.title} industry?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `enfycon's ${industry.title} practice team has deep domain expertise and stays current on evolving regulations and compliance requirements. We build compliance-first architectures and ensure all solutions are validated against the applicable standards before deployment.`
          }
        }
      ]
    }
  ];
}

export const CONTACT_PAGE_SCHEMA = [
  {
    "@type": "WebPage",
    "@id": "https://www.enfycon.com/contact-us/#webpage",
    "url": "https://www.enfycon.com/contact-us",
    "name": "Contact enfycon | Get Expert IT & AI Consultation",
    "description": "Get in touch with enfycon. Our global presence ensures local excellence in delivering top-notch AI, cybersecurity, and Digital Engineering Solutions.",
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.enfycon.com/" },
        { "@type": "ListItem", "position": 2, "name": "Contact Us", "item": "https://www.enfycon.com/contact-us" }
      ]
    }
  },
  {
    "@type": "LocalBusiness",
    "@id": "https://www.enfycon.com/#organization",
    "name": "enfycon Inc",
    "image": "https://www.enfycon.com/images/logos/logo-large.webp",
    "telephone": "+1-201-201-7078",
    "email": "office@enfycon.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "3921 Long Prairie Road, Building 5",
      "addressLocality": "Flower Mound",
      "addressRegion": "TX",
      "postalCode": "75028",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 33.0537,
      "longitude": -97.0701
    },
    "url": "https://www.enfycon.com/contact-us",
    "priceRange": "$$"
  },
  {
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How can I get in touch with enfycon?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can reach enfycon by phone at +1 201.201.7078, by email at office@enfycon.com, or by submitting the contact form on this page. Our global offices are located in Flower Mound, TX (USA), Bhubaneswar and Hyderabad (India). We typically respond within one business day."
        }
      },
      {
        "@type": "Question",
        "name": "What happens after I submit the contact form?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Once you submit the contact form, an enfycon representative will review your inquiry and reach out within one business day to schedule an initial discovery call. During this call, we assess your needs and recommend a tailored solution roadmap at no obligation."
        }
      }
    ]
  }
];

export const CAREER_PAGE_SCHEMA = [
  {
    "@type": "WebPage",
    "@id": "https://www.enfycon.com/career/#webpage",
    "url": "https://www.enfycon.com/career",
    "name": "Careers at enfycon | Join Our Global Team",
    "description": "Build the future with enfycon. Explore open positions in AI, Digital Engineering Solutions, technology, and design.",
    "inLanguage": "en-US",
    "audience": {
      "@type": "Audience",
      "geographicArea": {
        "@type": "Country",
        "name": "United States"
      }
    },
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.enfycon.com/" },
        { "@type": "ListItem", "position": 2, "name": "Careers", "item": "https://www.enfycon.com/career" }
      ]
    }
  },
  {
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What career opportunities are available at enfycon?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon hires across a wide range of disciplines including software engineering, AI & machine learning, cloud & DevOps, cybersecurity, data science, digital marketing, IT recruiting, and GCC operations. We offer full-time, contract, and hybrid working arrangements across our US, India, and UAE offices."
        }
      },
      {
        "@type": "Question",
        "name": "What is the hiring process at enfycon?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "enfycon's hiring process consists of: (1) Application review, (2) an initial HR screening call, (3) a technical assessment or skills interview specific to the role, (4) a final interview with the hiring manager or team, and (5) an offer discussion. The end-to-end process typically takes 1-2 weeks."
        }
      },
      {
        "@type": "Question",
        "name": "Does enfycon offer remote or hybrid work options?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. enfycon offers flexible working arrangements including fully remote, hybrid, and on-site roles, depending on the position and team requirements. We prioritize outcomes over location, empowering our team members to work where they are most productive."
        }
      }
    ]
  }
];

export function buildJobPostingSchemas(jobs = []) {
  if (!Array.isArray(jobs) || jobs.length === 0) return [];
  return jobs.slice(0, 30).map((job) => {
    const isIndia = job.division === "india" || (job.country || "").toLowerCase() === "india";
    const postingId = `https://www.enfycon.com/career#${(job.cleanJobCode || job.jobCode || "").toLowerCase().replace(/[^a-z0-9]/g, "")}`;
    const datePosted = job.datePosted ? new Date(job.datePosted).toISOString().split("T")[0] : "2026-10-01";
    const validThrough = new Date(Date.now() + 90 * 86400000).toISOString().split("T")[0];

    const employmentType = (job.jobType || "").toLowerCase().includes("contract")
      ? "CONTRACTOR"
      : (job.jobType || "").toLowerCase().includes("part")
      ? "PART_TIME"
      : "FULL_TIME";

    return {
      "@type": "JobPosting",
      "@id": postingId,
      "title": job.title || "Technology Consultant",
      "description": job.summary || job.rawDescription || `Exciting career opening for ${job.title} at enfycon.`,
      "identifier": {
        "@type": "PropertyValue",
        "name": "enfycon",
        "value": job.cleanJobCode || job.jobCode || "ENFY-JOB"
      },
      "datePosted": datePosted,
      "validThrough": validThrough,
      "employmentType": employmentType,
      "hiringOrganization": {
        "@type": "Organization",
        "name": isIndia ? "enfycon India Private Limited" : "enfycon Inc",
        "sameAs": "https://www.enfycon.com",
        "logo": "https://www.enfycon.com/images/logos/logo-large.webp"
      },
      "jobLocation": {
        "@type": "Place",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": job.location || (isIndia ? "Bengaluru" : "Flower Mound"),
          "addressCountry": isIndia ? "IN" : "US"
        }
      },
      ...(job.isRemote || (job.location || "").toLowerCase().includes("remote") ? {
        "jobLocationType": "TELECOMMUTE",
        "applicantLocationRequirements": {
          "@type": "Country",
          "name": isIndia ? "India" : "United States"
        }
      } : {})
    };
  });
}

/**
 * Generates schema markup for a blog post.
 * @param {Object} post - The WordPress post object
 * @returns {Object} The schema object
 */
export function generateBlogSchema(post) {
  if (!post) return null;

  const url = `https://www.enfycon.com/blogs/${post.id}`;

  return [
    {
      "@type": "BlogPosting",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": url
      },
      "headline": post.title,
      "description": post.desc || post.title,
      "image": post.featuredImage || "https://www.enfycon.com/images/logos/logo-large.webp",
      "author": {
        "@type": "Organization",
        "name": "enfycon Editorial Team",
        "url": "https://www.enfycon.com/about"
      },
      "publisher": { "@id": "https://www.enfycon.com/#organization" },
      "datePublished": post.date || "2024-01-01",
      "dateModified": post.date || "2024-01-01"
    }
  ];
}

/**
 * Generates schema markup for a product page.
 * @param {Object} product - The product data object
 * @returns {Object} The schema object
 */
export function generateProductSchema(product) {
  if (!product) return null;

  const url = `https://www.enfycon.com/products/${product.id}`;

  return [
    {
      "@type": "SoftwareApplication",
      "@id": `${url}/#product`,
      "name": product.title,
      "description": product.desc,
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web",
      "provider": { "@id": "https://www.enfycon.com/#organization" },
      "offers": {
        "@type": "Offer",
        "url": url,
        "priceCurrency": "USD",
        "price": "0.00",
        "availability": "https://schema.org/InStock"
      }
    },
    {
      "@type": "WebPage",
      "@id": `${url}/#webpage`,
      "url": url,
      "name": product.metaTitle || `${product.title} | enfycon`,
      "description": product.metaDescription || product.desc,
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.enfycon.com/" },
          { "@type": "ListItem", "position": 2, "name": "Products", "item": "https://www.enfycon.com/products" },
          { "@type": "ListItem", "position": 3, "name": product.title, "item": url }
        ]
      }
    }
  ];
}

/**
 * Unified schema generator that combines organization, website, and page-specific schema
 * into a single @graph block. This is the optimal structure for SEO robots.
 * 
 * @param {Array|Object} pageSchema - Page-specific schema entities
 * @returns {Object} Unified JSON-LD schema
 */
export function getUnifiedSchema(pageSchema = []) {
  // Deep clone to prevent mutating global constants, filtering out null/undefined first
  const inputArr = Array.isArray(pageSchema) ? pageSchema : [pageSchema];
  const validArr = inputArr.filter(e => e !== null && e !== undefined);
  const pageEntities = JSON.parse(JSON.stringify(validArr));

  const graphEntities = [ORGANIZATION_SCHEMA, WEBSITE_SCHEMA, SITE_NAVIGATION_SCHEMA, ...SITE_NAVIGATION_ITEMS];

  // Find the primary WebPage entity to attach FAQs to, if any
  const webPageRef = pageEntities.find(e => e && (e["@type"] === "WebPage" || (Array.isArray(e["@type"]) && e["@type"].includes("WebPage"))));

  pageEntities.forEach(entity => {
    if (!entity) return;
    // 1. Process FAQPage
    if (entity["@type"] === "FAQPage") {
      const pageId = webPageRef ? (webPageRef["@id"] || "https://www.enfycon.com/#webpage") : "https://www.enfycon.com/#webpage";
      const baseUrl = pageId.split('#')[0];

      entity["@id"] = `${baseUrl}#faq`;
      entity.url = baseUrl;
      if (!entity.isPartOf) {
        entity.isPartOf = { "@id": "https://www.enfycon.com/#website" };
      }

      // Ensure we push it as its own entity so GSC recognizes the FAQPage cleanly
      graphEntities.push(entity);
      return;
    }

    // 2. Process BreadcrumbList
    if (entity.breadcrumb && entity.breadcrumb["@type"] === "BreadcrumbList") {
      const pageId = entity["@id"] || "https://www.enfycon.com/";
      const baseUrl = pageId.split('#')[0];
      const breadcrumbId = `${baseUrl}#breadcrumb`;

      const breadcrumbObj = {
        ...entity.breadcrumb,
        "@id": breadcrumbId
      };

      entity.breadcrumb = { "@id": breadcrumbId };
      graphEntities.push(breadcrumbObj);
    }

    graphEntities.push(entity);
  });

  return {
    "@context": "https://schema.org",
    "@graph": graphEntities
  };
}

/**
 * Generates schema markup for a job posting page.
 * Fully Google for Jobs compliant:
 * - Uses job.cleanJobCode for canonical URL (not job.id)
 * - Real datePosted from job.created
 * - validThrough = 90 days from datePosted
 * - jobLocationType: TELECOMMUTE for remote roles
 * - applicantLocationRequirements for US jobs
 * - directApply: true (in-page form)
 * - identifier block with job code
 * - HTML-stripped plain-text description
 *
 * @param {Object} job - The job data object from Ceipal API
 * @returns {Object} The unified schema object
 */
export function generateJobSchema(job) {
  if (!job) return getUnifiedSchema([]);

  // Use cleanJobCode for canonical SEO URL
  const cleanCode = job.cleanJobCode || (job.jobCode || "").replace(/\s+/g, "") || job.id;
  const url = `https://www.enfycon.com/career/${cleanCode}`;

  // Use real posting date from API, fall back to today
  const rawDate = job.created || job.datePosted;
  let datePosted;
  try {
    datePosted = rawDate
      ? new Date(rawDate).toISOString().split("T")[0]
      : new Date().toISOString().split("T")[0];
  } catch {
    datePosted = new Date().toISOString().split("T")[0];
  }

  // validThrough = 90 days from datePosted
  const validDate = new Date(datePosted);
  validDate.setDate(validDate.getDate() + 90);
  const validThrough = validDate.toISOString().split("T")[0];

  // Detect remote
  const locLower = (job.location || "").toLowerCase();
  const isRemote = job.isRemote || locLower.includes("remote");

  // Map Ceipal jobType → Google for Jobs employmentType enum
  const typeLower = (job.jobType || "").toLowerCase();
  let employmentType = "CONTRACTOR";
  if (typeLower.includes("full")) employmentType = "FULL_TIME";
  else if (typeLower.includes("part")) employmentType = "PART_TIME";
  else if (typeLower.includes("temp")) employmentType = "TEMPORARY";
  else if (typeLower.includes("intern")) employmentType = "INTERN";

  // Strip HTML tags from description for clean plain-text
  const cleanDesc = (job.rawDescription || job.summary || `Exciting opportunity for a ${job.title} at enfycon.`)
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  // Skills list for schema
  const skillsList = Array.isArray(job.skills) && job.skills.length > 0
    ? job.skills.join(", ")
    : "";

  // Location details
  const isIndia = job.division === "india" || locLower.includes("india") || locLower.includes("bhubaneswar") || locLower.includes("hyderabad") || locLower.includes("bengaluru") || locLower.includes("pune") || locLower.includes("mumbai") || locLower.includes("chennai") || locLower.includes("gurugram");
  const isUS = !isIndia;
  const city = isRemote ? "Remote" : (job.city || (isUS ? "Flower Mound" : "Bengaluru"));
  const region = isUS ? (job.state || "TX") : (job.state || "KA");
  const country = isUS ? "US" : "IN";
  const countryName = isUS ? "United States" : "India";

  return getUnifiedSchema([
    {
      "@type": "WebPage",
      "@id": `${url}/#webpage`,
      "url": url,
      "name": `${job.title} | Careers at enfycon`,
      "description": cleanDesc.slice(0, 300),
      "inLanguage": isUS ? "en-US" : "en-IN",
      "isPartOf": { "@id": "https://www.enfycon.com/#website" },
      "audience": {
        "@type": "Audience",
        "geographicArea": {
          "@type": "Country",
          "name": countryName
        }
      },
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.enfycon.com/" },
          { "@type": "ListItem", "position": 2, "name": "Careers", "item": "https://www.enfycon.com/career" },
          { "@type": "ListItem", "position": 3, "name": job.title, "item": url }
        ]
      }
    },
    {
      "@type": "JobPosting",
      "@id": `${url}/#jobposting`,
      "title": job.title,
      "description": cleanDesc,
      "datePosted": datePosted,
      "validThrough": validThrough,
      "directApply": true,
      "employmentType": employmentType,
      "identifier": {
        "@type": "PropertyValue",
        "name": isIndia ? "enfycon / EnfyJobs" : "enfycon",
        "value": job.jobCode || cleanCode,
      },
      "hiringOrganization": {
        "@type": "Organization",
        "name": isIndia ? "enfycon Domestic Staffing" : "enfycon Inc",
        "sameAs": "https://www.enfycon.com",
        "logo": "https://www.enfycon.com/images/logos/logo-large.webp"
      },
      ...(isRemote
        ? {
            "jobLocationType": "TELECOMMUTE",
            "applicantLocationRequirements": {
              "@type": "Country",
              "name": countryName
            },
            "jobLocation": {
              "@type": "Place",
              "address": {
                "@type": "PostalAddress",
                "addressCountry": country
              }
            }
          }
        : {
            "jobLocation": {
              "@type": "Place",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": city,
                "addressRegion": region,
                "addressCountry": country
              }
            }
          }
      ),
      ...(job.salaryRange && {
        "baseSalary": {
          "@type": "MonetaryAmount",
          "currency": isIndia ? "INR" : "USD",
          "value": {
            "@type": "QuantitativeValue",
            "value": job.salaryRange,
            "unitText": "YEAR"
          }
        }
      }),
      ...(skillsList && { "skills": skillsList }),
      ...(job.qualification && { "qualifications": job.qualification }),
      "url": url,
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": `What is the interview process for the ${job.title} position at enfycon?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `The hiring process for the ${job.title} role at enfycon includes: (1) Application review, (2) an HR screening call to discuss your background and expectations, (3) a technical or skills-based interview specific to the ${job.title} role, (4) a final interview with the hiring team, and (5) an offer discussion. The process typically takes 1–2 weeks end-to-end.`
          }
        },
        {
          "@type": "Question",
          "name": `What skills are required for the ${job.title} role at enfycon?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": skillsList
              ? `The ${job.title} position at enfycon requires expertise in: ${skillsList}. enfycon values both technical proficiency and a collaborative, growth-oriented mindset.`
              : `The ${job.title} position at enfycon requires relevant experience and demonstrated expertise in the core competencies of the role. Specific qualifications and preferred experience are detailed in the job description.`
          }
        }
      ]
    }
  ]);
}


/**
 * Generates full schema markup for a sub-service page.
 * Covers the 3-level URL: /services/[categoryId]/[serviceId]
 *
 * @param {Object} category  - The parent service category object from serviceCategories
 * @param {Object} service   - The specific sub-service object (contains .faqs, .title, etc.)
 * @returns {Object} Unified JSON-LD schema
 */
export function generateSubServiceSchema(category, service) {
  if (!category || !service) return getUnifiedSchema([]);

  const categoryUrl = `https://www.enfycon.com/services/${category.id}`;
  const serviceUrl = `${categoryUrl}/${service.id}`;

  return getUnifiedSchema([
    {
      "@type": "WebPage",
      "@id": `${serviceUrl}/#webpage`,
      "url": serviceUrl,
      "name": service.metaTitle || `${service.title} | enfycon`,
      "description": service.metaDescription || service.desc,
      "isPartOf": { "@id": "https://www.enfycon.com/#website" },
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.enfycon.com/" },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.enfycon.com/services" },
          { "@type": "ListItem", "position": 3, "name": category.name, "item": categoryUrl },
          { "@type": "ListItem", "position": 4, "name": service.title, "item": serviceUrl }
        ]
      }
    },
    {
      "@type": "Service",
      "@id": `${serviceUrl}/#service`,
      "name": service.title,
      "description": service.desc,
      "provider": { "@id": "https://www.enfycon.com/#organization" },
      "serviceType": category.name,
      ...(service.alternateNames?.length ? { "alternateName": service.alternateNames } : {}),
      "areaServed": ["United States", "India", "United Arab Emirates"],
      "url": serviceUrl
    },
    // Wire up the real FAQs already defined in servicesData.js
    ...(service.faqs?.length ? [{
      "@type": "FAQPage",
      "mainEntity": service.faqs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    }] : [])
  ]);
}
