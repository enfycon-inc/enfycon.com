const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkSchema() {
  console.log("Checking database schema...");
  
  // Try to find what tables exist
  const { data: tables, error } = await supabase.rpc('get_tables'); // Custom RPC if exists, unlikely
  
  // Alternative: try to insert into chat_sessions to see if it exists
  const { error: sError } = await supabase.from('chat_sessions').select('count').limit(1);
  if (sError) {
    console.log("chat_sessions table check:", sError.message);
  } else {
    console.log("chat_sessions table exists.");
  }

  const { error: mError } = await supabase.from('chat_messages').select('count').limit(1);
  if (mError) {
    console.log("chat_messages table check:", mError.message);
  } else {
    console.log("chat_messages table exists.");
  }
}

checkSchema();
