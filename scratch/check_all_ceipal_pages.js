async function testAllCeipalPages() {
  const tokenRes = await fetch('https://api.ceipal.com/v2/createAuthtoken/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'abhinav.m@enfycon.com',
      password: 'Aliva@7978',
      apiKey: '69d65b120531346886100e7eba4ff22dbed7e385825ca2ba00c898cb7ce51020'
    })
  });
  const { access_token: token } = await tokenRes.json();

  let allActive = [];
  // Probe pages 1 through 5
  for (let page = 1; page <= 5; page++) {
    const res = await fetch(`https://api.ceipal.com/v2/getJobPostingsList/?page=${page}&limit=50`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    if (!res.ok) break;
    const data = await res.json();
    const results = data.results || [];
    if (results.length === 0) break;
    const active = results.filter(j => (j.job_status || '').toLowerCase() === 'active');
    allActive.push(...active);
    console.log(`Page ${page}: ${results.length} total postings, ${active.length} active.`);
    if (results.length < 50) break;
  }

  console.log(`\nTOTAL ACTIVE POSTINGS IN CEIPAL: ${allActive.length}`);
  allActive.forEach(j => {
    console.log(`- [${j.job_code}] ${j.position_title} | Country: ${j.country} | City: ${j.primary_city}`);
  });
}

testAllCeipalPages().catch(console.error);
