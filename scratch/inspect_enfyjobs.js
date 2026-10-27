const https = require('https');

async function getEnfyJobs() {
  const res = await fetch('https://enfyjobs.com/jobs');
  const text = await res.text();
  
  // Extract all self.__next_f pushes to see server-rendered state
  const lines = text.split('\n');
  const pushes = lines.filter(l => l.includes('self.__next_f.push'));
  console.log('Total next_f lines:', pushes.length);
  
  // Look for any job titles or data
  const combined = pushes.join('');
  console.log('Combined push length:', combined.length);
  
  // Check for keywords like "job", "title", "salary", "location"
  const jobMatches = combined.match(/("title"|"position_title"|"jobCode"|"job_code"|"[A-Z0-9_\-\s]+Engineer"|"[A-Z0-9_\-\s]+Manager")/gi) || [];
  console.log('Sample job matches:', jobMatches.slice(0, 20));

  // Let's strip HTML tags and show clean text
  const clean = text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  console.log('CLEAN TEXT PREVIEW:\n', clean.slice(0, 1000));
}

getEnfyJobs().catch(console.error);
