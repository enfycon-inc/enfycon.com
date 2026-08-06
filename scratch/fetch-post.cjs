const fs = require('fs');

async function run() {
  const query = {
    query: `query { post(id: "how-to-access-the-best-free-ai-tools-without-signing-up", idType: SLUG) { id title content } }`
  };
  const res = await fetch('https://wp.enfycon.com/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(query)
  });
  const data = await res.json();
  const post = data.data?.post;
  console.log('Title:', post?.title);
  console.log('Content length:', post?.content?.length);
  fs.writeFileSync('./scratch/post-content.html', post?.content || '');
  console.log('Saved raw content to scratch/post-content.html');
}

run().catch(console.error);
