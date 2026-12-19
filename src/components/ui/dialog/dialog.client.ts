import { lockScroll, mount, unlockScroll } from "@cloudflare/nimbus-docs/client";

mount("[data-dialog]", (root) => {
  if (!(root instanceof HTMLDialogElement)) return () => {};
  const dialog = root;

  const sync = () => (dialog.open ? lockScroll() : unlockScroll());
  const observer = new MutationObserver(sync);
  observer.observe(dialog, { attributes: true, attributeFilter: ["open"] });

  // Prefer the platform: `closedby="any"` gives light dismiss, and
  // `command="close-dialog"` + `commandfor` closes the dialog declaratively.
  // Wire those where supported and keep the imperative fallback for older
  // browsers only.
  const supportsCommand = "command" in HTMLButtonElement.prototype;
  const supportsClosedBy = "closedBy" in HTMLDialogElement.prototype;

  if (!dialog.id) dialog.id = "nb-dialog";
  const closers = Array.from(dialog.querySelectorAll<HTMLButtonElement>("[data-dialog-close]"));
  if (supportsCommand) {
    for (const btn of closers) {
      btn.setAttribute("command", "close-dialog");
      btn.setAttribute("commandfor", dialog.id);
    }
  }

  const ac = new AbortController();
  const { signal } = ac;

  // Close on a backdrop click only when the press started there too: a text
  // selection dragged out of the dialog ends with a click on the backdrop.
  if (!supportsClosedBy) {
    let pressedOn: EventTarget | null = null;
    dialog.addEventListener(
      "pointerdown",
      (e: PointerEvent) => {
        pressedOn = e.target;
      },
      { signal },
    );
    dialog.addEventListener(
      "click",
      (e: MouseEvent) => {
        if (e.target === dialog && pressedOn === dialog) dialog.close();
        pressedOn = null;
      },
      { signal },
    );
  }

  return () => {
    ac.abort();
    observer.disconnect();
    // A swap while open never fires `close`; balance the scroll lock.
    if (dialog.open) unlockScroll();
  };
});
