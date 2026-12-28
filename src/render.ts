import type { Entry } from "./types.js";
import { getEntries, removeEntry, searchForEntries, getEntriesSortedByTime, getEntriesSortedByAuthor } from "./entries.js";


export function showFormError(message: string): void {
  const errorElement = document.querySelector("#form-error");

  if (errorElement) {
    errorElement.textContent = message;
  }
}


function createEntry(entry: Entry): HTMLLIElement {
  const entryElement = document.createElement("li");
  entryElement.classList.add("entry");

  // Header
  const header = document.createElement("div");
  header.classList.add("entry-header");

  // -header content-
  const headerContent = document.createElement("div");

  const author = document.createElement("h3");
  author.classList.add("entry-author");
  author.textContent = entry.author;

  const date = document.createElement("time");
  date.classList.add("entry-date");
  date.dateTime = entry.createdAt;
  date.textContent = new Date(entry.createdAt).toLocaleDateString("sv-SE");

  headerContent.append(author, date);

  // -delete button-
  const deleteButton = document.createElement("button");
  deleteButton.classList.add("button", "button-danger");
  deleteButton.type = "button";
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", () => {
    if (confirm("Are you sure you want to delete this entry?")) {
      removeEntry(entry.id);
      renderApp();
    }
  });

  header.append(headerContent, deleteButton);

  // Message
  const message = document.createElement("p");
  message.classList.add("entry-message");
  message.textContent = entry.message;

  entryElement.append(header, message);
  return entryElement;
}


function getVisibleEntries(): Entry[] {
  const searchInput = document.querySelector<HTMLInputElement>("#entry-search");
  const sortOrder = document.querySelector<HTMLSelectElement>("#sort-order");

  const query = searchInput?.value ?? "";
  const sort = sortOrder?.value ?? "default";

  let visibleEntries = searchForEntries(query);

  switch (sort) {
    case "newest-first":
      visibleEntries = getEntriesSortedByTime(visibleEntries, true);
      break;
    case "oldest-first":
      visibleEntries = getEntriesSortedByTime(visibleEntries, false);
      break;
    case "author":
      visibleEntries = getEntriesSortedByAuthor(visibleEntries);
      break;
  }

  return visibleEntries;
}


function renderEntries(entryList: Entry[] = getEntries()): void {
  const entryListElement = document.querySelector("#entry-list");
  const emptyState = document.querySelector<HTMLElement>("#empty-state");

  if (!entryListElement || !emptyState) {
    return;
  }
  
  entryListElement.replaceChildren();

  emptyState.hidden = entryList.length != 0;
  emptyState.textContent = getEntries().length > 0 ? "No messages match your search" : "No messages yet. Be the first to say hello!";

  entryList.forEach((entry) => {
    const entryElement = createEntry(entry);
    entryListElement.append(entryElement);
  })
}


function renderStatistics(): void {
  const totalEntries: number = getEntries().length;
  
  const entryCount = document.querySelector("#entry-count");

  if (entryCount) {
    entryCount.textContent = String(totalEntries);
  }
}


export function renderApp(): void {
  renderEntries(getVisibleEntries());
  renderStatistics();
}