async function inspectAuthScript() {
  const url = 'https://enfycon.enfyjobs.com/_next/static/chunks/a40fb94c0dda4c0e.js?dpl=6ceaa152ac148f2bb2255fd74a996a06903fd148';
  const res = await fetch(url);
  const text = await res.text();

  // Search for developer-login or /api/auth/token references in the script
  const idx = text.indexOf('/api/auth/developer-login');
  if (idx !== -1) {
    console.log('developer-login snippet:');
    console.log(text.slice(Math.max(0, idx - 200), Math.min(text.length, idx + 400)));
  }

  const idx2 = text.indexOf('/api/public-jobs');
  if (idx2 !== -1) {
    console.log('\npublic-jobs snippet:');
    console.log(text.slice(Math.max(0, idx2 - 200), Math.min(text.length, idx2 + 400)));
  }

  const idx3 = text.indexOf('/api/developer/clients');
  if (idx3 !== -1) {
    console.log('\ndeveloper/clients snippet:');
    console.log(text.slice(Math.max(0, idx3 - 200), Math.min(text.length, idx3 + 400)));
  }
}

inspectAuthScript().catch(console.error);
