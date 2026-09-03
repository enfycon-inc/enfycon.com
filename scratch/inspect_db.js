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
  const { data: rows, error } = await supabase.from('company_knowledge').select('topic, content');
  if (error) {
    console.error('Error fetching company_knowledge:', error);
  } else {
    console.log(`Total topics in Supabase company_knowledge: ${rows.length}`);
    const filtered = rows.filter(r => r.topic.includes('Cybersecurity') || r.topic.includes('Digital Marketing') || r.topic.includes('Data & Analytics'));
    filtered.forEach(r => {
      console.log(`Topic: "${r.topic}"`);
      console.log(`Content: "${r.content}"\n`);
    });
  }

  const { count: sitemapCount } = await supabase.from('site_indices').select('*', { count: 'exact', head: true });
  console.log(`\nTotal indexed chunks in site_indices: ${sitemapCount}`);

  const { data: truefixChunks } = await supabase.from('site_indices').select('url').ilike('url', '%truefix%');
  console.log(`Truefix chunks in site_indices:`, (truefixChunks || []).map(c => c.url));
}

inspect();
