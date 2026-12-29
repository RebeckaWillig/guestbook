import { validateEntry, addEntry, clearEntries } from "./entries.js";
import { showFormError, renderApp } from "./render.js";


function initializeFormEvents(): void {
  const form = document.querySelector<HTMLFormElement>("#guestbook-form");
  const authorInput = document.querySelector<HTMLFormElement>("#name");
  const messageInput = document.querySelector<HTMLFormElement>("#message");
  const characterCount = document.querySelector("#character-count");

  if (form && authorInput && messageInput && characterCount) {
    messageInput.addEventListener("input", () => {
      characterCount.textContent = messageInput.value.length;
    });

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
      characterCount.textContent = "0";
    });
  }
}


function setElementListener<T extends HTMLInputElement | HTMLSelectElement>(selector: string, listener: "input" | "change"): void {
  const element = document.querySelector<T>(selector);

  if (element) {
    element.disabled = false;
    element.addEventListener(listener, () => {
      renderApp();
    });
  }
}


function initializeToolbarEvents(): void {
  setElementListener<HTMLInputElement>("#entry-search", "input");
  setElementListener<HTMLSelectElement>("#sort-order", "change");

  const clearButton = document.querySelector("#clear-entries");
  if (clearButton) {
    clearButton.addEventListener("click", () => {
      if (confirm("Are you sure you want to delete all message entries?")) {
        clearEntries();
        renderApp();
      }
    })
  }
}


export function initializeEvents(): void {
  initializeFormEvents();
  initializeToolbarEvents();
}