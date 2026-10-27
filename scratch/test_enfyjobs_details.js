async function testEnfyJobsDetails() {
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

  const data = await res.json();
  const list = data.data || [];
  console.log(`CURRENT TOTAL JOBS FROM API: ${list.length}`);
  list.forEach((j, i) => {
    // print all fields of the first job to inspect exact field names
    if (i === 0) {
      console.log('Sample Job Object keys:', Object.keys(j));
      console.log('Sample Job Object:', JSON.stringify(j, null, 2));
    }
    console.log(`[${i+1}] Title: "${j.jobTitle || j.title}" | Status: ${j.status} | Slug: ${j.slug} | CreatedAt: ${j.createdAt}`);
  });
}

testEnfyJobsDetails().catch(console.error);
