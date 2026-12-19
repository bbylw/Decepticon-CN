// Landing page interactions: header scroll state, mobile menu (native
// popover), copy buttons, and the OS tabs in the quick-start section.
// Every listener is bound per instance and released on astro:before-swap so
// the page survives client-side navigations cleanly.

function initHeader() {
  const header = document.querySelector<HTMLElement>("[data-dc-header]");
  if (!header || header.dataset.dcScroll === "1") return;
  header.dataset.dcScroll = "1";
  const ac = new AbortController();
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
  window.addEventListener("scroll", onScroll, { passive: true, signal: ac.signal });
  document.addEventListener(
    "astro:before-swap",
    () => {
      ac.abort();
      delete header.dataset.dcScroll;
    },
    { once: true },
  );
  onScroll();
}

function initMobileMenu() {
  const menu = document.querySelector<HTMLElement>("#dc-mobile-menu");
  if (!menu || menu.dataset.dcInit === "1") return;
  menu.dataset.dcInit = "1";
  // A hash link inside the popover should dismiss it before scrolling.
  menu.addEventListener("click", (e) => {
    const link = (e.target as Element | null)?.closest("a");
    if (!link) return;
    if ("hidePopover" in menu && menu.matches(":popover-open")) menu.hidePopover();
  });
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }
}

function initCopy() {
  document.querySelectorAll<HTMLElement>("[data-dc-copy]").forEach((btn) => {
    if (btn.dataset.dcInit === "1") return;
    btn.dataset.dcInit = "1";
    const icon = btn.querySelector<HTMLElement>(".dc-copy-icon");
    const copiedIcon = btn.querySelector<HTMLElement>(".dc-copied-icon");
    const label = btn.querySelector<HTMLElement>("[data-dc-copy-label]");
    const originalLabel = label?.textContent ?? "";
    btn.addEventListener("click", async () => {
      await copyText(btn.dataset.dcCopy ?? "");
      btn.classList.add("dc-copy-ok");
      icon?.classList.add("hidden");
      copiedIcon?.classList.remove("hidden");
      if (label) label.textContent = "已复制";
      window.setTimeout(() => {
        btn.classList.remove("dc-copy-ok");
        icon?.classList.remove("hidden");
        copiedIcon?.classList.add("hidden");
        if (label) label.textContent = originalLabel;
      }, 1600);
    });
  });
}

function initOsTabs() {
  const tablist = document.querySelector<HTMLElement>("[data-dc-os-tablist]");
  if (!tablist || tablist.dataset.dcInit === "1") return;
  tablist.dataset.dcInit = "1";
  const buttons = Array.from(tablist.querySelectorAll<HTMLButtonElement>("[data-dc-os-btn]"));
  const panels = Array.from(document.querySelectorAll<HTMLElement>("[data-dc-os-panel]"));
  const syncWrap = document.querySelector<HTMLElement>("[data-dc-copy-sync]");
  const syncBtn = syncWrap?.querySelector<HTMLElement>("[data-dc-copy]");
  if (buttons.length === 0) return;

  const activate = (value: string, focus = false) => {
    for (const b of buttons) {
      const active = b.dataset.dcOsBtn === value;
      b.setAttribute("aria-selected", String(active));
      b.tabIndex = active ? 0 : -1;
      b.classList.toggle("bg-dc-red", active);
      b.classList.toggle("text-white", active);
      b.classList.toggle("font-semibold", active);
      b.classList.toggle("ring-2", active);
      b.classList.toggle("ring-white/80", active);
      b.classList.toggle("underline", active);
      b.classList.toggle("decoration-white", active);
      b.classList.toggle("decoration-2", active);
      b.classList.toggle("underline-offset-[3px]", active);
      b.classList.toggle("text-dc-fog-2", !active);
      b.classList.toggle("hover:text-white", !active);
      if (active && focus) b.focus();
    }
    let code = "";
    for (const p of panels) {
      const active = p.dataset.dcOsPanel === value;
      p.hidden = !active;
      if (active) code = p.dataset.code ?? "";
    }
    if (syncBtn && code) syncBtn.dataset.dcCopy = code;
  };

  buttons.forEach((b, i) => {
    b.addEventListener("click", () => activate(b.dataset.dcOsBtn ?? "unix"));
    b.addEventListener("keydown", (e) => {
      let next = -1;
      if (e.key === "ArrowRight") next = (i + 1) % buttons.length;
      else if (e.key === "ArrowLeft") next = (i - 1 + buttons.length) % buttons.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = buttons.length - 1;
      if (next < 0) return;
      e.preventDefault();
      activate(buttons[next].dataset.dcOsBtn ?? "unix", true);
    });
  });
}

function initAll() {
  initHeader();
  initMobileMenu();
  initCopy();
  initOsTabs();
}

initAll();
document.addEventListener("astro:page-load", initAll);
