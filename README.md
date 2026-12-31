# Muse Auto Allow

![Muse Auto Allow: repetitive approval prompts dissolving into an unblocked path](assets/hero.png)

Muse Auto Allow is a small Chrome extension that clicks visible **Allow** buttons for you, but only on websites where you explicitly turn it on.

> Unofficial community tool. Not affiliated with or endorsed by Meta or Muse.

## The pain point

AI agents and browser automation often stop mid-task and wait for a human to click **Allow**. The approval itself takes one second, but it can appear again and again during a long task. That turns supposedly autonomous work into babysitting: you cannot leave the computer, the task stalls until you return, and your attention keeps getting pulled back to the same repetitive prompt.

Muse Auto Allow solves that specific interruption. Once you enable it for a trusted website, it watches for visible Allow buttons and clicks them as they appear, so routine approvals no longer block the task or require you to sit in front of the screen.

![Before: repeated Allow prompts stall the agent. After: Muse Auto Allow clicks them and work continues.](assets/before-after.png)

It removes that repetitive step only for websites you choose:

- You enable it per website origin, not globally.
- Click the extension icon to toggle the current website on or off.
- The toolbar icon shows whether Auto Allow is active on the current site.
- It watches for newly added Allow buttons, including buttons inside shadow DOM.
- It does not run on Claude or Anthropic websites.

This is useful for long-running browser automation, testing, and other repetitive workflows where the same approval prompt keeps interrupting work you have already decided to allow.

## Safety

Muse Auto Allow clicks approval buttons without asking you each time. Only enable it on websites you trust and only when you understand what those approvals permit. An Allow button may grant access, approve an action, or confirm a change.

The extension is off by default. Enabling one origin does not enable any other origin.

## Install

Muse Auto Allow is not in the Chrome Web Store, so install it from the GitHub release:

1. Download `muse-auto-allow-v1.1.0.zip` from the [latest release](https://github.com/site-care/muse-auto-allow/releases/latest).
2. Unzip it into a folder you will keep. Chrome loads the extension from that folder, so do not delete it after installing.
3. Open `chrome://extensions` in Chrome.
4. Enable **Developer mode** in the top right.
5. Click **Load unpacked**.
6. Select the unzipped folder, the one containing `manifest.json`.
7. Pin Muse Auto Allow from Chrome's extensions menu so its icon stays visible.
8. Open Muse or another website where you want to use it, then click the extension icon once to enable it for that website. The icon turns green and shows `ON`.
9. Click the icon again on the same website to turn it off.

To update, download the new release, unzip it over the same folder, then click the reload icon for Muse Auto Allow on `chrome://extensions`.

A `.crx` file is not provided because Chrome blocks normal off-store CRX installation on Windows and macOS. The ZIP plus **Load unpacked** is the supported way to install this extension outside the Chrome Web Store.

## How it works

The background service worker stores the list of enabled origins in `chrome.storage.local` and updates the toolbar icon for each tab.

The content script checks the page once per second and also observes DOM changes. It looks for visible, enabled buttons whose text is exactly `Allow`, including buttons marked with `data-hatch-approval-primary-action="true"`. Before clicking, it asks the background worker whether the current origin is enabled.

Some applications ignore a plain `click()` call, so Muse Auto Allow sends a complete pointer and mouse event sequence before calling `click()`.

## Permissions

- `storage`: saves the list of enabled website origins.
- `tabs`: reads the current tab URL so the extension can apply the per-origin setting and update its icon.
- Content scripts run on HTTP and HTTPS pages so the extension can find Allow buttons on websites you enable. Claude and Anthropic domains are excluded.

## License

MIT
