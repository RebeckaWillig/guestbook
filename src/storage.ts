import type { Entry } from "./types.js";


const STORAGE_KEY = "guestbook-entries";


export function saveEntries(entries: Entry[]): boolean {
  try {
    const stringifiedEntries = JSON.stringify(entries);
    localStorage.setItem(STORAGE_KEY, stringifiedEntries);
    return true;
    
  } catch (error) {
    console.log("Could not save entries: ", error);
    return false;
  }
}


export function loadEntries(): Entry[] {
  try {
    const savedEntries = localStorage.getItem(STORAGE_KEY);
    if (savedEntries === null) {
      return [];
    }

    const parsedEntries: unknown = JSON.parse(savedEntries);
    if (!Array.isArray(parsedEntries)) {
      throw new Error("Stored entries must be an array.");
    }

    return parsedEntries;

  } catch (error) {
    console.log("Could not load tasks: ", error);
    return [];
  }
}