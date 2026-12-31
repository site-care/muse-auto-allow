# Muse Auto Allow

Muse Auto Allow is a small Chrome extension that clicks visible **Allow** buttons for you, but only on websites where you explicitly turn it on.

> Unofficial community tool. Not affiliated with or endorsed by Meta or Muse.

## The pain point

AI agents and browser automation often stop mid-task and wait for a human to click **Allow**. The approval itself takes one second, but it can appear again and again during a long task. That turns supposedly autonomous work into babysitting: you cannot leave the computer, the task stalls until you return, and your attention keeps getting pulled back to the same repetitive prompt.

Muse Auto Allow solves that specific interruption. Once you enable it for a trusted website, it watches for visible Allow buttons and clicks them as they appear, so routine approvals no longer block the task or require you to sit in front of the screen.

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

1. Download or clone this repository.
2. Open `chrome://extensions` in Chrome.
3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select the repository folder.
6. Open a website where you want to use Muse Auto Allow and click the extension icon to enable it for that origin.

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
