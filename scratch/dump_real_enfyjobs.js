async function dumpAllLiveEnfyJobs() {
  const url = 'https://api.enfyjobs.com/api/oauth/token';
  const clientId = 'e1b5f6a2-6ed3-4248-bfaa-79cc31708c21';
  const clientSecret = 'OnrQ4u59lGV5Gu1HGokBHU3cqURm6hY7NSX7XFvItUI';

  const basicAuth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
  const params = new URLSearchParams();
  params.append('grant_type', 'client_credentials');

  const tokenRes = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${basicAuth}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: params.toString()
  });

  const { access_token } = await tokenRes.json();

  const res = await fetch('https://api.enfyjobs.com/api/public/jobs', {
    headers: {
      'Authorization': `Bearer ${access_token}`,
      'Content-Type': 'application/json',
      'x-tenant-domain': 'enfycon'
    }
  });

  const body = await res.json();
  const jobsList = Array.isArray(body) ? body : (body.data || body.jobs || []);
  console.log(`TOTAL REAL ENFYJOBS RETURNED: ${jobsList.length}`);
  
  jobsList.forEach((j, idx) => {
    console.log(`\n[${idx + 1}] Title: ${j.jobTitle || j.title}`);
    console.log(`    Status: ${j.status}`);
    console.log(`    Location: ${j.city || ''}, ${j.state || ''}, ${j.country} (${j.workMode})`);
    console.log(`    Market: ${j.market}`);
    console.log(`    Type: ${j.jobType}`);
    console.log(`    Experience: ${j.expMin}-${j.expMax} Yrs`);
    console.log(`    Skills: ${JSON.stringify(j.skillsRequired || [])}`);
    console.log(`    Created: ${j.createdAt}`);
    console.log(`    Slug/Code: ${j.slug || j.jobCode}`);
    console.log(`    Description Preview: ${(j.description || '').slice(0, 150)}...`);
  });
}

dumpAllLiveEnfyJobs().catch(console.error);
