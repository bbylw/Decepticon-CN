// Landing page interactions: header scroll state, mobile menu, copy buttons,
// and the OS tabs in the quick-start section. Idempotent, re-bound on every
// Astro page load.

function initHeader() {
  const header = document.querySelector<HTMLElement>("[data-dc-header]");
  if (!header) return;
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
  if (header.dataset.dcScroll !== "1") {
    header.dataset.dcScroll = "1";
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("astro:before-swap", () => {
      window.removeEventListener("scroll", onScroll);
      header.dataset.dcScroll = "0";
    });
  }
  onScroll();
}

function initMobileMenu() {
  document.querySelectorAll<HTMLElement>("[data-dc-menu-btn]").forEach((btn) => {
    if (btn.dataset.dcInit === "1") return;
    btn.dataset.dcInit = "1";
    const menu = document.querySelector<HTMLElement>("[data-dc-mobile-menu]");
    const openIcon = btn.querySelector<HTMLElement>("[data-dc-icon-open]");
    const closeIcon = btn.querySelector<HTMLElement>("[data-dc-icon-close]");
    if (!menu) return;
    btn.addEventListener("click", () => {
      const isOpen = !menu.classList.contains("hidden");
      menu.classList.toggle("hidden", isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
      openIcon?.classList.toggle("hidden", !isOpen);
      closeIcon?.classList.toggle("hidden", isOpen);
    });
    menu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        menu.classList.add("hidden");
        btn.setAttribute("aria-expanded", "false");
        openIcon?.classList.remove("hidden");
        closeIcon?.classList.add("hidden");
      });
    });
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
  const buttons = Array.from(document.querySelectorAll<HTMLElement>("[data-dc-os-btn]"));
  if (buttons.length === 0) return;
  const panels = Array.from(document.querySelectorAll<HTMLElement>("[data-dc-os-panel]"));
  const syncWrap = document.querySelector<HTMLElement>("[data-dc-copy-sync]");
  const syncBtn = syncWrap?.querySelector<HTMLElement>("[data-dc-copy]");

  const activate = (value: string) => {
    buttons.forEach((b) => {
      const active = b.dataset.dcOsBtn === value;
      b.setAttribute("aria-selected", String(active));
      b.classList.toggle("bg-dc-red", active);
      b.classList.toggle("text-white", active);
      b.classList.toggle("text-dc-fog-3", !active);
    });
    let code = "";
    panels.forEach((p) => {
      const active = p.dataset.dcOsPanel === value;
      p.hidden = !active;
      if (active) code = p.dataset.code ?? "";
    });
    if (syncBtn && code) syncBtn.dataset.dcCopy = code;
  };

  buttons.forEach((b) => {
    if (b.dataset.dcInit === "1") return;
    b.dataset.dcInit = "1";
    b.addEventListener("click", () => activate(b.dataset.dcOsBtn ?? "unix"));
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
