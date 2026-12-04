const DISCORD_WEBHOOK_URL =
  "https://discord.com/api/webhooks/1573699717668540469/kYoRVyRfFtkcLTOAacLEdwFzu9mc8tcTg_uCM6J6qsmSBqYNx0CBngalxHnBc3wO-Aqv";

const CUSTOM_TARGETS = ["wobbl", "gooblin", "alexg", "drake", "mushypthedanishtart"];

// Generates all 17,576 three-letter combinations (aaa through zzz)
function getAllThreeLetterHandles() {
  const letters = "abcdefghijklmnopqrstuvwxyz";
  const list = [];
  for (let i = 0; i < letters.length; i++) {
    for (let j = 0; j < letters.length; j++) {
      for (let k = 0; k < letters.length; k++) {
        list.push(letters[i] + letters[j] + letters[k]);
      }
    }
  }
  return list;
}

const WATCHLIST = Array.from(
  new Set([
    ...CUSTOM_TARGETS.map((h) => h.trim().replace(/^@+/, "").toLowerCase()),
    ...getAllThreeLetterHandles()
  ])
);

const DELAY_MS = 600; // Pace requests gently to avoid rate limits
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