import type { Entry } from "./types.js";


const entries: Entry[] = [];


export function getEntries(): Entry[] {
  return entries;
}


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
    createdAt: new Date().toISOString()
  };

  entries.push(entry);
  return entry;
}


export function removeEntry(id: string): void {
  const index = entries.findIndex((entry) => entry.id === id);

  if (index ===-1) {
    return;
  }

  const removedEntry = entries[index];
  entries.splice(index, 1);
}