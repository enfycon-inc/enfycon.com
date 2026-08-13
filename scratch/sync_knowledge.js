const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

// Parse .env.local manually
const envPath = path.join(__dirname, '..', '.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split('\n').forEach(line => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#') && trimmed.includes('=')) {
      const parts = trimmed.split('=');
      const key = parts[0].trim();
      const val = parts.slice(1).join('=').trim().replace(/^["']|["']$/g, '');
      if (key && val) {
        process.env[key] = val;
      }
    }
  });
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ccjabrnbzylaandcohpb.supabase.co';
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  console.error("Missing Supabase URL or SUPABASE_SERVICE_ROLE_KEY in environment");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey);

// Parse data modules
function getProductsData() {
  const filePath = path.join(__dirname, '..', 'src', 'data', 'productsData.js');
  const code = fs.readFileSync(filePath, 'utf8');
  const cleanCode = code.replace(/export const productsData =/g, 'const productsData =');
  const fn = new Function(cleanCode + '; return productsData;');
  return fn();
}

function getServiceCategories() {
  const filePath = path.join(__dirname, '..', 'src', 'data', 'servicesData.js');
  const code = fs.readFileSync(filePath, 'utf8');
  const cleanCode = code.replace(/export const serviceCategories =/g, 'const serviceCategories =')
                        .replace(/export const servicesData =/g, 'const servicesData =');
  const fn = new Function(cleanCode + '; return serviceCategories;');
  return fn();
}

function getIndustriesData() {
  const filePath = path.join(__dirname, '..', 'src', 'data', 'industriesData.js');
  const code = fs.readFileSync(filePath, 'utf8');
  const cleanCode = code.replace(/export const industriesData =/g, 'const industriesData =');
  const fn = new Function(cleanCode + '; return industriesData;');
  return fn();
}

function getPhilosophyData() {
  const filePath = path.join(__dirname, '..', 'src', 'data', 'philosophyData.js');
  const code = fs.readFileSync(filePath, 'utf8');
  const cleanCode = code.replace(/export const philosophyData =/g, 'const philosophyData =');
  const fn = new Function(cleanCode + '; return philosophyData;');
  return fn();
}

function getCsrData() {
  const filePath = path.join(__dirname, '..', 'src', 'data', 'csrData.js');
  const code = fs.readFileSync(filePath, 'utf8');
  const cleanCode = code.replace(/export const csrData =/g, 'const csrData =');
  const fn = new Function(cleanCode + '; return csrData;');
  return fn();
}

function buildKnowledgeBase() {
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
        "• Bhubaneswar Flagship GCC ODC (India): N4/345, Block N4, IRC Village, Bhubaneswar, Odisha 751015 (40,000 sq. ft. ready facility) | Phone: +91 6372770193 | Email: odc@enfycon.com\n" +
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

  // 2. AI Products
  try {
    const products = getProductsData();
    if (Array.isArray(products)) {
      products.forEach((p) => {
        const title = p.title || p.id;
        const desc = p.desc || (Array.isArray(p.longDesc) ? p.longDesc[0] : "");
        const tagline = p.tagline ? ` (${p.tagline})` : "";
        const benefits = Array.isArray(p.benefits)
          ? " Key Benefits: " + p.benefits.map((b) => b.title).join(", ") + "."
          : "";
        knowledge.push({
          topic: `Product: ${title}`,
          content: `${title}${tagline}: ${desc}${benefits} URL: https://www.enfycon.com/products/${p.id}`,
        });
      });
    }
  } catch (err) {
    console.warn("Failed parsing productsData:", err.message);
  }

  // 3. Services Categories
  try {
    const categories = getServiceCategories();
    if (Array.isArray(categories)) {
      categories.forEach((cat) => {
        const catName = cat.title || cat.id;
        const desc = cat.description || "";
        const subServicesList = Array.isArray(cat.services)
          ? cat.services.map((s) => s.title).join("; ")
          : "";

        knowledge.push({
          topic: `Service Category: ${catName}`,
          content: `enfycon ${catName}: ${desc} Key Offerings: ${subServicesList}. URL: https://www.enfycon.com/services/${cat.id}`,
        });

        if (Array.isArray(cat.services)) {
          cat.services.forEach((sub) => {
            if (sub.title && sub.desc) {
              knowledge.push({
                topic: `Service Offering: ${sub.title}`,
                content: `${sub.title} (under ${catName}): ${sub.desc}`,
              });
            }
          });
        }
      });
    }
  } catch (err) {
    console.warn("Failed parsing serviceCategories:", err.message);
  }

  // 4. Industries
  try {
    const industries = getIndustriesData();
    if (Array.isArray(industries)) {
      industries.forEach((ind) => {
        const title = ind.title || ind.id;
        const overview = ind.overview?.text || ind.hero?.text || "";
        knowledge.push({
          topic: `Industry Solution: ${title}`,
          content: `enfycon ${title} Solutions: ${overview} URL: https://www.enfycon.com/industries/${ind.id}`,
        });
      });
    }
  } catch (err) {
    console.warn("Failed parsing industriesData:", err.message);
  }

  // 5. Philosophy
  try {
    const philosophy = getPhilosophyData();
    if (philosophy && philosophy.approach) {
      const pDesc = philosophy.approach.description || "";
      const mantra = philosophy.approach.mantra
        ? `${philosophy.approach.mantra.line1} ${philosophy.approach.mantra.line2} ${philosophy.approach.mantra.line3} ${philosophy.approach.mantra.line4}`
        : "";
      knowledge.push({
        topic: "Corporate Philosophy & Pillars",
        content: `The enfycon Thought: "${mantra}" ${pDesc} Core Pillars: Cognitive Excellence (Pragya), Architectural Integrity, Disciplined Innovation (Laya).`,
      });
    }
  } catch (err) {
    console.warn("Failed parsing philosophyData:", err.message);
  }

  // 6. CSR
  try {
    const csr = getCsrData();
    if (csr && csr.projects && Array.isArray(csr.projects.items)) {
      const initiatives = csr.projects.items.map((i) => i.title).join(", ");
      knowledge.push({
        topic: "CSR & Community Impact",
        content: `enfycon CSR Initiatives: ${initiatives}. enfycon actively gives back through food drives at SOS Children's Villages, clothing donations, and educational scholarships.`,
      });
    }
  } catch (err) {
    console.warn("Failed parsing csrData:", err.message);
  }

  // 7. Interactive AI Tools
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

async function sync() {
  console.log("Starting Supabase company_knowledge sync using SUPABASE_SERVICE_ROLE_KEY...");
  const knowledgeItems = buildKnowledgeBase();
  console.log(`Generated ${knowledgeItems.length} knowledge items from website data.`);

  // Delete old items
  const { error: deleteError } = await supabase
    .from('company_knowledge')
    .delete()
    .neq('topic', '___dummy_non_existent___');

  if (deleteError) {
    console.warn("Could not delete existing records:", deleteError.message);
  } else {
    console.log("Cleared existing company_knowledge rows.");
  }

  // Insert fresh items
  const { data, error: insertError } = await supabase
    .from('company_knowledge')
    .insert(knowledgeItems)
    .select('id, topic');

  if (insertError) {
    console.error("Error inserting updated knowledge:", insertError.message);
    process.exit(1);
  }

  console.log(`✅ Successfully synced ${data.length} records to Supabase company_knowledge table!`);
  console.log("Synced Topics:");
  data.forEach((r, idx) => console.log(`  ${idx + 1}. [ID: ${r.id}] ${r.topic}`));
}

sync();
