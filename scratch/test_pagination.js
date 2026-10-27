async function testEnfyJobsPagination() {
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

  // Test various pagination query parameters
  const queryTests = [
    'https://api.enfyjobs.com/api/public/jobs',
    'https://api.enfyjobs.com/api/public/jobs?page=1&limit=50',
    'https://api.enfyjobs.com/api/public/jobs?page=2&limit=50',
    'https://api.enfyjobs.com/api/public/jobs?limit=100',
    'https://api.enfyjobs.com/api/public/jobs?page=1&pageSize=50',
    'https://api.enfyjobs.com/api/public/jobs?take=50&skip=0'
  ];

  for (const qUrl of queryTests) {
    try {
      const res = await fetch(qUrl, {
        headers: {
          'Authorization': `Bearer ${access_token}`,
          'Content-Type': 'application/json',
          'x-tenant-domain': 'enfycon'
        }
      });
      const data = await res.json();
      const list = Array.isArray(data) ? data : (data.data || data.jobs || []);
      const total = data.total || data.totalCount || data.meta?.total || 'N/A';
      console.log(`${qUrl} -> status: ${res.status}, items returned: ${list.length}, total field: ${total}`);
      if (data.meta) {
        console.log('   meta:', data.meta);
      }
    } catch(err) {
      console.log(`Error ${qUrl}:`, err.message);
    }
  }
}

testEnfyJobsPagination().catch(console.error);
