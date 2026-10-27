async function testOauthVariants() {
  const url = 'https://api.enfyjobs.com/api/oauth/token';
  const clientId = 'e1b5f6a2-6ed3-4248-bfaa-79cc31708c21';
  const clientSecret = 'OnrQ4u59lGV5Gu1HGokBHU3cqURm6hY7NSX7XFvItUI';

  // 1. Basic Auth with urlencoded
  const basicAuth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
  const params = new URLSearchParams();
  params.append('grant_type', 'client_credentials');

  const res1 = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${basicAuth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      'x-tenant-domain': 'enfycon'
    },
    body: params.toString()
  });
  console.log('Test 1 (Basic Auth):', res1.status, await res1.text());

  // 2. URLSearchParams with client_id and client_secret in body
  const params2 = new URLSearchParams();
  params2.append('grant_type', 'client_credentials');
  params2.append('client_id', clientId);
  params2.append('client_secret', clientSecret);

  const res2 = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'x-tenant-domain': 'enfycon'
    },
    body: params2.toString()
  });
  console.log('Test 2 (Urlencoded Body):', res2.status, await res2.text());

  // 3. Without x-tenant-domain
  const res3 = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${basicAuth}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: params.toString()
  });
  console.log('Test 3 (No tenant header):', res3.status, await res3.text());
}

testOauthVariants().catch(console.error);
