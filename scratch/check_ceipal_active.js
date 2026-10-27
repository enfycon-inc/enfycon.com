async function testCeipalAllJobs() {
  const tokenRes = await fetch('https://api.ceipal.com/v2/createAuthtoken/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'abhinav.m@enfycon.com',
      password: 'Aliva@7978',
      apiKey: '69d65b120531346886100e7eba4ff22dbed7e385825ca2ba00c898cb7ce51020'
    })
  });
  const tokenData = await tokenRes.json();
  const token = tokenData.access_token;
  console.log('Got Ceipal token successfully.');

  // Fetch page 1 with limit 50
  const jobsRes = await fetch('https://api.ceipal.com/v2/getJobPostingsList/?page=1&limit=50', {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  const data = await jobsRes.json();
  console.log('Total results count in Ceipal:', data.total_results);
  const activeJobs = (data.results || []).filter(j => (j.job_status || '').toLowerCase() === 'active');
  console.log('Page 1 active jobs count:', activeJobs.length);
  
  // Inspect the active jobs: titles, countries, cities
  activeJobs.forEach(j => {
    console.log(`- [${j.job_code}] ${j.position_title} | Location: ${j.primary_city}, ${j.primary_state}, ${j.country} | Status: ${j.job_status}`);
  });
}

testCeipalAllJobs().catch(console.error);
