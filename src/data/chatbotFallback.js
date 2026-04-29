// ============================================================
//  enfycon Chatbot – Fallback Knowledge Base
//  Use this when Supabase API call fails to fetch company_knowledge
// ============================================================

export const FALLBACK_KNOWLEDGE = [
  {
    topic: "Company Overview",
    content:
      "Name: enfycon Inc  Mission: Empowering enterprises to become intelligent, agile, and future-ready.  Founded: 2018 by Ashutosh Dash.  Type: Global technology and talent partner specializing in AI-driven digital transformation across the USA, India, and UAE.",
  },
  {
    topic: "What does enfycon do",
    content:
      "enfycon does three core things: (1) Technology Hiring – placing skilled IT professionals across North America; (2) AI & Digital Transformation – building AI products, data platforms, and custom software; (3) Managed IT Services – end-to-end IT management. Industries served: Banking, Healthcare, Finance, Legal, Logistics, Manufacturing, Supply Chain.",
  },
  {
    topic: "Services",
    content:
      "enfycon services: IT Staffing (contract/C2H/direct hire), AI & Digital Transformation, Data Analytics, Cybersecurity, Digital Marketing, Global Capability Center (GCC) Setup, MSP/VMS Workforce Management, Cloud & App Development, Legal Tech, Supply Chain Optimization, HR Tech.",
  },
  {
    topic: "Locations",
    content:
      "HQ: 3921 Long Prairie Road, Building 5, Flower Mound, TX 75028, USA | +1 (201) 201-7078 | office@enfycon.com. India ODC: N4/345, Block N4, IRC Village, Bhubaneswar, Odisha 751015 | +91 674 351 3070 | odc@enfycon.com. Also present in UAE.",
  },
  {
    topic: "Contact Information",
    content:
      "Email: office@enfycon.com  Phone: +1 (201) 201-7078  HQ: Flower Mound, TX, USA  India ODC: Bhubaneswar, Odisha | odc@enfycon.com | +91 674 351 3070  Website: www.enfycon.com",
  },
  {
    topic: "Leadership",
    content:
      "CEO & Founder: Ashutosh Dash. Founded enfycon in 2018 to build a trusted technology partner that delivers world-class technology while staying deeply human. Expanded the company across USA, India, and UAE.",
  },
  {
    topic: "FAQ: gcc, global capability center, setup",
    content:
      "enfycon is a leader in GCC Enablement. It helps enterprises set up offshore capability centers — handling talent acquisition, infrastructure, compliance, and operations — enabling cost-effective tech team scaling in India.",
  },
  {
    topic: "FAQ: ai, products, tools",
    content:
      "enfycon AI services: AI chatbots & virtual assistants, predictive analytics, ML model development, intelligent document processing, AI automation, and custom AI product development across banking, healthcare, and legal tech.",
  },
  {
    topic: "FAQ: staffing, hiring, recruitment",
    content:
      "enfycon provides IT staffing (contract, C2H, direct hire), MSP/VMS government staffing (AGSG division), and light industrial staffing. Domains: Cloud, ERP, Data Engineering, App Dev, BI, Cybersecurity.",
  },
  {
    topic: "FAQ: career, resume, interview, fit",
    content:
      "enfycon's Accelerator Career Path helps tech professionals with resume building, interview coaching, and placement into contract and full-time roles across the USA. Employee benefits include health insurance, 401k, and paid vacation.",
  },
  {
    topic: "FAQ: contact, email, office, help, support",
    content:
      "Reach enfycon at: office@enfycon.com | +1 (201) 201-7078 | India: odc@enfycon.com | +91 674 351 3070. Visit www.enfycon.com for more.",
  },
  {
    topic: "FAQ: cybersecurity",
    content:
      "enfycon offers enterprise cybersecurity: threat detection, defense strategy, risk management, and compliance frameworks to safeguard business digital assets.",
  },
  {
    topic: "FAQ: data analytics",
    content:
      "enfycon builds data pipelines, BI dashboards, predictive models, and visualization platforms that turn raw data into actionable business insights.",
  },
  {
    topic: "FAQ: digital marketing",
    content:
      "enfycon Digital Marketing: SEO, paid advertising, content strategy, and AI-optimized campaigns for measurable, scalable growth.",
  },
  {
    topic: "Company Values",
    content:
      "enfycon values: Excellence, Empathy, Innovation, Integrity, and Community Impact (food drives, clothing donations, education scholarships).",
  },
  {
    topic: "FAQ: pricing, cost, engagement model",
    content:
      "enfycon offers flexible engagement models tailored to client needs: Time & Material, Fixed Price, and Managed Services retainer. For specific pricing, contact the sales team at office@enfycon.com or call +1 (201) 201-7078 for a consultation.",
  },
  {
    topic: "FAQ: about enfycon, who are you, company background",
    content:
      "enfycon Inc is a global tech company founded in 2018 by Ashutosh Dash. HQ in Flower Mound, Texas with offices in Bhubaneswar India and UAE. Specializes in IT staffing, AI transformation, cybersecurity, data analytics, and managed IT services.",
  },
];

// ============================================================
//  Helper: search fallback knowledge by weighted keyword match
//  Returns top-3 most relevant rows as a formatted context string
// ============================================================
export function searchFallback(query) {
  const q = query.toLowerCase();
  const scored = FALLBACK_KNOWLEDGE.map((row) => {
    const topicMatch = row.topic.toLowerCase().includes(q) ? 3 : 0;
    const contentMatch = row.content.toLowerCase().includes(q) ? 2 : 0;
    // keyword token match
    const tokens = q.split(/\s+/);
    const tokenHits = tokens.filter(
      (t) =>
        t.length > 2 &&
        (row.topic.toLowerCase().includes(t) ||
          row.content.toLowerCase().includes(t))
    ).length;
    return { ...row, score: topicMatch + contentMatch + tokenHits };
  });
  return scored
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3); // return top 3 matches
}

// ============================================================
//  Helper: get fallback context string for Gemini system prompt
// ============================================================
export function getFallbackContext(query) {
  const results = searchFallback(query);
  if (results.length === 0) {
    // Return all knowledge as context if no match
    return FALLBACK_KNOWLEDGE.map((r) => `${r.topic}: ${r.content}`).join("\n");
  }
  return results.map((r) => `${r.topic}: ${r.content}`).join("\n");
}
