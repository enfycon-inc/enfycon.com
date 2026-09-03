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

async function checkQaCache() {
  const { data, error } = await supabase.from('qa_cache').select('question, answer, created_at').order('created_at', { ascending: false }).limit(10);
  if (error) {
    console.error('QA cache error:', error);
  } else {
    console.log(`QA cache total sample rows: ${data.length}`);
    data.forEach(r => {
      console.log(`\nQ: "${r.question}"`);
      console.log(`A: "${r.answer?.slice(0, 100)}..."`);
    });
  }
}

checkQaCache();
