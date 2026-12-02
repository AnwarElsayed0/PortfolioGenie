// Mock AI. Replace the body of these functions with a real API call later.
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export async function improveAbout(text) {
  await wait(700);
  if (/backend/i.test(text) && /fast/i.test(text))
    return "Backend engineer who designs low-latency distributed systems, with a focus on reliability and clean, well-tested code.";
  const t = text.trim().replace(/^i\s+/i, "");
  return t ? "Engineer who " + t.charAt(0).toLowerCase() + t.slice(1) : "";
}

export async function improveProject(text) {
  await wait(700);
  if (/key-value/i.test(text))
    return "Built a distributed key-value store on Raft that handles 45,000 requests/sec with under 4 ms p99 latency.";
  const t = text.trim();
  return t ? "Built " + t.replace(/^(made|built)\s+/i, "") : "";
}
