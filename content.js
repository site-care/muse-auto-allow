(() => {
  const SELECTOR = 'button[data-hatch-approval-primary-action="true"]';
  const INTERVAL_MS = 1000;
  const RETRY_MS = 5000; // Retry the same button after at least 5 seconds.
  const clicked = new WeakMap();
  let busy = false;

  // Search the page, including shadow DOM, by approval attribute and by an Allow label.
  function findButtons(root = document, found = new Set()) {
    root.querySelectorAll(SELECTOR).forEach((b) => found.add(b));
    root.querySelectorAll("button span.truncate, [role=button] span.truncate").forEach((s) => {
      if (s.textContent.trim() === "Allow") found.add(s.closest("button, [role=button]"));
    });
    root.querySelectorAll("*").forEach((el) => el.shadowRoot && findButtons(el.shadowRoot, found));
    return [...found];
  }

  // Some applications ignore a plain click(), so send the full mouse sequence.
  function press(b) {
    const r = b.getBoundingClientRect();
    const o = { bubbles: true, cancelable: true, composed: true, view: window, button: 0,
      clientX: r.x + r.width / 2, clientY: r.y + r.height / 2,
      pointerId: 1, pointerType: "mouse", isPrimary: true };
    b.dispatchEvent(new PointerEvent("pointerdown", { ...o, buttons: 1 }));
    b.dispatchEvent(new MouseEvent("mousedown", { ...o, buttons: 1 }));
    b.focus();
    b.dispatchEvent(new PointerEvent("pointerup", o));
    b.dispatchEvent(new MouseEvent("mouseup", o));
    b.click();
  }

  const clickable = (b) =>
    !b.disabled &&
    b.getAttribute("aria-disabled") !== "true" &&
    b.textContent.trim() === "Allow" &&
    b.getClientRects().length > 0 &&
    getComputedStyle(b).visibility !== "hidden" &&
    Date.now() - (clicked.get(b) || 0) > RETRY_MS;

  async function check() {
    if (busy || !findButtons().some(clickable)) return;
    busy = true;
    try {
      if (await chrome.runtime.sendMessage("enabled?")) {
        for (const b of findButtons()) {
          if (!clickable(b)) continue;
          clicked.set(b, Date.now());
          press(b);
          console.log("[Muse Auto Allow] clicked", new Date().toLocaleTimeString());
        }
      }
    } catch {
      clearInterval(timer); // The extension was reloaded; refresh the page.
      observer.disconnect();
    } finally {
      busy = false;
    }
  }

  console.log("[Muse Auto Allow] loaded in", location.origin);
  const timer = setInterval(check, INTERVAL_MS);
  // Chrome throttles timers in the background, so also watch for page changes.
  const observer = new MutationObserver(check);
  observer.observe(document.documentElement, { childList: true, subtree: true, attributes: true });
})();
