async function testOAuthEndpoint() {
  const base = 'https://api.enfyjobs.com';
  const clientId = 'e1b5f6a2-6ed3-4248-bfaa-79cc31708c21';
  const clientSecret = 'OnrQ4u59lGV5Gu1HGokBHU3cqURm6hY7NSX7XFvItUI';

  const oauthUrls = [
    '/oauth/token',
    '/oauth/v2/token',
    '/api/oauth/token',
    '/api/developer/oauth/token',
    '/api/developer/token'
  ];

  for (const u of oauthUrls) {
    try {
      const res = await fetch(`${base}${u}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-tenant-domain': 'enfycon'
        },
        body: JSON.stringify({
          client_id: clientId,
          client_secret: clientSecret,
          grant_type: 'client_credentials'
        })
      });
      console.log(`POST ${u} -> status: ${res.status}`);
      if (res.status !== 404) {
        console.log('Response:', await res.text());
      }
    } catch(err) {
      console.log(`Error ${u}:`, err.message);
    }
  }
}

testOAuthEndpoint().catch(console.error);
