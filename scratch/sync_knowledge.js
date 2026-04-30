
const { createClient } = require('@supabase/supabase-js');
const supabaseUrl = 'https://ccjabrnbzylaandcohpb.supabase.co';
const supabaseKey = 'sb_publishable_NT_SRfLDjqq3IGyRiSldtw_tdkOWZuZ';

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase URL or Key in .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const KNOWLEDGE_DATA = [
  { topic: "Enfycon Overview", content: "enfycon Inc is a global technology and talent partner for AI-driven digital transformation." },
  { topic: "Founding", content: "Enfycon was founded in 2018 by Ashutosh Dash." },
  { topic: "CEO", content: "Ashutosh Dash is the CEO and Founder of Enfycon, with over 20 years of tech industry experience." },
  { topic: "Headquarters", content: "The global HQ is at 3921 Long Prairie Road, Building 5, Flower Mound, TX 75028, USA." },
  { topic: "India Office", content: "The India Regional ODC is at N4/345, Block N4, IRC Village, Bhubaneswar, Odisha 751015." },
  { topic: "Contact Email", content: "General inquiries: office@enfycon.com. India office: odc@enfycon.com." },
  { topic: "Contact Phone", content: "USA: +1 201.201.7078 | India: +91 674 351 3070." },
  { topic: "iCognito.ai", content: "iCognito.ai is an enterprise-grade conversational AI platform for intelligent customer interactions." },
  { topic: "iVaak.ai", content: "iVaak.ai provides AI Voice Agents designed for automated and efficient customer operations." },
  { topic: "Truefix.ai", content: "Truefix.ai is an audit-first AI service desk that classifies, resolves, and verifies IT support tickets." },
  { topic: "iDental.ai", content: "iDental.ai is an AI-powered management platform tailored specifically for dental practices." },
  { topic: "lexGenie.ai", content: "lexGenie.ai is an intelligent AI solution for legal document processing and automation." },
  { topic: "QuantaFin.ai", content: "QuantaFin.ai is an advanced AI platform for financial analytics and automated accounting." },
  { topic: "PerformEdge.ai", content: "PerformEdge.ai is an AI-driven workforce optimization and performance management tool." },
  { topic: "iWac.ai", content: "iWac.ai provides AI Chatbots and WhatsApp Business API integration for seamless messaging." },
  { topic: "enfysync", content: "enfysync is an AI-powered operations management and synchronization platform." },
  { topic: "GCC Enablement", content: "Enfycon helps global companies set up and scale their own Capability Centers in India through managed operations." },
  { topic: "Bhubaneswar GCC Facility", content: "Enfycon operates a 40,000 sq. ft. ready-to-move GCC facility in Bhubaneswar with 24/7 support." },
  { topic: "IT Professional Staffing", content: "Enfycon provides tech staffing solutions including US hiring, domestic India staffing, and offshore teams." },
  { topic: "US Tech Hiring", content: "Rapid technology talent recruitment in North America with a 24-48 hour turnaround." },
  { topic: "Offshore Dedicated Teams", content: "India-based tech teams that deliver high-quality development with up to 60% cost savings." },
  { topic: "Custom AI Services", content: "Tailored development of AI-first platforms, agentic solutions, and customer engagement tools." },
  { topic: "Data & Analytics", content: "Expert services for data engineering, cloud modernization, and predictive modeling." },
  { topic: "Cybersecurity", content: "Enterprise-grade security assessments, threat detection, and robust defense strategies." },
  { topic: "Digital Marketing", content: "Performance-focused SEO, paid advertising (PPC), and AI-optimized social media growth." },
  { topic: "Government & Civic Services", content: "Enfycon modernizes public sector operations with secure, citizen-centric digital solutions that enhance transparency, efficiency, and accessibility." },
  { topic: "Human Resource Solutions", content: "Enfycon streamlines HR operations with intelligent workforce management, talent acquisition platforms, and employee engagement solutions." },
  { topic: "Finance Solutions", content: "Enfycon transforms financial services with intelligent automation, risk management solutions, and next-generation payment systems." },
  { topic: "Banking Solutions", content: "Secure digital platforms, core systems, and fintech innovation for banking institutions." },
  { topic: "Healthcare Solutions", content: "Digital health platforms, telemedicine, and patient management systems." },
  { topic: "Legal Tech", content: "Case management automation and AI-powered research tools for the legal industry." },
  { topic: "Logistics & Supply Chain", content: "Real-time tracking, procurement optimization, and end-to-end supply chain visibility." },
  { topic: "Manufacturing (Industry 4.0)", content: "Smart factory integration and IoT solutions for automated production management." },
  { topic: "Travel & Tourism", content: "AI itineraries and smart booking platforms for reimagined travel experiences." },
  { topic: "Social Responsibility", content: "Enfycon supports community impact through food drives and education scholarships." },
  { topic: "AI Resume Analyzer", content: "A digital tool for candidates to optimize their resumes for modern AI screening systems." },
  { topic: "Candidate Fit Score", content: "AI tool that evaluates how well a candidate's skills match a specific job description." },
  { topic: "AI Interview Simulator", content: "An AI-powered tool to help candidates practice and improve their interview performance." }
];

async function sync() {
  console.log("Starting Supabase sync...");
  
  // Try to delete existing if possible (might fail due to RLS)
  // We use a dummy filter to match all
  const { error: deleteError } = await supabase
    .from('company_knowledge')
    .delete()
    .neq('topic', '___non_existent___');

  if (deleteError) {
    console.warn("Could not delete existing records (likely RLS). Attempting upsert/insert...");
  } else {
    console.log("Cleared existing knowledge.");
  }

  const { data, error } = await supabase
    .from('company_knowledge')
    .insert(KNOWLEDGE_DATA);

  if (error) {
    console.error("Error syncing knowledge:", error.message);
    process.exit(1);
  }

  console.log("Knowledge synced successfully!");
}

sync();
