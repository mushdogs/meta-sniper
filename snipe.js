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

const THREE_LETTER_PICKS = [
  "ace","arc","axe","bit","bot","box","bug","coy","cut","dot","duo","end","era","evo","fax","fit","fix","fox","gem","gig",
  "gut","guy","hex","hit","hub","hug","ice","ink","ion","jam","jet","jig","job","joy","jug","key","kid","kit","lab","lap",
  "law","lex","lid","lit","log","lot","low","lux","mad","map","max","mid","mix","mod","mug","net","new","nil","nip","nod",
  "nom","nor","not","now","nub","nut","oak","oar","odd","off","oil","old","one","opt","orb","ore","out","owl","own","pad",
  "pan","par","paw","pay","peg","pen","pep","per","pet","pew","pie","pig","pin","pip","pit","ply","pod","pop","pot","pow",
  "pro","pry","pub","pug","pun","pup","pus","put","rag","rah","ram","ran","rap","rat","raw","ray","red","ref","reg","rep",
  "rib","rid","rig","rim","rip","rob","rod","roe","rot","row","rub","rue","rug","rum","run","rut","rye","blt","bop","bra",
  "bro","bru","bum","bun","bus","but","cab","cad","cam","can","cap","car","cat","caw","cob","cod","cog","con","coo","cop",
  "cot","cow","cox","cry","cub","cud","cue","cup","cur","dab","dad","dag","dam","dan","dap","day","den","dew","die","dig",
  "dim","din","dip","doe","dog","don","dry","dub","dud","due","dug","duh","dun","dye","ear","eat","ebb","eel","egg","ego",
  "eke","elf","elk","elm","emu","ere","erg","err","eve","ewe","eye","fad","fan","far","fat","fee","fen","few","fez","fib",
  "fig","fin","fir","flu","fly","foe","fog","fop","for","fry","fun","fur","gab","gad","gag","gal","gap","gar","gas","gay",
  "gel","get","gin","gnu","gob","god","goo","got","gum","gun","gym","gyp","vox","vex","nix","nox","zen","zep","zig","zip",
  "zit","zoo","aby","aft","age","ago","aid","aim","air","ais","ale","all","alp","alt","amp","amu","ana","and","ani","ant",
  "any","ape","app","apt","are","ark","arm","art","ash","ask","asp","ass","ate","auk","awe","awl","awn","aye","bad","bag"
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