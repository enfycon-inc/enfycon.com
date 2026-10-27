async function testCeipalToken() {
  const url = 'https://api.ceipal.com/v2/createAuthtoken/';
  const clientId = 'e1b5f6a2-6ed3-4248-bfaa-79cc31708c21';
  const clientSecret = 'OnrQ4u59lGV5Gu1HGokBHU3cqURm6hY7NSX7XFvItUI';

  // Let's test with Ceipal endpoint using these credentials
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      client_id: clientId,
      client_secret: clientSecret,
    })
  });
  console.log('Ceipal v2/createAuthtoken status:', res.status);
  console.log('Response:', await res.text());
}

testCeipalToken().catch(console.error);
