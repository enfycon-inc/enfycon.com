async function testTokenBody() {
  const url = 'https://enfyjobs.com/api/auth/token';
  const clientId = 'e1b5f6a2-6ed3-4248-bfaa-79cc31708c21';
  const clientSecret = 'OnrQ4u59lGV5Gu1HGokBHU3cqURm6hY7NSX7XFvItUI';

  // Test urlencoded body
  const formParams = new URLSearchParams();
  formParams.append('client_id', clientId);
  formParams.append('client_secret', clientSecret);
  formParams.append('grant_type', 'client_credentials');

  const res1 = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: formParams.toString()
  });
  console.log('urlencoded status:', res1.status);
  console.log('urlencoded text:', await res1.text());

  // Test Basic auth
  const basicAuth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
  const res2 = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${basicAuth}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: 'grant_type=client_credentials'
  });
  console.log('basic auth status:', res2.status);
  console.log('basic auth text:', await res2.text());
}

testTokenBody().catch(console.error);
