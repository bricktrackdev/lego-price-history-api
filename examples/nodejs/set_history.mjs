// Price History of Any LEGO Set – Node.js example (Node 18+, ES module)
// Usage: BRICKTRACK_API_KEY=your-key node set_history.mjs

const headers = { Authorization: `Bearer ${process.env.BRICKTRACK_API_KEY}`, "Content-Type": "application/json" };

const params = new URLSearchParams({
  "set_number": "75192",
  "marketplace": "com",
  "days": "90",
});
const response = await fetch(`https://www.bricktrack.dev/api/v1/history?${params}`, { headers });
if (!response.ok) {
  console.error(`HTTP ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
