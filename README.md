# Muse Auto Allow

![Muse Auto Allow: repetitive approval prompts dissolving into an unblocked path](assets/hero-atari.png)

Muse Auto Allow is a small browser extension for people using Muse in the browser. It clicks the exact visible **Allow** button for you, but only on websites where you explicitly turn it on.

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

## Exactly what it clicks

Muse Auto Allow clicks only a visible button whose label is exactly **Allow**.

It does **not** click **Allow once**. It also does not click **Allow always**, **Approve**, **Continue**, **OK**, or any other confirmation button. If a prompt offers **Allow once** instead of plain **Allow**, this extension leaves it alone and you still decide yourself.

That distinction is intentional. The extension is for the repetitive plain **Allow** prompts that interrupt Muse in the browser during a task you have already chosen to run on a website you explicitly enabled. It is not a general auto-approve tool for every dialog a website can show.

## Free and open source

Muse Auto Allow is completely free. There is no paid tier, account, subscription, tracking, or upsell. The full source code is in this repository under the MIT license, so anyone can inspect it, modify it, or redistribute it.

## Typical use case

You use Muse in Chrome and give it a long browser task, for example researching dozens of pages, updating listings, checking accounts, or working through a repetitive web workflow. Muse can do the work, but every so often it stops and waits for you to click **Allow**. If you walk away, the whole task sits idle until you come back.

A concrete example is posting to Facebook through Muse in the browser. Muse may ask for plain **Allow** before every post, comment, or similar action. One approval is fine. Twenty approvals during one posting run are not: the run keeps stopping, and you have to stay at the computer clicking the same button before each post or comment can go out.

With Muse Auto Allow enabled for that website, those routine plain **Allow** prompts are clicked as they appear and the posting run keeps moving. You still decide which website to trust by turning the extension on for that origin, and you can turn it off again with one click. Prompts that say **Allow once** are not clicked.

## Do not trust it? Have AI review the code

You do not need to take our word for it, and you do not need to read JavaScript yourself. Download the release ZIP or clone this repository, give the files to an AI assistant you trust, and ask it to audit the extension before you install it.

A useful prompt is:

```text
Review this browser extension before I install it. Read manifest.json,
background.js, and content.js. Explain in plain language what it can access,
what it clicks, what data it stores, whether it sends data anywhere, which
websites it runs on, and what could go wrong if I enable it on a website.
Point to the exact lines behind each claim and give me a clear install or
do-not-install recommendation.
```

That review is not a guarantee, but it is a practical way to understand the code without trusting the author blindly. The extension is intentionally small: three source files, no build step, no external dependencies, and no network requests of its own.

## Safety

Muse Auto Allow clicks approval buttons without asking you each time. Only enable it on websites you trust and only when you understand what those approvals permit. An Allow button may grant access, approve an action, or confirm a change.

The extension is off by default. Enabling one origin does not enable any other origin.

## Browser support

- **Chrome, Edge, Brave, Opera, Vivaldi, and other Chromium browsers:** use `muse-auto-allow-chromium-v1.1.0.zip`.
- **Firefox:** use `muse-auto-allow-firefox-v1.1.0.zip`. It has a Firefox-specific manifest.
- **Safari:** not supported yet. Safari extensions need a separate macOS app wrapper and Apple signing, so there is no honest one-click Safari download in this release.

## Install in Chrome and other Chromium browsers

Muse Auto Allow is not in the Chrome Web Store, so install it from the GitHub release:

1. Download `muse-auto-allow-chromium-v1.1.0.zip` from the [latest release](https://github.com/site-care/muse-auto-allow/releases/latest).
2. Unzip it into a folder you will keep. The browser loads the extension from that folder, so do not delete it after installing.
3. Open the extensions page: `chrome://extensions` in Chrome, `edge://extensions` in Edge, or `brave://extensions` in Brave.
4. Enable **Developer mode**.
5. Click **Load unpacked**.
6. Select the unzipped folder, the one containing `manifest.json`.
7. Pin Muse Auto Allow from the browser extensions menu so its icon stays visible.
8. Open Muse in the browser, or another website where you want to use it, then click the extension icon once to enable it for that website. The icon turns green and shows `ON`.
9. Click the icon again on the same website to turn it off.

To update, download the new release, unzip it over the same folder, then click the reload icon for Muse Auto Allow on the extensions page.

A `.crx` file is not provided because Chrome blocks normal off-store CRX installation on Windows and macOS. The ZIP plus **Load unpacked** is the supported way to install this extension outside the Chrome Web Store.

## Install in Firefox

Firefox requires extensions to be signed by Mozilla for permanent installation in the regular release. Until Muse Auto Allow is published and signed through Mozilla Add-ons, the Firefox ZIP can be loaded temporarily for testing:

1. Download `muse-auto-allow-firefox-v1.1.0.zip` from the [latest release](https://github.com/site-care/muse-auto-allow/releases/latest) and unzip it.
2. Open `about:debugging#/runtime/this-firefox` in Firefox.
3. Click **Load Temporary Add-on**.
4. Select `manifest.json` in the unzipped folder.
5. Open Muse in Firefox and click the extension icon once to enable it for that website.

Temporary add-ons are removed when Firefox restarts. A permanent Firefox install needs a Mozilla-signed package from Mozilla Add-ons.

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
