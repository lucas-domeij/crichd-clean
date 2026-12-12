import { DEFAULT_SITES, getSites, originsFor } from './sites.js';

const AD_HOSTS = ['zyyvyfkeydwgv.online', 'acscdn.com', 'aclib.net', 'adcash.com'];
const AD_RULE_ID = 2;

async function sync() {
  const sites = [];
  for (const site of await getSites()) {
    if (await chrome.permissions.contains({ origins: originsFor(site) })) sites.push(site);
  }

  await chrome.scripting.unregisterContentScripts().catch(() => {});
  if (sites.length) {
    const common = {
      matches: sites.flatMap(originsFor),
      runAt: 'document_start',
      allFrames: true,
      matchOriginAsFallback: true
    };
    await chrome.scripting.registerContentScripts([
      { ...common, id: 'guard', js: ['guard.js'], world: 'MAIN' },
      { ...common, id: 'clean', js: ['clean.js'] }
    ]);
  }

  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: [AD_RULE_ID],
    addRules: sites.length ? [{
      id: AD_RULE_ID,
      priority: 1,
      action: { type: 'block' },
      condition: {
        requestDomains: AD_HOSTS,
        initiatorDomains: sites,
        resourceTypes: ['script', 'sub_frame', 'image', 'xmlhttprequest', 'ping', 'other', 'main_frame']
      }
    }] : []
  });
}

chrome.runtime.onInstalled.addListener(async ({ reason }) => {
  if (reason === 'install') await chrome.storage.local.set({ sites: DEFAULT_SITES });
  await sync();
});
chrome.runtime.onStartup.addListener(sync);
chrome.storage.onChanged.addListener((changes) => { if (changes.sites) sync(); });
chrome.permissions.onAdded.addListener(sync);
chrome.permissions.onRemoved.addListener(sync);
