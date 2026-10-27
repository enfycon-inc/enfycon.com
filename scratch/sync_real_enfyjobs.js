const fs = require('fs');
const path = require('path');

async function syncRealEnfyJobs() {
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
  console.log('Acquired token:', access_token);

  const res = await fetch('https://api.enfyjobs.com/api/public/jobs', {
    headers: {
      'Authorization': `Bearer ${access_token}`,
      'Content-Type': 'application/json',
      'x-tenant-domain': 'enfycon'
    }
  });

  const body = await res.json();
  const rawList = Array.isArray(body) ? body : (body.data || body.jobs || []);
  console.log(`Received ${rawList.length} jobs from EnfyJobs`);

  const activeOnly = rawList.filter(j => (j.status || '').toLowerCase() === 'active');

  const normalized = activeOnly.map((j, idx) => {
    // Strictly extract ENFY-IND-YYMMDD-XXX
    let jobCode = `IND - ${101 + idx}`;
    const slugCodeMatch = (j.slug || '').match(/enfy-ind-\d{6}-\d{3}/i) || (j.slug || '').match(/enfy-ind-\d+-\d+/i);
    if (slugCodeMatch) {
      jobCode = slugCodeMatch[0].toUpperCase().replace(/-+$/, '');
    }

    const isRemote = (j.workMode || '').toLowerCase().includes('remote');
    const city = j.city?.trim() || '';
    const state = j.state?.trim() || '';
    let location = 'India';
    if (city && state) {
      location = `${city}, ${state} (${j.workMode || 'Onsite'})`;
    } else if (city) {
      location = `${city}, India (${j.workMode || 'Onsite'})`;
    } else if (isRemote) {
      location = 'India (Remote)';
    } else {
      location = `India (${j.workMode || 'In Office'})`;
    }

    const cleanText = (j.description || '')
      .replace(/<[^>]*>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/\s+/g, ' ')
      .trim();
    const summary = cleanText.length > 220 ? cleanText.slice(0, 220) + '...' : cleanText;

    let expStr = '';
    if (j.expMin !== undefined && j.expMax !== undefined) {
      expStr = `${j.expMin}-${j.expMax} Years of exp`;
    } else if (j.expMin !== undefined) {
      expStr = `${j.expMin}+ Years of exp`;
    } else {
      expStr = '2+ Years of exp';
    }

    let salaryRange = '';
    const budgetMatch = cleanText.match(/(?:budget|ctc|salary|package)[:\s]+(₹?\s*\d+(?:\.\d+)?\s*(?:lpa|lac|lakhs?|cr))/i);
    if (budgetMatch) {
      salaryRange = budgetMatch[1].toUpperCase();
    }

    return {
      id: j.id || j.slug || `enfy-ind-${idx + 1}`,
      jobCode: jobCode,
      cleanJobCode: jobCode.replace(/\s+/g, ''),
      division: 'india',
      title: j.jobTitle || j.title || 'Specialist',
      location: location,
      country: 'India',
      city: city || (isRemote ? 'Remote' : 'India'),
      state: state || '',
      isRemote: isRemote,
      jobType: j.jobType || 'Full Time',
      taxTerms: 'Direct Hire',
      salaryRange: salaryRange,
      noticePeriod: 'Immediate to 30 Days',
      startDate: 'Immediate',
      endDate: 'N/A',
      positionsCount: '1',
      experience: expStr,
      skills: Array.isArray(j.skillsRequired) && j.skillsRequired.length > 0 ? j.skillsRequired : [j.jobTitle],
      summary: summary,
      created: j.createdAt ? j.createdAt.replace('T', ' ').slice(0, 19) : '',
      dateTimestamp: j.createdAt ? new Date(j.createdAt).getTime() : Date.now(),
      status: 'Active',
      applyUrl: '',
      rawDescription: j.description || summary
    };
  });

  const payload = {
    totalCount: normalized.length,
    jobs: normalized
  };

  const targetPath = path.join(process.cwd(), 'src', 'data', 'fallbackIndiaJobs.json');
  fs.writeFileSync(targetPath, JSON.stringify(payload, null, 2), 'utf8');
  console.log(`Saved ${normalized.length} real EnfyJobs to ${targetPath}`);
}

syncRealEnfyJobs().catch(console.error);
