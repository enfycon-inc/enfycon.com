async function inspectJobsPage() {
  const res = await fetch('https://enfycon.enfyjobs.com/jobs');
  console.log('Status:', res.status);
  const text = await res.text();
  console.log('Text length:', text.length);

  // Look for page title
  const title = text.match(/<title>([^<]+)<\/title>/i);
  console.log('Title:', title ? title[1] : 'No title');

  // Look for any job cards or text content
  const clean = text
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  console.log('Clean page text (first 2000 chars):');
  console.log(clean.slice(0, 2000));
}

inspectJobsPage().catch(console.error);
