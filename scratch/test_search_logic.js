const fs = require('fs');
const path = require('path');

// Test search logic on current jobs
async function testSearch() {
  const filePath = path.join(process.cwd(), 'src', 'data', 'fallbackIndiaJobs.json');
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const jobs = data.jobs || [];

  const testQueries = ['ABAP', 'Workato', 'Sales', 'Mohali', 'SRE', 'Purchase', 'Media', 'K21', 'ENFY-IND-261026-013'];

  for (const q of testQueries) {
    const qLower = q.toLowerCase();
    const matches = jobs.filter(j => 
      (j.title || '').toLowerCase().includes(qLower) ||
      (j.jobCode || '').toLowerCase().includes(qLower) ||
      (j.summary || '').toLowerCase().includes(qLower) ||
      (j.location || '').toLowerCase().includes(qLower) ||
      (j.rawDescription || '').toLowerCase().includes(qLower) ||
      (Array.isArray(j.skills) && j.skills.some(s => String(s).toLowerCase().includes(qLower)))
    );
    console.log(`Query: "${q}" -> Found ${matches.length} jobs:`, matches.map(m => m.title));
  }
}

testSearch().catch(console.error);
