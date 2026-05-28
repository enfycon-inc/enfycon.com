const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Manually parse .env.local
const envPath = path.join(process.cwd(), '.env.local');
const envFile = fs.readFileSync(envPath, 'utf8');
const env = {};
envFile.split('\n').forEach(line => {
  const [key, value] = line.split('=');
  if (key && value) env[key.trim()] = value.trim().replace(/^['"]|['"]$/g, ''); // strip optional quotes
});

const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = env.SUPABASE_SERVICE_ROLE_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

console.log("Supabase URL:", supabaseUrl);
const supabase = createClient(supabaseUrl, supabaseKey);

async function inspectSchema() {
  const tables = ['chat_sessions', 'chat_leads', 'chat_messages'];
  for (const table of tables) {
    console.log(`\n--- Inspecting table: ${table} ---`);
    const { data, error } = await supabase.from(table).select('*').limit(1);
    if (error) {
      console.log(`Error on ${table}:`, error.message);
    } else {
      console.log(`Table ${table} accessible. Rows found: ${data.length}`);
      if (data.length > 0) {
        console.log("Columns:", Object.keys(data[0]));
        console.log("Sample:", data[0]);
      } else {
        console.log("No rows found. Let's try to query database metadata or fetch column names.");
        // Try fetching table definition by inserting a null record or checking if we can get system tables
      }
    }
  }
}

inspectSchema();
