const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase env vars");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkSupabase() {
  console.log("Checking Supabase connection...");
  
  // Check company_knowledge
  const { data: knowledge, error: kError } = await supabase
    .from('company_knowledge')
    .select('*')
    .limit(5);
    
  if (kError) {
    console.error("Error fetching company_knowledge:", kError);
  } else {
    console.log("Found", knowledge.length, "rows in company_knowledge");
    knowledge.forEach(row => console.log(`- ${row.topic}`));
  }
  
  // Check chat_leads
  const { data: leads, error: lError } = await supabase
    .from('chat_leads')
    .select('count');
    
  if (lError) {
    console.error("Error fetching chat_leads:", lError);
  } else {
    console.log("Supabase connection successful.");
  }
}

checkSupabase();
