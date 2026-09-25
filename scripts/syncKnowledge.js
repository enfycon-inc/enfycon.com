const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

// ── 1. Safety Guard: Production Check ──────────────────────────────────────
const isProductionOnly = process.argv.includes('--production-only');
if (isProductionOnly) {
  // Check if running in a genuine live production deployment (e.g. Vercel production or CI deployment)
  const isVercelProd = process.env.VERCEL_ENV === 'production';
  const isCiProd = process.env.NODE_ENV === 'production' && (process.env.CI || process.env.GITHUB_ACTIONS);

  if (!isVercelProd && !isCiProd) {
    console.log('------------------------------------------------------------');
    console.log('🔒 [SyncKnowledge] Local or audit environment detected.');
    console.log('🔒 [SyncKnowledge] Skipping auto-sync to protect live Supabase database.');
    console.log('   (To force manual sync locally, run: npm run sync-knowledge)');
    console.log('------------------------------------------------------------');
    process.exit(0);
  }
}

// ── 2. Environment Variables Loader ────────────────────────────────────────
const envPath = path.join(__dirname, '..', '.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split('\n').forEach(line => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#') && trimmed.includes('=')) {
      const parts = trimmed.split('=');
      const key = parts[0].trim();
      const val = parts.slice(1).join('=').trim().replace(/^["']|["']$/g, '');
      if (key && val && !process.env[key]) {
        process.env[key] = val;
      }
    }
  });
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ccjabrnbzylaandcohpb.supabase.co';
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  console.warn('[SyncKnowledge] SUPABASE_SERVICE_ROLE_KEY not configured. Skipping knowledge sync.');
  process.exit(0);
}

const supabase = createClient(supabaseUrl, serviceKey);

// ── 3. Extract Website Data Files ──────────────────────────────────────────
function safeRequireData(relativePath, varName) {
  try {
    const filePath = path.join(__dirname, '..', relativePath);
    if (!fs.existsSync(filePath)) return null;
    const code = fs.readFileSync(filePath, 'utf8');
    const cleanCode = code
      .replace(new RegExp(`export const ${varName} =`, 'g'), `const ${varName} =`)
      .replace(/export const \w+ =/g, 'const dummy_ =');
    const fn = new Function(cleanCode + `; return ${varName};`);
    return fn();
  } catch (err) {
    console.warn(`[SyncKnowledge] Could not parse ${relativePath}:`, err.message);
    return null;
  }
}

function buildKnowledgeItems() {
  const items = [
    {
      topic: "Company Overview",
      content:
        "enfycon Inc is a global technology and talent partner specializing in AI-driven digital transformation, GCC Enablement (Global Capability Centers), and Digital Engineering. Headquartered in Flower Mound, Texas, enfycon empowers enterprise clients with deep domain expertise, proprietary AI products, and cost-effective delivery capabilities across North America and India.",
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
        "enfycon empowers global enterprises to set up and scale offshore Capability Centers in India. Key hubs include Bhubaneswar (offering a dedicated 40,000 sq. ft. ready-to-use campus for GCC setups), Vizag IT Park Rushikonda, and Hyderabad. enfycon manages talent acquisition, workplace infrastructure, legal compliance, and 24/7 operations, enabling clients to build high-performing engineering teams with up to 60% operational cost savings.",
    }
  ];

  // Products Data
  const products = safeRequireData('src/data/productsData.js', 'productsData');
  if (Array.isArray(products)) {
    products.forEach(p => {
      const title = p.title || p.id;
      const desc = p.desc || (Array.isArray(p.longDesc) ? p.longDesc[0] : '');
      const tagline = p.tagline ? ` (${p.tagline})` : '';
      const keyBenefits = Array.isArray(p.benefits)
        ? ' Key Benefits: ' + p.benefits.map(b => b.title).join(', ') + '.'
        : '';
      items.push({
        topic: `Product: ${title}`,
        content: `${title}${tagline}: ${desc}${keyBenefits} URL: https://www.enfycon.com/products/${p.id}`
      });
    });
  }

  // Services Data
  const serviceCategories = safeRequireData('src/data/servicesData.js', 'serviceCategories');
  if (Array.isArray(serviceCategories)) {
    serviceCategories.forEach(cat => {
      const catName = cat.title || cat.name || cat.id;
      const desc = cat.desc || cat.description || cat.metaDescription || '';
      const subServicesList = Array.isArray(cat.services)
        ? cat.services.map(s => s.title || s.name).filter(Boolean).join(', ')
        : '';

      items.push({
        topic: `Service Category: ${catName}`,
        content: `enfycon ${catName}: ${desc}${subServicesList ? ` Key Offerings: ${subServicesList}.` : ''} URL: https://www.enfycon.com/services/${cat.id}`
      });

      if (Array.isArray(cat.services)) {
        cat.services.forEach(s => {
          const sTitle = s.title || s.name;
          const sDesc = s.desc || s.description || s.overview || s.contextDescription || '';
          if (sTitle && sDesc) {
            items.push({
              topic: `Service Offering: ${sTitle}`,
              content: `${sTitle} (Under ${catName}): ${sDesc}`
            });
          }
        });
      }
    });
  }

  // Industries Data
  const industries = safeRequireData('src/data/industriesData.js', 'industriesData');
  if (Array.isArray(industries)) {
    industries.forEach(ind => {
      const title = ind.title || ind.id;
      const overview = ind.overview?.text || ind.hero?.text || ind.desc || '';
      items.push({
        topic: `Industry Solution: ${title}`,
        content: `enfycon ${title} Solutions: ${overview} URL: https://www.enfycon.com/industries/${ind.id}`
      });
    });
  }

  return items;
}

// ── 4. Main Sync Execution ──────────────────────────────────────────────────
async function sync() {
  console.log('🚀 [SyncKnowledge] Generating knowledge items from active website data...');
  const items = buildKnowledgeItems();

  // Safety Check: Abort if data is corrupt or incomplete
  if (!items || items.length < 20) {
    console.error(`❌ [SyncKnowledge] Safety check failed: Only ${items.length} items found. Aborting to protect database.`);
    process.exit(1);
  }

  console.log(`📋 [SyncKnowledge] Extracted ${items.length} verified topics. Syncing to Supabase company_knowledge...`);

  // Purge old knowledge safely
  const { error: delError } = await supabase
    .from('company_knowledge')
    .delete()
    .neq('topic', '___safe_guard_dummy___');

  if (delError) {
    console.warn('[SyncKnowledge] Delete warning (proceeding with insert):', delError.message);
  }

  // Insert fresh knowledge
  const { data: inserted, error: insError } = await supabase
    .from('company_knowledge')
    .insert(items)
    .select('id, topic');

  if (insError) {
    console.error('❌ [SyncKnowledge] Insert error:', insError.message);
    if (!isProductionOnly) {
      process.exit(1);
    } else {
      console.warn('[SyncKnowledge] Non-fatal in postbuild — deployment will proceed.');
      return;
    }
  }

  console.log(`✅ [SyncKnowledge] Successfully synchronized ${inserted?.length || 0} knowledge records to Supabase!`);
  console.log('🔒 Leads and sessions remained 100% untouched.');
}

sync().catch(err => {
  console.error('❌ [SyncKnowledge] Unexpected error:', err.message);
  if (!isProductionOnly) {
    process.exit(1);
  } else {
    console.warn('[SyncKnowledge] Non-fatal in postbuild — deployment will proceed.');
  }
});
