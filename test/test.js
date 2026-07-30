const autocannon = require('autocannon');

const urls = ['http://localhost:3000', 'http://localhost:3000/stress-test'];
const duration = 30;

async function runBenchmark(url) {
  const result = await autocannon({
    url,
    duration
  });

  console.log(`${url} -> requests in ${duration}s: ${result.requests}`);
}

(async () => {
  for (const url of urls) {
    await runBenchmark(url);
  }
})().catch((err) => {
  console.error('Benchmark failed:', err);
  process.exit(1);
});