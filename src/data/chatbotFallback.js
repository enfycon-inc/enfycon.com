// ============================================================
//  enfycon Chatbot – Fallback Knowledge Base
//  Dynamically generated from site data files via knowledgeExtractor
// ============================================================
import { getFormattedCompanyKnowledge } from "@/libs/knowledgeExtractor";

function cleanStaffingReferences(items) {
  return items
    .filter((item) => {
      const topicLower = (item.topic || "").toLowerCase();
      const contentLower = (item.content || "").toLowerCase();
      return (
        !topicLower.includes("it professional staffing") &&
        !topicLower.includes("it staffing") &&
        !contentLower.includes("it professional staffing")
      );
    })
    .map((item) => ({
      ...item,
      content: item.content
        .replace(/,\s*IT professional staffing/gi, "")
        .replace(/,\s*and IT Staffing/gi, "")
        .replace(/and IT Staffing/gi, "and Digital Engineering")
        .replace(/IT Staffing/gi, "Digital Engineering"),
    }));
}

export function getDynamicKnowledge() {
  try {
    const extracted = getFormattedCompanyKnowledge();
    if (extracted && extracted.length > 0) {
      return cleanStaffingReferences(extracted);
    }
  } catch (err) {
    console.warn("[chatbotFallback] Failed to load dynamic knowledge, using static fallback:", err.message);
  }

  // Static fallback if dynamic extraction encounters issues
  return [
    {
      topic: "Company Overview",
      content: "enfycon Inc is a global technology and talent partner specializing in AI-driven digital transformation, GCC Enablement, and Digital Engineering. Founded in 2018 by Ashutosh Dash.",
    },
    {
      topic: "Global Locations",
      content: "HQ: Flower Mound, Texas, USA. Vizag Office: IT Park Rushikonda, Visakhapatnam, AP, India. Flagship GCC ODC: Bhubaneswar, Odisha (40,000 sq. ft.). Offices in Hyderabad, Ohio, Delaware, and UAE.",
    },
    {
      topic: "Contact Information",
      content: "Email: office@enfycon.com | USA: +1 (201) 201-7078 | India: +91 6372770193 / +91 674 351 3070",
    }
  ];
}

export const FALLBACK_KNOWLEDGE = getDynamicKnowledge();

export function searchFallback(query) {
  const q = query.toLowerCase();
  const knowledgeBase = getDynamicKnowledge();

  const scored = knowledgeBase.map((row) => {
    const topicMatch = row.topic.toLowerCase().includes(q) ? 3 : 0;
    const contentMatch = row.content.toLowerCase().includes(q) ? 2 : 0;
    const tokens = q.split(/\s+/);
    const tokenHits = tokens.filter(
      (t) =>
        t.length > 2 &&
        (row.topic.toLowerCase().includes(t) || row.content.toLowerCase().includes(t))
    ).length;
    return { ...row, score: topicMatch + contentMatch + tokenHits };
  });

  return scored
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}

export function getFallbackContext(query) {
  const results = searchFallback(query);
  if (results.length === 0) {
    const allKnowledge = getDynamicKnowledge();
    return allKnowledge.map((r) => `${r.topic}: ${r.content}`).slice(0, 15).join("\n");
  }
  return results.map((r) => `${r.topic}: ${r.content}`).join("\n");
}
