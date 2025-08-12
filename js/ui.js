import { elements } from './elements.js';

export function showResult(type, message) {
    elements.resultArea.className = `result ${type}`;
    elements.resultArea.innerHTML = message;
    elements.resultArea.classList.remove('hidden');
    setTimeout(() => {
        elements.resultArea.classList.add('hidden');
    }, 5000);
}

export function hideAll() {
    elements.hintArea.classList.add('hidden');
    elements.solutionArea.classList.add('hidden');
    elements.resultArea.classList.add('hidden');
    elements.hintBtn.textContent = '💡 Get Hint';
    elements.solutionBtn.textContent = '🔍 Show Solution';
}