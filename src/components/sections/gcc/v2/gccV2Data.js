const HERO_IMG =
  "/images/gcc/hero/WhatsApp Image 2026-03-31 at 00.06.42 (2).jpeg";

const ABOUT_IMG =
  "/images/gcc/hero/steptodown.com674779.jpg";

const FACILITY_IMG =
  "/images/gcc/hero/WhatsApp Image 2026-03-31 at 00.06.45.jpeg";

const CAPABILITIES_IMG =
  "/images/gcc/hero/WhatsApp Image 2026-03-31 at 00.06.44 (2).jpeg";

export const gccV2HeroContent = {
  badge: "Odisha's Premier GCC Launchpad",
  badgeIcon: "🚀",
  titlePrefix: "Your Strategic",
  titleAccent: "Global Capability Center",
  titleSuffix: "Enablement Partner",
  description:
    "We enable global organizations to establish and scale their GCCs in India with speed, control, and cost efficiency. Innovation powered by technology.",
  primaryAction: {
    href: "#gcc-v2-contact",
    label: "Start Your GCC Journey →",
  },
  secondaryAction: {
    label: "View Success Stories",
  },
  stat: {
    icon: "⚡",
    value: "90 Days",
    label: "Fast-Track Setup",
  },
  image: {
    src: HERO_IMG,
    alt: "Modern corporate hub",
  },
};

export const gccV2AboutContent = {
  eyebrow: "About Us",
  headline: "We handle the complexity, you focus on business outcomes.",
  paragraphs: [
    "enfycon enables global organizations to establish and scale their Global Capability Centers (GCCs) in India with speed, control, and cost efficiency.",
    "We act as a strategic facility and operations partner, helping multinational companies build offshore capabilities without the complexity of setting up and managing infrastructure independently.",
  ],
  image: {
    src: ABOUT_IMG,
    alt: "Global team collaboration",
  },
  readySpace: {
    heading: "Ready-to-Move GCC Space",
    description:
      "We currently offer a 40,000 sq. ft. premium office environment designed specifically for GCC standards.",
    rows: [
      {
        className: "gcc-v2-ready-row",
        imageClassName: "ready-image-wrap ready-image-wrap--right-rounded",
        image: {
          src: FACILITY_IMG,
          alt: "Office space ready for your team",
        },
        feature: {
          wrapOrder: "image-first",
          crescentClassName: "feature-crescent crescent--orange",
          titleClassName: "text-orange",
          title: "SCALABLE",
          description: "Designed to accommodate<br/>growing teams",
        },
      },
      {
        className: "gcc-v2-ready-row gcc-v2-ready-row--reverse",
        imageClassName: "ready-image-wrap ready-image-wrap--left-rounded",
        image: {
          src: CAPABILITIES_IMG,
          alt: "Collaborative workspace deployment",
        },
        feature: {
          wrapOrder: "feature-first",
          crescentClassName: "feature-crescent crescent--pink",
          titleClassName: "text-blue",
          title: "IMMEDIATE<br/>DEPLOYMENT",
          description: 'Reduce your<br/>"Time-to-Market"<br/>to zero.',
        },
      },
    ],
  },
};

export const gccV2Pillars = [
  {
    icon: "🏢",
    title: "Fully Managed GCC Infrastructure",
    items: [
      "Ready-to-use office spaces (40,000 sq. ft. flagship)",
      "Enterprise-grade IT infrastructure and secure environments",
      "Scalable seating capacity and business continuity setup",
    ],
  },
  {
    icon: "👥",
    title: "Talent Enablement Support",
    items: [
      "Assistance with hiring and onboarding",
      "Workforce management support",
      "Seamless integration with your global teams",
    ],
  },
  {
    icon: "⚙️",
    title: "Build-Operate-Support Model",
    items: [
      "Rapid GCC setup within weeks",
      "Operational support and governance",
      "Transition flexibility: independent or managed",
    ],
  },
  {
    icon: "⚖️",
    title: "Compliance & Administration",
    items: [
      "Local compliance and regulatory support",
      "Payroll and HR operations (as required)",
      "Corporate governance support",
    ],
  },
];

export const gccV2PillarsContent = {
  eyebrow: "What We Do",
  heading: "Our Four Core Pillars",
  description:
    "End-to-end support for organizations looking to build or expand their GCC operations in India.",
};

