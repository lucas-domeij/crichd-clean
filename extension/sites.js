// Shared by the service worker and the popup.
export const DEFAULT_SITES = ['crichd.pk', 'playeraio.top', 'bhalocast.pro', 'playerbee.top'];

// Accepts a full URL ("https://playeraio.top/alpha/x/1") or a bare host.
export function toHost(input) {
  const value = String(input || '').trim();
  if (!value) return null;
  try {
    const host = new URL(value.includes('://') ? value : `https://${value}`).hostname.toLowerCase();
    if (!host.includes('.') || !/^[a-z0-9.-]+$/.test(host)) return null;
    return host.replace(/^www\./, '');
  } catch { return null; }
}

export const originsFor = (host) => [`*://${host}/*`, `*://*.${host}/*`];

export async function getSites() {
  const { sites } = await chrome.storage.local.get('sites');
  return Array.isArray(sites) ? sites : DEFAULT_SITES;
}
