import { loadEntries } from "./storage.js";
import { initializeEntries } from "./entries.js";
import { initializeEvents } from "./events.js";
import { renderApp } from "./render.js";


initializeEntries(loadEntries());
initializeEvents();
renderApp();