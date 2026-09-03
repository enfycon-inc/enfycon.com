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

async function checkLengths() {
  const { data: rows } = await supabase.from('company_knowledge').select('*');
  const companyFacts = "CORE COMPANY FACTS:\n" + rows.map(r => `• ${r.topic}: ${r.content}`).join("\n");
  console.log('Total characters in companyFacts:', companyFacts.length);
  console.log('Index where Truefix appears:', companyFacts.indexOf('Truefix'));
  console.log('Is Truefix in first 4000 chars?:', companyFacts.indexOf('Truefix') < 4000);
}

checkLengths();
