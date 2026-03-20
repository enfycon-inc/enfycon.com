export const ORGANIZATION_SCHEMA = {
  "@type": "Organization",
  "@id": "https://www.enfycon.com/#organization",
  "name": "Enfycon Inc",
  "legalName": "Enfycon India Private Limited",
  "url": "https://www.enfycon.com",
  "logo": {
    "@type": "ImageObject",
    "url": "https://www.enfycon.com/images/logos/logo-large.webp",
    "width": 400,
    "height": 100
  },
  "image": "https://www.enfycon.com/images/logos/logo-large.webp",
  "description": "Enfycon is a global technology and talent partner specializing in AI-driven digital transformation, IT professional staffing, cybersecurity, GCC setup, and enterprise solutions.",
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
      "streetAddress": "Unit No. 308 & 309, Jains Sadguru Image's Capital Park, Madhapur",
      "addressLocality": "Hyderabad",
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
    "IT Staffing",
    "Global Capability Centers",
    "Cybersecurity",
    "Digital Transformation",
    "Data Analytics",
    "Digital Marketing"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Enfycon Services",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "IT Professional Staffing" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Custom Professional AI Services" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Global Capability Center Setup" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Cybersecurity Services" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Data & Analytics" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Digital Marketing Services" } }
    ]
  }
};

export const HOMEPAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.enfycon.com/#webpage",
      "url": "https://www.enfycon.com/",
      "name": "Enfycon | Enterprise AI, Cybersecurity & IT Staffing Solutions",
      "description": "Enfycon accelerates your digital future with AI-driven innovation, IT staffing, cybersecurity, and GCC setup solutions for enterprises worldwide.",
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
          "name": "What services does Enfycon Inc offer?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Enfycon Inc is a global technology and talent partner specializing in AI-driven digital transformation. Our services include IT Professional Staffing, Custom Professional AI Services, Data & Analytics, Cybersecurity Services, Digital Marketing, and Global Capability Center (GCC) setup in India."
          }
        },
        {
          "@type": "Question",
          "name": "What is Enfycon's mission and vision?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our mission is to enable enterprises to become intelligent, agile, and future-ready by delivering world-class technology, talent, and AI-driven solutions. We create lasting value for clients, employees, partners, and communities using technology responsibly."
          }
        },
        {
          "@type": "Question",
          "name": "Where does Enfycon operate?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Enfycon operates across three major regions — USA (Flower Mound, TX), India (Bhubaneswar and Hyderabad), and UAE. We serve global clients across these and other markets."
          }
        },
        {
          "@type": "Question",
          "name": "What is Enfycon's track record?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "With over 20 years of experience, Enfycon has achieved a 98% client satisfaction rate and serves clients across USA, India, and UAE, with a mission to digitally transform over a million businesses worldwide."
          }
        },
        {
          "@type": "Question",
          "name": "How do I get started with Enfycon?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Simply reach out via our contact form at enfycon.com/contact-us or call +1 201.201.7078. We'll schedule a consultation to discuss your digital transformation needs."
          }
        }
      ]
    }
  ]
};

export const ABOUT_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://www.enfycon.com/about/#webpage",
      "url": "https://www.enfycon.com/about",
      "name": "About Enfycon | Our Story, Leadership & Values",
      "description": "Learn about Enfycon's journey, leadership team, core values, and what drives us forward in the digital age.",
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
      "@type": "Organization",
      "@id": "https://www.enfycon.com/#organization",
      "name": "Enfycon Inc",
      "foundingDate": "2004",
      "description": "Enfycon is a global technology and talent partner specializing in AI-driven digital transformation.",
      "slogan": "Accelerating your digital future with AI-driven innovation and engineering excellence.",
      "award": "98% Client Satisfaction Rate",
      "numberOfEmployees": {
        "@type": "QuantitativeValue",
        "minValue": 50,
        "maxValue": 500
      }
    }
  ]
};

