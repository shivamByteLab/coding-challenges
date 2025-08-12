import { elements } from './elements.js';
import { currentLanguage, currentChallenge } from './state.js';
import { hideAll } from './ui.js';

export function loadChallenge(CHALLENGES) {
    const challenge = CHALLENGES[currentLanguage][currentChallenge - 1];
    if (!challenge) return;
    elements.challengeTitle.textContent = `Challenge ${currentChallenge}: ${challenge.title}`;
    elements.difficultyBadge.textContent = challenge.difficulty.charAt(0).toUpperCase() + challenge.difficulty.slice(1);
    elements.difficultyBadge.className = `difficulty ${challenge.difficulty}`;
    elements.challengeDescription.innerHTML = challenge.description;
    elements.hintText.innerHTML = challenge.hint;
    elements.codeInput.value = challenge.starter || '';
    const totalChallenges = CHALLENGES[currentLanguage].length;
    elements.currentChallengeSpan.textContent = currentChallenge;
    elements.totalChallengesSpan.textContent = totalChallenges;
    const progress = (currentChallenge / totalChallenges) * 100;
    elements.progressFill.style.width = progress + '%';
    if (challenge.solution) {
        elements.solutionCode.textContent = challenge.solution;
    }
    hideAll();
}