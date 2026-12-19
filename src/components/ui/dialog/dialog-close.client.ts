import { mount } from "@cloudflare/nimbus-docs/client";

// Declarative `command="close-dialog"` (set by dialog.client.ts on dialog
// open) closes the dialog without JavaScript. The listener is a fallback
// for browsers without the Command API.
const supportsCommand = "command" in HTMLButtonElement.prototype;

if (!supportsCommand) {
  mount("[data-dialog-close]", (btn) => {
    const close = () => btn.closest("dialog")?.close();
    btn.addEventListener("click", close);
    return () => btn.removeEventListener("click", close);
  });
}
