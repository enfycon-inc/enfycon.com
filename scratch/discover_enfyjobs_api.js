async function getEnfyJobsScripts() {
  const res = await fetch('https://enfyjobs.com/jobs');
  const html = await res.text();
  const scriptRegex = /<script\s+src="([^"]+)"/g;
  let m;
  const scriptUrls = [];
  while ((m = scriptRegex.exec(html)) !== null) {
    scriptUrls.push(m[1]);
  }
  console.log('Found scripts:', scriptUrls);

  // Download and inspect chunks for api endpoints or fetch calls
  for (const sUrl of scriptUrls) {
    const fullUrl = sUrl.startsWith('http') ? sUrl : `https://enfyjobs.com${sUrl}`;
    const sRes = await fetch(fullUrl);
    const sText = await sRes.text();
    const apiMatches = sText.match(/\/api\/[a-zA-Z0-9_\-\/]+/g) || [];
    if (apiMatches.length > 0) {
      console.log(`Script ${sUrl} has API endpoints:`, Array.from(new Set(apiMatches)));
    }
  }
}

getEnfyJobsScripts().catch(console.error);
