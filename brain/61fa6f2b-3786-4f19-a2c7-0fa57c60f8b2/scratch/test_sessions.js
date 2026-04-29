const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const envPath = path.join(process.cwd(), '.env.local');
const envFile = fs.readFileSync(envPath, 'utf8');
const env = {};
envFile.split('\n').forEach(line => {
  const [key, value] = line.split('=');
  if (key && value) env[key.trim()] = value.trim();
});

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

async function checkColumns() {
  // We can't directly check columns via anon key usually, 
  // but we can try to insert a dummy row and see what happens.
  const testId = crypto.randomUUID();
  console.log("Testing insert into chat_sessions with ID:", testId);
  const { error } = await supabase.from('chat_sessions').insert([{ id: testId }]);
  
  if (error) {
    console.error("Insert error:", error.message);
  } else {
    console.log("Insert successful!");
    // Clean up
    await supabase.from('chat_sessions').delete().eq('id', testId);
  }
}

const crypto = require('crypto');
checkColumns();