export const gccV2AdvantageRows = [
  {
    feature: "Speed to Market",
    advantage: "Launch faster without long construction or setup cycles.",
  },
  {
    feature: "Cost Efficiency",
    advantage: "Avoid large upfront CAPEX in infrastructure.",
  },
  {
    feature: "Scalability",
    advantage: "Dynamically expand or optimize based on business demand.",
  },
  {
    feature: "Operational Control",
    advantage: "Maintain full control over your teams and deliverables.",
  },
  {
    feature: "India Advantage",
    advantage: "Leverage a massive talent pool across IT and non-IT domains.",
  },
];

export const gccV2AdvantageContent = {
  eyebrow: "Why enfycon",
  heading: "The enfycon Advantage",
  tableHeaders: {
    feature: "Feature",
    advantage: "The enfycon Advantage",
  },
};

export const gccV2Capabilities = [
  "IT & Engineering Support",
  "Non-IT Back Office",
  "Recruitment & Staffing",
  "Finance & HR Services",
  "Customer Support",
];

export const gccV2CapabilitiesContent = {
  title: "Our Capabilities",
  description:
    "We cater to a diverse range of business functions, ensuring your offshore team feels like a natural extension of your headquarters:",
  cards: [
    {
      src: "/images/gcc/cap/it-and-engineering.jpg",
      alt: "IT and engineering collaboration workspace",
      title: "IT & Engineering Support",
      description:
        "Build product, platform, and engineering teams that integrate seamlessly with your global delivery model.",
    },
    {
      src: "/images/gcc/cap/non-it-back-office.jpg",
      alt: "Non-IT back office operations team",
      title: "Non-IT Back Office",
      description:
        "Streamline documentation, operations, and process-heavy functions with dependable shared services support.",
    },
    {
      src: "/images/gcc/cap/recruiment.jpg",
      alt: "Recruitment and talent enablement environment",
      title: "Recruitment & Staffing",
      description:
        "Access structured hiring support to scale specialist teams quickly and confidently in Odisha.",
    },
    {
      src: "/images/gcc/cap/finance.jpg",
      alt: "Finance, staffing, and business services workspace",
      title: "Finance & HR Services",
      description:
        "Support payroll, people operations, and business administration with coordinated local execution.",
    },
    {
      src: "/images/gcc/cap/customer-supports.jpg",
      alt: "Customer support professionals at work",
      title: "Customer Support",
      description:
        "Deliver responsive customer experiences through trained teams aligned to your service standards.",
    },
  ],
};

export const gccV2Models = [
  {
    title: "Dedicated GCC Setup",
    sub: "Fully customized for your organization",
    variant: "model-circle--primary",
  },
  {
    title: "Shared Facility Model",
    sub: "Cost-effective plug-and-play setup",
    variant: "model-circle--secondary",
  },
  {
    title: "Hybrid Model",
    sub: "A blend of managed services and client control",
    variant: "model-circle--tertiary",
  },
];

export const gccV2ModelsContent = {
  title: "ENGAGEMENT MODELS",
};

export const gccV2ProcessContent = {
  eyebrow: "The Process",
  heading: "Our Strategic Approach",
  description:
    "A proven 5-step roadmap to building your global dream team in Odisha.",
  image: {
    src: "/images/gcc/hero/office-spacce.jpg",
    alt: "Strategic Infrastructure",
  },
};

export const gccV2Steps = [
  {
    num: 1,
    color: "#4361ee",
    title: "Consult",
    desc: "Understand your specific business needs.",
  },
  {
    num: 2,
    color: "#e88024",
    title: "Design",
    desc: "Architect the GCC structure and workflow.",
  },
  {
    num: 3,
    color: "#4361ee",
    title: "Deploy",
    desc: "Setup infrastructure utilizing our 40,000 sq. ft. space.",
  },
  {
    num: 4,
    color: "#e88024",
    title: "Enable",
    desc: "Support hiring and team buildout.",
  },
  {
    num: 5,
    color: "#4361ee",
    title: "Scale",
    desc: "Provide ongoing support and expansion capacity.",
  },
];

export const gccV2CtaContent = {
  heading: "Ready to Build Your Global Future?",
  description:
    "Join the ranks of global leaders leveraging Odisha's potential with enfycon as your trusted partner.",
  primaryAction: {
    label: "Schedule a Consultation",
  },
  secondaryAction: {
    label: "Download Brochure",
  },
};
