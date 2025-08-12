import { elements } from "./elements.js";
import { currentLanguage, currentChallenge } from "./state.js";
import { showResult } from "./ui.js";

// Helper to capture console.log output for JS code
function captureConsoleLog(fn) {
    const logs = [];
    const originalLog = console.log;
    console.log = (...args) => logs.push(args.join(" "));
    try {
        fn();
    } catch (e) {
        logs.push("Error: " + e.message);
    }
    console.log = originalLog;
    return logs.join("\n");
}

/**
 * Runs the user's code and provides feedback.
 * 
 * For JavaScript:
 *   - Executes user code and captures console.log output.
 *   - Compares code to solution for a basic correctness check.
 * 
 * For Python:
 *   - Compares user code to solution as a placeholder.
 *   - Future: Integrate Pyodide or Brython to actually run Python code in-browser.
 * 
 * Future improvements:
 *   - Add test cases for each challenge and check user output against expected output.
 *   - Provide more detailed error messages and hints.
 *   - Support for more languages.
 */
export function testCode(CHALLENGES) {
    const challenge = CHALLENGES[currentLanguage][currentChallenge - 1];
    const userCode = elements.codeInput.value;

    if (currentLanguage === "javascript") {
        // Try to run user code and capture output
        let output = "";
        try {
            output = captureConsoleLog(() => {
                // eslint-disable-next-line no-eval
                eval(userCode);
            });
            if (challenge.solution && userCode.replace(/\s/g, "") === challenge.solution.replace(/\s/g, "")) {
                showResult("success", "✅ Correct solution!");
            } else {
                showResult("info", "Your code ran. Output:<br><pre>" + output + "</pre>");
            }
        } catch (e) {
            showResult("error", "❌ Error: " + e.message);
        }
    } else if (currentLanguage === "python") {
        // For Python, just compare code as a placeholder
        // Future: Use Pyodide/Brython to actually run and test Python code
        if (userCode.replace(/\s/g, "") === challenge.solution.replace(/\s/g, "")) {
            showResult("success", "✅ Correct solution!");
        } else {
            showResult("info", "Python code checking is limited. Try to match the expected output.");
        }
    }
}