import type { Entry } from "./types.js";
import { getEntries, likeEntry, removeEntry, searchForEntries, getEntriesSortedByTime, getEntriesSortedByAuthor} from "./entries.js";


let editingEntryId: string | null = null;


export function getEditingEntryId(): string | null {
  return editingEntryId;
}


export function showFormError(message: string): void {
  const errorElement = document.querySelector("#form-error");

  if (errorElement) {
    errorElement.textContent = message;
  }
}


export function showEditFormError(message: string): void {
  const errorElement = document.querySelector("#edit-form-error");

  if (errorElement) {
    errorElement.textContent = message;
  }
}


function openEditForm(entry: Entry): void {
  const formDialog = document.querySelector<HTMLDialogElement>("#edit-form-dialog");
  const form = document.querySelector<HTMLFormElement>("#edit-form");
  const authorInput = document.querySelector<HTMLFormElement>("#edit-name");
  const messageInput = document.querySelector<HTMLFormElement>("#edit-message");
  const characterCount = document.querySelector("#edit-character-count");

  if(!(formDialog && form && authorInput && messageInput && characterCount)) {
    return;
  }

  form.reset();
  showEditFormError("");

  editingEntryId = entry.id;
  authorInput.value = entry.author;
  messageInput.value = entry.message;
  characterCount.textContent = String(entry.message.length);

  formDialog.showModal();
}


export function closeEditForm(): void {
  const formDialog = document.querySelector<HTMLDialogElement>("#edit-form-dialog");
  const form = document.querySelector<HTMLFormElement>("#edit-form");

  if (formDialog && form) {
    form.reset();
    showEditFormError("");
    formDialog.close();
    editingEntryId = null;
  }
}


function getInitials(str: string): string {
  const words = str.split(/\s+/);
  let initials = "";

  for (const word of words) {
    initials += (word[0]);
  }

  return initials;
}


function createEntry(entry: Entry): HTMLLIElement {
  const entryElement = document.createElement("li");
  entryElement.classList.add("entry");

  // Header
  const header = document.createElement("div");
  header.classList.add("entry-header");

  // -header content-
  const headerContent = document.createElement("div");

  const avatar = document.createElement("span");
  avatar.classList.add("entry-avatar");
  avatar.textContent = getInitials(entry.author);

  const author = document.createElement("h3");
  author.classList.add("entry-author");
  author.textContent = entry.author;

  const date = document.createElement("time");
  date.classList.add("entry-date");
  date.dateTime = entry.createdAt;
  date.textContent = new Date(entry.createdAt).toLocaleDateString("sv-SE");

  headerContent.append(avatar, author, date);

  // -action buttons-
  const actions = document.createElement("div");
  actions.classList.add("entry-actions");

  const likeButton = document.createElement("button");
  likeButton.classList.add("button", "button-secondary");
  likeButton.type = "button";
  likeButton.textContent = "Like";
  likeButton.addEventListener("click", () => {
    likeEntry(entry.id);
    renderApp();
  });

  const editButton = document.createElement("button");
  editButton.classList.add("button", "button-secondary");
  editButton.type = "button";
  editButton.textContent = "Edit";
  editButton.addEventListener("click", () => {
    openEditForm(entry);
  });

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

  actions.append(likeButton, editButton, deleteButton);
  header.append(headerContent, actions);

  // Message
  const message = document.createElement("p");
  message.classList.add("entry-message");
  message.textContent = entry.message;

  // Like count
  const likeCount = document.createElement("p");
  likeCount.classList.add("count");
  likeCount.textContent = `${String(entry.likes)} likes`;

  entryElement.append(header, message, likeCount);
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