export const GCC_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.enfycon.com/global-capability-center/#webpage",
      "url": "https://www.enfycon.com/global-capability-center",
      "name": "Global Capability Center (GCC) Setup in India | Enfycon",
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
      "description": "Enfycon India enables global organizations to establish and scale their Global Capability Centers (GCCs) in India with speed, control, and cost efficiency. Launch in 2–4 weeks with fully managed infrastructure, hiring, and operations.",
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
          "name": "How fast can Enfycon set up a GCC in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Enfycon can launch a fully operational Global Capability Center in India in 2–4 weeks, with the average team going live in under 21 days. This includes office infrastructure, IT setup, hiring, and compliance."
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
          "name": "What types of teams can Enfycon build for my GCC?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Enfycon builds IT & engineering support centers, non-IT back office operations, recruitment & staffing delivery centers, finance & HR shared services, customer support teams, and program governance teams."
          }
        },
        {
          "@type": "Question",
          "name": "Where are Enfycon's GCC facilities located in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Enfycon operates GCC facilities in Bhubaneswar (N4/345, Block N4, IRC Village, Odisha 751015) and Hyderabad (Unit No. 308 & 309, Jains Sadguru Image's Capital Park, Madhapur, Hyderabad 500084)."
          }
        },
        {
          "@type": "Question",
          "name": "Do I maintain control over my GCC team?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. You maintain 100% operational control over your teams, processes, and deliverables. Enfycon provides the infrastructure and support platform while you drive the outcomes."
          }
        }
      ]
    },
    {
      "@type": "HowTo",
      "name": "How to Set Up a GCC in India with Enfycon",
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
  ]
};

export const WEBSITE_SCHEMA = {
  "@type": "WebSite",
  "@id": "https://www.enfycon.com/#website",
  "url": "https://www.enfycon.com",
  "name": "Enfycon",
  "description": "Enterprise AI, Cybersecurity & IT Staffing Solutions",
  "publisher": { "@id": "https://www.enfycon.com/#organization" },
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://www.enfycon.com/blogs?search={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  },
  "inLanguage": "en-US"
};

export const GLOBAL_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [ORGANIZATION_SCHEMA, WEBSITE_SCHEMA]
};

export const IT_STAFFING_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.enfycon.com/services/it-professional-staffing/#webpage",
      "url": "https://www.enfycon.com/services/it-professional-staffing",
      "name": "IT Professional Staffing Services | Enfycon",
      "description": "Connect with top-tier IT talent to power your digital transformation. Enfycon provides skilled technology professionals across all domains for US and domestic markets.",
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
      "description": "Enfycon connects businesses with top-tier IT talent to power digital transformation. We provide skilled professionals across all technology domains for US staffing, domestic IT staffing, and offshore dedicated teams.",
      "provider": { "@id": "https://www.enfycon.com/#organization" },
      "serviceType": "IT Staffing & Technology Recruitment",
      "areaServed": ["United States", "India"],
      "offers": [
        {
          "@type": "Offer",
          "name": "US IT Staffing",
          "description": "Technology hiring solutions for the US market — contract, contract-to-hire, and full-time placements.",
          "url": "https://www.enfycon.com/services/it-professional-staffing/us-it-staffing"
        },
        {
          "@type": "Offer",
          "name": "Domestic IT Staffing",
          "description": "IT staffing solutions for the domestic Indian market.",
          "url": "https://www.enfycon.com/services/it-professional-staffing/domestic-it-staffing"
        },
        {
          "@type": "Offer",
          "name": "Offshore Dedicated Teams",
          "description": "Build dedicated offshore technology teams integrated with your global operations.",
          "url": "https://www.enfycon.com/services/it-professional-staffing/offshore-dedicated-teams"
        }
      ]
    }
  ]
};

