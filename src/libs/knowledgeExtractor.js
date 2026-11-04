import { productsData } from "@/data/productsData";
import { serviceCategories } from "@/data/servicesData";
import { industriesData } from "@/data/industriesData";
import { philosophyData } from "@/data/philosophyData";
import { csrData } from "@/data/csrData";

export function getFormattedCompanyKnowledge() {
  const knowledge = [];

  // 1. Core Company Overview & Leadership
  knowledge.push(
    {
      topic: "Company Overview",
      content:
        "enfycon Inc is a global technology and talent partner specializing in AI-driven digital transformation, Global Capability Center (GCC) enablement, custom software development, and digital engineering. Founded in 2018 by Ashutosh Dash. Global HQ in Flower Mound, Texas with major operations across the USA, India, and UAE.",
    },
    {
      topic: "Leadership & Founder",
      content:
        "Ashutosh Dash is the Founder & CEO of enfycon Inc, bringing over 20 years of technology leadership experience. Ashutosh founded enfycon in 2018 with a vision to combine cutting-edge AI and digital capabilities with human-centric corporate excellence.",
    },
    {
      topic: "Global Locations & Offices",
      content:
        "enfycon operates global office locations across North America and India:\n" +
        "• Texas HQ (USA): 3921 Long Prairie Road, Building 5, Flower Mound, TX 75208 | Phone: +1 201.201.7878 | Email: texas@enfycon.com / office@enfycon.com\n" +
        "• Vizag Office (India): Hill No 2, Plot C2, IT PARK Rushikonda, Visakhapatnam, Andhra Pradesh 530048 | Phone: +91 6372770193 | Email: vizag@enfycon.com\n" +
        "• Bhubaneswar ODC (India): N4/345, Block N4, IRC Village, Bhubaneswar, Odisha 751015 | Phone: +91 6372770193 | Email: odc@enfycon.com\n" +
        "• Hyderabad Office (India): Unit 308 & 309, Jains Sadguru Capital Park, Madhapur, Hyderabad, Telangana 500084 | Phone: +91 6372770193 | Email: hyderabad@enfycon.com\n" +
        "• Ohio Office (USA): 6500 Emerald Parkway, Suite 100, Dublin, OH 43016 | Phone: +1 216.888.3007 | Email: ohio@enfycon.com\n" +
        "• Delaware Office (USA): 112 Capitol Trail, Suite A33, Newark, DE 19711 | Phone: +1 302.273.1130 | Email: delaware@enfycon.com\n" +
        "• UAE Presence: Middle East expansion serving regional enterprise clients.",
    },
    {
      topic: "Contact Information",
      content:
        "General Inquiries: office@enfycon.com | USA Phone: +1 (201) 201-7078\n" +
        "India ODC & Operations: odc@enfycon.com | India Phone: +91 6372770193 / +91 674 351 3070\n" +
        "Vizag Office: vizag@enfycon.com | Hyderabad Office: hyderabad@enfycon.com\n" +
        "Website: https://www.enfycon.com",
    },
    {
      topic: "GCC Enablement (Global Capability Centers)",
      content:
        "enfycon empowers global enterprises to set up and scale offshore Capability Centers in India. Key hubs include Bhubaneswar (40,000 sq. ft. ready facility), Vizag IT Park Rushikonda, and Hyderabad. enfycon manages talent acquisition, workplace infrastructure, legal compliance, and 24/7 operations, enabling clients to build high-performing engineering teams with up to 60% operational cost savings.",
    }
  );

  // 2. AI Products Ecosystem (Dynamic from productsData)
  if (Array.isArray(productsData)) {
    productsData.forEach((product) => {
      const title = product.title || product.id;
      const desc = product.desc || (Array.isArray(product.longDesc) ? product.longDesc[0] : "");
      const tagline = product.tagline ? ` (${product.tagline})` : "";
      
      const keyBenefits = Array.isArray(product.benefits)
        ? " Key Benefits: " + product.benefits.map((b) => b.title).join(", ") + "."
        : "";

      knowledge.push({
        topic: `Product: ${title}`,
        content: `${title}${tagline}: ${desc}${keyBenefits} URL: https://www.enfycon.com/products/${product.id}`,
      });
    });
  }

  // 3. Services Categories & Offerings (Dynamic from serviceCategories)
  if (Array.isArray(serviceCategories)) {
    serviceCategories.forEach((category) => {
      const catName = category.title || category.name || category.id;
      const desc = category.desc || category.description || category.metaDescription || "";
      const subServicesList = Array.isArray(category.services)
        ? category.services.map((s) => s.title || s.name).filter(Boolean).join("; ")
        : "";

      knowledge.push({
        topic: `Service Category: ${catName}`,
        content: `enfycon ${catName}: ${desc}${subServicesList ? ` Key Offerings: ${subServicesList}.` : ""} URL: https://www.enfycon.com/services/${category.id}`,
      });

      if (Array.isArray(category.services)) {
        category.services.forEach((sub) => {
          const subTitle = sub.title || sub.name;
          const subDesc = sub.desc || sub.description || sub.overview || sub.contextDescription || "";
          if (subTitle && subDesc) {
            knowledge.push({
              topic: `Service Offering: ${subTitle}`,
              content: `${subTitle} (under ${catName}): ${subDesc}`,
            });
          }
        });
      }
    });
  }

  // 4. Industry Verticals (Dynamic from industriesData)
  if (Array.isArray(industriesData)) {
    industriesData.forEach((ind) => {
      const title = ind.title || ind.id;
      const overview = ind.overview?.text || ind.hero?.text || "";
      knowledge.push({
        topic: `Industry Solution: ${title}`,
        content: `enfycon ${title} Solutions: ${overview} URL: https://www.enfycon.com/industries/${ind.id}`,
      });
    });
  }

  // 5. Corporate Philosophy
  if (philosophyData && philosophyData.approach) {
    const pDesc = philosophyData.approach.description || "";
    const mantra = philosophyData.approach.mantra
      ? `${philosophyData.approach.mantra.line1} ${philosophyData.approach.mantra.line2} ${philosophyData.approach.mantra.line3} ${philosophyData.approach.mantra.line4}`
      : "";

    knowledge.push({
      topic: "Corporate Philosophy & Pillars",
      content: `The enfycon Thought: "${mantra}" ${pDesc} Core Pillars: Cognitive Excellence (Pragya), Architectural Integrity, Disciplined Innovation (Laya).`,
    });
  }

  // 6. CSR & Community Impact
  if (csrData && csrData.projects && Array.isArray(csrData.projects.items)) {
    const initiatives = csrData.projects.items.map((item) => item.title).join(", ");
    knowledge.push({
      topic: "CSR & Community Impact",
      content: `enfycon CSR Initiatives: ${initiatives}. enfycon actively gives back through food drives at SOS Children's Villages, clothing donations, and educational scholarships.`,
    });
  }

  // 7. Interactive AI Recruitment & Optimization Tools
  knowledge.push({
    topic: "Interactive AI Recruitment & Candidate Evaluation Tools",
    content:
      "enfycon offers a suite of interactive AI tools for candidate evaluation & talent optimization:\n" +
      "• AI Resume Analyzer (/tools/resume-analyzer): Optimizes candidate resumes for ATS and AI screening.\n" +
      "• Candidate Fit Score (/tools/candidate-fit-score): Evaluates candidate alignment with job descriptions.\n" +
      "• AI Interview Simulator (/tools/interview-simulator): Practice interview scenarios with real-time feedback.\n" +
      "• Skill Gap Analyzer (/tools/skill-gap-analyzer): Identifies missing technical and soft skills.\n" +
      "• Candidate Availability Predictor (/tools/candidate-availability-predictor)\n" +
      "• Bench Resource Tracker (/tools/bench-resource-tracker)\n" +
      "• Hiring Risk Analyzer (/tools/hiring-risk-analyzer)\n" +
      "• Passive Candidate Finder (/tools/passive-candidate-finder)",
  });

  return knowledge;
}

export async function syncCompanyKnowledge() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !serviceKey) {
    throw new Error("Supabase credentials missing");
  }

  const { createClient } = await import("@supabase/supabase-js");
  const supabaseAdmin = createClient(supabaseUrl, serviceKey);
  const knowledgeItems = getFormattedCompanyKnowledge();

  // Clear existing entries
  const { error: deleteError } = await supabaseAdmin
    .from("company_knowledge")
    .delete()
    .neq("topic", "___dummy_non_existent___");

  if (deleteError) {
    console.warn("[KnowledgeSync] Delete failed (proceeding with upsert):", deleteError.message);
  }

  // Insert fresh knowledge items
  const { data, error: insertError } = await supabaseAdmin
    .from("company_knowledge")
    .insert(knowledgeItems)
    .select("id, topic");

  if (insertError) {
    console.error("[KnowledgeSync] Insert failed:", insertError.message);
    throw insertError;
  }

  return {
    count: knowledgeItems.length,
    topicsSynced: knowledgeItems.map((k) => k.topic),
  };
}

export default getFormattedCompanyKnowledge;
