async function testPublicJobsApi() {
  const clientId = 'e1b5f6a2-6ed3-4248-bfaa-79cc31708c21';
  const clientSecret = 'OnrQ4u59lGV5Gu1HGokBHU3cqURm6hY7NSX7XFvItUI';

  const testUrls = [
    'https://enfyjobs.com/api/public-jobs/keys',
    'https://enfyjobs.com/api/jobs',
    'https://enfyjobs.com/api/jobs/public',
    'https://enfyjobs.com/api/developer/clients'
  ];

  for (const url of testUrls) {
    const res = await fetch(url, {
      headers: {
        'x-client-id': clientId,
        'x-client-secret': clientSecret,
        'Authorization': `Bearer ${clientSecret}`,
        'Content-Type': 'application/json'
      }
    });
    console.log(url, '-> status:', res.status);
    const text = await res.text();
    console.log('response preview:', text.slice(0, 300));
  }
}

testPublicJobsApi().catch(console.error);
