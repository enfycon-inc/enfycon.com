const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Manually parse .env.local
const envPath = path.join(process.cwd(), '.env.local');
const envFile = fs.readFileSync(envPath, 'utf8');
const env = {};
envFile.split('\n').forEach(line => {
  const [key, value] = line.split('=');
  if (key && value) env[key.trim()] = value.trim();
});

const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

console.log("Supabase URL:", supabaseUrl);

const supabase = createClient(supabaseUrl, supabaseKey);

async function debugTables() {
  const tables = ['chat_sessions', 'chat_leads', 'chat_messages', 'company_knowledge'];
  
  for (const table of tables) {
    console.log(`\n--- Checking table: ${table} ---`);
    const { data, error } = await supabase.from(table).select('*').limit(1);
    
    if (error) {
      console.log(`Error on ${table}:`, error.message);
      if (error.hint) console.log(`Hint:`, error.hint);
    } else {
      console.log(`Table ${table} accessible. Found ${data.length} rows (limit 1).`);
    }
  }
}

debugTables();
