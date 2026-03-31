const HERO_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDM4MwSAq3PXNWEV3GxUZcBfmWXCBMoFedJt2dcXb49Y8DgxnDuYZYxrtz3v4uxNMcunxn9dxeumN2P03e_ouJG87b8LisToTYniSWIPdqoJgOSOOHLgy9skyejQUA0zbY14OelQ7J3ZnNOuHD1CMWa6cY05xoQ7JeZiafsvqo2a3zEGwghk7_WR--xYW46JxDzuI9W0YVEhb084W1CYqBEr-qIDIBN_BBCwXwRiZSLT0fI9V_Cun3rhw9nBrVvw-Nz7IuwFbRG4Q";

const ABOUT_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCEcnPd2B5poLtZN2Hq6eaIspTsbgtvohizh-IPf8x0WnpxnLMGAq4Xq11ZqeNikh9EunXnqTZCBekgDpbPmf3CwvyD1FptLmQyr7hs-yT9OWNIvHpjVzdwrJkOBAVBTH6fjt8T8cvOte6oeJZ1UKRgoGxz8aw65i5xy9fT9_jpx9-XbXhphCoaHYKH3qs4oDs-a74YD2PdlpPr-ovqLCAW-fg14uB_dH_ud6p-1bGX_WZDgPr-6xiB9b-3s-4Fu7QXTFrdXVWV6A";

const FACILITY_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBNAm8xoR-WQUnZYmidriKeOeT5rfP_wq-Ho_J0MFxrbMvc6Pa4WlSeYujtIV7WCPSM1u1Skm6r1xYMmy1b5MObslxpnuS19jGnzW0m_OmQgozKwOi06Hp6ZmIax49QHwt_cAEUZxyYk59UjlQCElelWI-mBM1cGJfp7w1mJQgqCk5rlWQYJRdHy8fVzrNlEaX7ppceEeiBR7cLtEwzfthMHJPzLOxTRX8QHcj5uHAL7yE5nlMZBFbN_3qs5wJRiYfc4sr624DOsA";

const CAPABILITIES_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCOW5Nw5gPLht-X7zOr4duvGYnEH34H17aJDgqBSUu7NO0ZW54PVTF7wZex5eWiHAhm5J9hNPUDywUTNeuj3vJJu-81dbK8ggHtZmIytgz1sjmXtP2fhWqVzQSY7DrNeHQrL79JVHCwheJvOaX08m378x3RkxHSjLDk6Zok4aKczNrDD0x9Es6a09taKCLPqpwvLS7LBvP63i2jSiwTGIvgvMe0782CO55D0a1pKtzYsawJ1EfcCGjIDyzwI_F91loEscY4AgNNAg";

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
    "Enfycon enables global organizations to establish and scale their Global Capability Centers (GCCs) in India with speed, control, and cost efficiency.",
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
  image: {
    src: CAPABILITIES_IMG,
    alt: "Technology and human integration",
  },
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

export const gccV2ProcessContent = {
  eyebrow: "The Process",
  heading: "Our Strategic Approach",
  description:
    "A proven 5-step roadmap to building your global dream team in Odisha.",
  image: {
    src: "/images/gcc/hero/WhatsApp Image 2026-03-31 at 00.06.45.jpeg",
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
    "Join the ranks of global leaders leveraging Odisha's potential with Enfycon as your trusted partner.",
  primaryAction: {
    label: "Schedule a Consultation",
  },
  secondaryAction: {
    label: "Download Brochure",
  },
};
