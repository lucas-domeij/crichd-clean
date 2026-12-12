# CricHD Clean

Personal Chrome extension targeting the ad behavior observed on https://crichd.pk/charlie/manchester-city-vs-coventry-city/1664.

## Install

On Windows, download `crichd-clean.zip` from this repository's Releases page, right-click it and choose **Extract All**. Keep the extracted folder somewhere permanent.

1. Open `chrome://extensions` in Chrome.
2. Turn on **Developer mode** at the top right.
3. Click **Load unpacked** and select the extracted `crichd-clean` folder containing `manifest.json`. When installing from a source checkout, select its `extension` subfolder instead.
4. Reload your CricHD tab.

## Adding sites

Click the extension icon. On a stream tab, hit "Enable on <site>", or paste any URL (like `https://playeraio.top/alpha/chelsea-vs-manchester-city/4544`) or domain into the box and click Add. Chrome asks for permission to run on that domain. Reload the tab afterwards. Remove sites from the same list.

The defaults are crichd.pk, playeraio.top, bhalocast.pro and playerbee.top. If a stream plays inside a frame from another domain, add that domain too.

Select the folder containing `manifest.json` directly, not the ZIP or a parent folder. No Node.js installation or build is needed to use the extension.

Disable the extension on the same screen and reload to undo it. After editing extension files, click its Reload button there, then reload the website.

## Behavior

- Blocks the site's obfuscated `/assets/js/jquery.js` ad loader and known ad endpoints.
- Removes known ad links and marked ad containers, including those inserted later.
- Suppresses `window.open` and external new-tab links on every site in the list, both as the main page and inside frames. The CricHD Cricket link stays available.
- Keeps ordinary navigation, player frames, video controls, and chat markup.
- No build step, background service, analytics, or stored browsing data.

The popup guard also disables social-share popups and external new-tab player links. Network rules for known ad hosts apply to requests started by sites in the list. Access to other websites is only requested when you add them.

This is a targeted first version, not a guarantee against every ad. New player domains, other cross-origin frames, same-tab redirects to unknown ad hosts, and ads inside the video need additional rules. The extension does not bypass access controls. The nested player did not return playable content during inspection, so live playback has not been verified.

## Development

`npm install`, `npx playwright install chromium`, then `npm test`.

Implementation references: [Chrome content scripts](https://developer.chrome.com/docs/extensions/develop/concepts/content-scripts) and [network request rules](https://developer.chrome.com/docs/extensions/reference/api/declarativeNetRequest).
