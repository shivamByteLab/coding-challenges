import { elements } from "./elements.js";
import {
  setLanguage,
  nextChallenge,
  currentLanguage,
  currentChallenge,
} from "./state.js";
import { loadChallenge } from "./challenge.js";
import { showResult, hideAll } from "./ui.js";
import { testCode, toggleHint, toggleSolution } from "./handlers.js";

export function registerEvents(CHALLENGES) {
  elements.jsCard.addEventListener("click", () => {
    setLanguage("javascript");
    loadChallenge(CHALLENGES);
  });
  elements.pythonCard.addEventListener("click", () => {
    setLanguage("python");
    loadChallenge(CHALLENGES);
  });
  elements.testBtn.addEventListener("click", () => testCode(CHALLENGES));
  elements.hintBtn.addEventListener("click", toggleHint);
  elements.solutionBtn.addEventListener("click", () =>
    toggleSolution(CHALLENGES)
  );
  elements.nextBtn.addEventListener("click", () => {
    const total = CHALLENGES[currentLanguage].length;
    if (nextChallenge(total)) {
      loadChallenge(CHALLENGES);
      showResult(
        "success",
        `🎯 Welcome to Challenge ${currentChallenge}! Read the requirements and start coding.`
      );
    } else {
      showResult(
        "success",
        `🎉 Amazing! You've completed all ${
          currentLanguage.charAt(0).toUpperCase() + currentLanguage.slice(1)
        } challenges! Try the other language or ask me for more advanced challenges.`
      );
    }
  });
}