export const AI_SERVICES_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.enfycon.com/services/ai-allied-services/#webpage",
      "url": "https://www.enfycon.com/services/ai-allied-services",
      "name": "Custom Professional AI Services | Enfycon",
      "description": "Transform your business with cutting-edge AI solutions. Enfycon builds intelligent systems using machine learning, agentic AI, and AI-first platform engineering.",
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
      "description": "Enfycon harnesses machine learning and emerging technologies to build intelligent systems that automate processes, enhance decision-making, and drive innovation across enterprises.",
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
    }
  ]
};

export const CYBERSECURITY_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.enfycon.com/services/cybersecurity-services/#webpage",
      "url": "https://www.enfycon.com/services/cybersecurity-services",
      "name": "Cybersecurity Services | Enfycon",
      "description": "Protect your digital assets with Enfycon's enterprise-grade cybersecurity solutions including security assessment, threat detection, and compliance frameworks.",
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
      "description": "Enfycon's cybersecurity experts implement robust defense strategies, threat detection systems, and compliance frameworks to safeguard businesses from evolving threats.",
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
    }
  ]
};

export const DATA_ANALYTICS_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.enfycon.com/services/data-analytics/#webpage",
      "url": "https://www.enfycon.com/services/data-analytics",
      "name": "Data & Analytics Services | Enfycon",
      "description": "Unlock the power of your data with Enfycon's advanced analytics — data engineering, predictive modeling, and visualizations that drive better business decisions.",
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
    }
  ]
};

/**
 * Returns the schema object for a given service ID.
 * @param {string} id - The service category ID
 * @returns {Object|null} The schema object or null if not found
 */
export function getServiceSchema(id) {
  switch (id) {
    case "it-professional-staffing":
      return IT_STAFFING_SCHEMA;
    case "ai-allied-services":
      return AI_SERVICES_SCHEMA;
    case "cybersecurity-services":
      return CYBERSECURITY_SCHEMA;
    case "data-analytics":
      return DATA_ANALYTICS_SCHEMA;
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
  
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}/#webpage`,
        "url": url,
        "name": industry.metaTitle || `${industry.title} Solutions | Enfycon`,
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
      }
    ]
  };
}

export const CONTACT_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.enfycon.com/contact-us/#webpage",
      "url": "https://www.enfycon.com/contact-us",
      "name": "Contact Enfycon | Get Expert IT & AI Consultation",
      "description": "Get in touch with Enfycon. Our global presence ensures local excellence in delivering top-notch AI, cybersecurity, and staffing solutions.",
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
      "name": "Enfycon Inc",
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
      "priceRange": "$$$"
    }
  ]
};

export const CAREER_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.enfycon.com/career/#webpage",
      "url": "https://www.enfycon.com/career",
      "name": "Careers at Enfycon | Join Our Global Team",
      "description": "Build the future with Enfycon. Explore open positions in US IT staffing, AI, engineering, and design.",
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.enfycon.com/" },
          { "@type": "ListItem", "position": 2, "name": "Careers", "item": "https://www.enfycon.com/career" }
        ]
      }
    }
  ]
};

/**
 * Generates schema markup for a blog post.
 * @param {Object} post - The WordPress post object
 * @returns {Object} The schema object
 */
export function generateBlogSchema(post) {
  if (!post) return null;

  const url = `https://www.enfycon.com/blogs/${post.id}`;
  
  return {
    "@context": "https://schema.org",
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
      "name": "Enfycon Editorial Team",
      "url": "https://www.enfycon.com/about"
    },
    "publisher": { "@id": "https://www.enfycon.com/#organization" },
    "datePublished": post.date || "2024-01-01",
    "dateModified": post.date || "2024-01-01"
  };
}

/**
 * Generates schema markup for a product page.
 * @param {Object} product - The product data object
 * @returns {Object} The schema object
 */
export function generateProductSchema(product) {
  if (!product) return null;

  const url = `https://www.enfycon.com/products/${product.id}`;
  
  return {
    "@context": "https://schema.org",
    "@graph": [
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
        "name": product.metaTitle || `${product.title} | Enfycon`,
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
    ]
  };
}
