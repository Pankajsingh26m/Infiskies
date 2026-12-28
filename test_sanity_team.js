const { createClient } = require('@sanity/client');

const client = createClient({
  projectId: '7ehdqeim',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false
});

async function main() {
  const team = await client.fetch('*[_type == "team"]');
  console.log(JSON.stringify(team, null, 2));
}

main().catch(console.error);
