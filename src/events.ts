import { validateEntry, addEntry } from "./entries.js";
import { showFormError, renderApp } from "./render.js";


function initializeFormEvents(): void {
  const form = document.querySelector<HTMLFormElement>("#guestbook-form");
  const authorInput = document.querySelector<HTMLFormElement>("#name");
  const messageInput = document.querySelector<HTMLFormElement>("#message");

  if (form && authorInput && messageInput) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      showFormError("");

      const author = authorInput.value.trim();
      const message = messageInput.value.trim();

      const validationError = validateEntry(author, message);
      if (validationError !== null) {
        showFormError(validationError);
        return;
      }

      const entry = addEntry(author, message);
      if (!entry) {
        showFormError("Could not create entry.")
        return;
      }

      renderApp();
      authorInput.value = "";
      messageInput.value = "";
    })
  }
}

export function initializeEvents(): void {
  initializeFormEvents();
}