import { getSites, toHost, originsFor } from './sites.js';

const list = document.getElementById('list');
const status = document.getElementById('status');
const current = document.getElementById('current');

async function render() {
  const sites = await getSites();
  list.replaceChildren(...sites.map(site => {
    const li = document.createElement('li');
    const remove = document.createElement('button');
    remove.textContent = 'Remove';
    remove.onclick = async () => {
      await chrome.storage.local.set({ sites: (await getSites()).filter(s => s !== site) });
      render();
    };
    li.append(site, remove);
    return li;
  }));

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const host = tab?.url?.startsWith('http') ? toHost(tab.url) : null;
  current.hidden = !host || sites.includes(host);
  current.textContent = `Enable on ${host}`;
  current.onclick = () => add(host);
}

async function add(input) {
  status.textContent = '';
  const host = toHost(input);
  if (!host) { status.textContent = 'That does not look like a URL or domain.'; return; }
  const sites = await getSites();
  if (sites.includes(host)) { status.textContent = `${host} is already on the list.`; return; }
  // Must run straight from the click so Chrome shows the permission prompt.
  const granted = await chrome.permissions.request({ origins: originsFor(host) });
  if (!granted) { status.textContent = 'Permission was not granted.'; return; }
  await chrome.storage.local.set({ sites: [...sites, host] });
  document.getElementById('url').value = '';
  render();
}

document.getElementById('add').onsubmit = (event) => {
  event.preventDefault();
  add(document.getElementById('url').value);
};
render();
