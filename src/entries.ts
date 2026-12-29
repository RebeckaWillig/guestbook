import type { Entry } from "./types.js";
import { saveEntries } from "./storage.js";
import { renderApp } from "./render.js";


const entries: Entry[] = [];


export function getEntries(): Entry[] {
  return entries;
}


// Entry functions
export function validateEntry(trimmedAuthor: string, trimmedMessage: string): string | null {
  if (trimmedAuthor === "") {
    return "Name cannot be empty.";
  }
  
  if (trimmedMessage === "") {
    return "Message cannot be empty.";
  }

  return null;
}


export function addEntry(author: string, message: string): Entry | undefined {
  const trimmedAuthor = author.trim();
  const trimmedMessage = message.trim();
  const validationError = validateEntry(trimmedAuthor, trimmedMessage);

  if (validationError !== null) {
    console.log(validationError);
    return undefined;
  }

  const entry: Entry = {
    id: crypto.randomUUID(),
    author: trimmedAuthor,
    message: trimmedMessage,
    likes: 0,
    createdAt: new Date().toISOString()
  };

  entries.push(entry);
  saveEntries(entries);
  return entry;
}


export function getEntryById(id: string): Entry | undefined {
  return entries.find((entry) => entry.id === id);
}


export function likeEntry(id: string): void {
  const index = entries.findIndex((entry) => entry.id === id);

  if (index === -1) {
    return;
  }

  entries[index].likes += 1;
  saveEntries(entries);
}


export function updateEntry(id: string, author: string, message: string): void {
  const entry = getEntryById(id);

  if (!entry) {
    return;
  }

  const trimmedAuthor = author.trim();
  const trimmedMessage = message.trim();
  const validationError = validateEntry(trimmedAuthor, trimmedMessage);

  if (validationError !== null) {
    console.log(validationError);
    return;
  }

  entry.author = trimmedAuthor;
  entry.message = trimmedMessage;

  saveEntries(entries);
}


export function removeEntry(id: string): void {
  const index = entries.findIndex((entry) => entry.id === id);

  if (index === -1) {
    return;
  }

  entries.splice(index, 1);
  saveEntries(entries);
}


export function clearEntries(): void {
  entries.length = 0;
  saveEntries(entries);
  renderApp();
}


// Sort and search functions
export function searchForEntries(query: string): Entry[] {
  const searchQuery = query.toLowerCase();

  return entries.filter(
    (entry) => entry.author.toLowerCase().includes(searchQuery) || entry.message.toLowerCase().includes(searchQuery)
  );
}


export function getEntriesSortedByTime(entryList: Entry[] = entries, newestFirst: boolean): Entry[] {
  if (newestFirst) {
    return entryList.toSorted(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  } else {
    return entryList.toSorted(
      (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );
  }
}


export function getEntriesSortedByAuthor(entryList: Entry[] = entries) {
  return entryList.toSorted(
    (a, b) => a.author.localeCompare(b.author)
  );
}


export function initializeEntries(initialEntries: Entry[]): void {
  entries.length = 0;
  entries.push(...initialEntries);
}