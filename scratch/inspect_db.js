const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

const envContent = fs.readFileSync(path.join(__dirname, '..', '.env.local'), 'utf8');
let url = '', key = '';
envContent.split('\n').forEach(l => {
  if (l.startsWith('NEXT_PUBLIC_SUPABASE_URL=')) url = l.split('=')[1].trim().replace(/^["']|["']$/g, '');
  if (l.startsWith('NEXT_PUBLIC_SUPABASE_ANON_KEY=')) key = l.split('=')[1].trim().replace(/^["']|["']$/g, '');
});

const supabase = createClient(url, key);

async function inspect() {
  console.log('--- Testing Anon Key Permissions After Policy Update ---');
  const { data: leads, count: lCount, error: lErr } = await supabase.from('chat_leads').select('name, email', { count: 'exact' });
  console.log('chat_leads SELECT:', lErr ? `Blocked (${lErr.message})` : `ALLOWED (Returned ${leads ? leads.length : 0} rows, Total: ${lCount})`);
  
  const { data: sess, count: sCount, error: sErr } = await supabase.from('chat_sessions').select('*', { count: 'exact' });
  console.log('chat_sessions SELECT:', sErr ? `Blocked (${sErr.message})` : `ALLOWED (Returned ${sess ? sess.length : 0} rows, Total: ${sCount})`);

  const { data: qa, count: qCount, error: qErr } = await supabase.from('qa_cache').select('question', { count: 'exact' });
  console.log('qa_cache SELECT:', qErr ? `Blocked (${qErr.message})` : `ALLOWED (Returned ${qa ? qa.length : 0} rows, Total: ${qCount})`);
}

inspect();
