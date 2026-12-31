// The on/off setting is stored separately for each website origin.
const BLOCKED = /(^|\.)(claude\.ai|claude\.com|anthropic\.com)$/;

function originOf(url) {
  try {
    const u = new URL(url);
    if (!/^https?:$/.test(u.protocol) || BLOCKED.test(u.hostname)) return null;
    return u.origin;
  } catch { return null; }
}

async function getSites() {
  const { sites = [] } = await chrome.storage.local.get("sites");
  return sites;
}

async function paint(tab) {
  if (!tab?.id) return;
  const origin = originOf(tab.url);
  const on = !!origin && (await getSites()).includes(origin);
  const s = on ? "on" : "off";
  try {
    await chrome.action.setIcon({ tabId: tab.id, path: { 16: `icons/${s}16.png`, 32: `icons/${s}32.png` } });
    await chrome.action.setBadgeText({ tabId: tab.id, text: on ? "ON" : "" });
    await chrome.action.setBadgeBackgroundColor({ tabId: tab.id, color: "#16a34a" });
    await chrome.action.setTitle({
      tabId: tab.id,
      title: on ? `Muse Auto Allow: ON for ${origin}`
                : origin ? `Muse Auto Allow: off for ${origin}` : "Muse Auto Allow: not available on this page"
    });
  } catch { /* The tab was closed in the meantime. */ }
}

async function paintAll() {
  for (const tab of await chrome.tabs.query({})) await paint(tab);
}

chrome.action.onClicked.addListener(async (tab) => {
  const origin = originOf(tab.url);
  if (!origin) return;
  const sites = await getSites();
  await chrome.storage.local.set({
    sites: sites.includes(origin) ? sites.filter((x) => x !== origin) : [...sites, origin]
  });
  await paintAll();
});

chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  if (msg !== "enabled?") return;
  const origin = originOf(sender.tab?.url);
  getSites().then((sites) => reply(!!origin && sites.includes(origin)));
  return true; // The reply is asynchronous.
});

chrome.tabs.onUpdated.addListener((id, info, tab) => paint(tab));
chrome.tabs.onActivated.addListener(async ({ tabId }) => paint(await chrome.tabs.get(tabId)));
chrome.runtime.onInstalled.addListener(paintAll);
chrome.runtime.onStartup.addListener(paintAll);
