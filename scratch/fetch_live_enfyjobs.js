async function fetchLiveEnfyJobs() {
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
  console.log('Successfully acquired access token:', access_token);

  // Probe job listing endpoints with this token
  const jobEndpoints = [
    'https://api.enfyjobs.com/api/jobs',
    'https://api.enfyjobs.com/api/public/jobs',
    'https://api.enfyjobs.com/api/career/jobs',
    'https://api.enfyjobs.com/api/developer/jobs',
    'https://api.enfyjobs.com/api/v1/jobs'
  ];

  for (const ep of jobEndpoints) {
    try {
      const res = await fetch(ep, {
        headers: {
          'Authorization': `Bearer ${access_token}`,
          'Content-Type': 'application/json',
          'x-tenant-domain': 'enfycon'
        }
      });
      console.log(`GET ${ep} -> status: ${res.status}`);
      if (res.status === 200) {
        const data = await res.json();
        console.log(`SUCCESS! Data type:`, Array.isArray(data) ? `Array [${data.length}]` : typeof data);
        console.log(`Full response preview:`, JSON.stringify(data).slice(0, 800));
        return;
      }
    } catch(err) {
      console.log(`Error ${ep}:`, err.message);
    }
  }
}

fetchLiveEnfyJobs().catch(console.error);
