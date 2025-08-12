# HTML-P: Interactive Code Challenge Platform

HTML-P is a web-based platform for practicing coding challenges in JavaScript (HTML) and Python. It offers a progressive set of tasks from beginner to advanced, instant feedback, hints, and solutions. Your progress is saved locally, so you can pick up where you left off.

## Features

- Practice JavaScript (HTML) and Python challenges, from easy to hard
- Instant feedback on your code
- Hints and solutions for each challenge
- Progress tracking with local storage
- Modular, maintainable codebase

## Getting Started

1. **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/HTML-P.git
    cd HTML-P/cloude-challange
    ```

2. **Open `index.html` in your browser:**
    - No build step is required; just open the file directly.

3. **Start coding!**
    - Select a language and begin solving challenges.
    - Use the "Hint" and "Solution" buttons if you get stuck.
    - Your progress is automatically saved in your browser.

## Project Structure

```
cloude-challange/
├── js/
│   ├── challenge.js
│   ├── elements.js
│   ├── events.js
│   ├── handlers.js
│   ├── main.js
│   ├── script.js
│   ├── state.js
│   └── ui.js
├── index.html
└── README.md
```

- `js/script.js` – Challenge definitions only (no logic)
- `js/main.js` – Entry point, initializes the app
- `js/state.js` – State management and localStorage
- `js/elements.js` – DOM element references
- `js/ui.js` – UI feedback and popups
- `js/challenge.js` – Challenge loading logic
- `js/events.js` – Event listeners and handlers
- `js/handlers.js` – Button and code testing logic

## Future Plans

- Add more languages and challenges
- Support for automated test cases
- In-browser Python execution (via Pyodide or Brython)
- User accounts and cloud progress sync

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

##