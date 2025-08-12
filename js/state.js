export let currentLanguage = localStorage.getItem('currentLanguage') || 'javascript';
export let currentChallenge = parseInt(localStorage.getItem('currentChallenge'), 10) || 1;

export function updateProgress() {
    localStorage.setItem('currentLanguage', currentLanguage);
    localStorage.setItem('currentChallenge', currentChallenge);
}

export function setLanguage(language) {
    currentLanguage = language;
    currentChallenge = 1;
    updateProgress();
}

export function nextChallenge(totalChallenges) {
    if (currentChallenge < totalChallenges) {
        currentChallenge++;
        updateProgress();
        return true;
    }
    return false;
}