const fetch = require('isomorphic-fetch');
const query = `
  query PostBySlug($id: ID!) {
    post(id: $id, idType: SLUG) {
      id
      title
      slug
    }
  }
`;
const variables = { id: 'world-quantum-day-2026-the-race-to-quantum-advantage-has-begun-complete-guide-to-quantum-computing-careers-and-future-impact' };

fetch('https://wp.enfycon.com/graphql', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ query, variables })
})
.then(r => r.json())
.then(d => console.log(JSON.stringify(d, null, 2)))
.catch(err => console.error(err));
