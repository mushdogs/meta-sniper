const DISCORD_WEBHOOK_URL =
  "https://discord.com/api/webhooks/1573699717668540469/kYoRVyRfFtkcLTOAacLEdwFzu9mc8tcTg_uCM6J6qsmSBqYNx0CBngalxHnBc3wO-Aqv";

const CUSTOM_TARGETS = [
  "wobbl",
  "gooblin",
  "alexg",
  "drake",
  "mushy",
  "mushypthedanishtart"
];

// 60 unique 3-letter names: 10 starting with 'z', 20 starting with 'i', 30 random
const THREE_LETTER_PICKS = [
  // 10 starting with 'z'
  "zab", "zag", "zap", "zed", "zen", "zep", "zig", "zin", "zip", "zoo",
  // 20 starting with 'i'
  "ice", "icy", "ids", "iff", "ifs", "ilk", "ill", "imp", "ink", "inn",
  "ins", "ion", "ire", "irk", "ish", "ism", "ist", "its", "ivy", "ixt",
  // 30 random 3-letter names
  "ace", "arc", "axe", "bit", "bot", "box", "bug", "coy", "cut", "dot",
  "duo", "end", "era", "evo", "fax", "fit", "fix", "fox", "gem", "gig",
  "gut", "guy", "hex", "hit", "hub", "hug", "jam", "jet", "jig", "job"
];

const WATCHLIST = Array.from(
  new Set(
    [...CUSTOM_TARGETS, ...THREE_LETTER_PICKS]
      .map((h) => h.trim().replace(/^@+/, "").toLowerCase())
      .filter(Boolean)
  )
);

const DELAY_MS = 550;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function checkHandle(handle) {
  const res = await fetch(`https://horizon.meta.com/profile/${handle}`, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15"
    }
  });
  const html = await res.text();
  return (
    res.status === 404 ||
    html.includes("Page Not Found") ||
    html.includes("isn't available")
  );
}

async function sendDiscordAlert(handle) {
  await fetch(DISCORD_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      content: `🚨 **META HANDLE AVAILABLE:** \`@${handle}\`\n👉 Claim now: https://auth.meta.com/settings/account/`
    })
  });
}

async function runBatch() {
  console.log(`Checking ${WATCHLIST.length} total targets...`);
  for (const handle of WATCHLIST) {
    try {
      const available = await checkHandle(handle);
      if (available) {
        console.log(`OPEN: @${handle}`);
        await sendDiscordAlert(handle);
      }
    } catch (err) {
      console.error(`Error on @${handle}:`, err.message);
    }
    await sleep(DELAY_MS);
  }
  console.log("Pass complete.");
}

runBatch();