import { registerEvents } from './events.js';
import { loadChallenge } from './challenge.js';
import { currentLanguage } from './state.js';

// Assume CHALLENGES is globally available or imported
document.addEventListener('DOMContentLoaded', () => {
    registerEvents(CHALLENGES);
    loadChallenge(CHALLENGES);
});