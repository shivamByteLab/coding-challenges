// Challenge definitions only. All logic is handled in modules.
const CHALLENGES = {
    javascript: [
        {
            title: "Hello World",
            difficulty: "easy",
            description: "Write a simple HTML page that prints <b>Hello World</b>.",
            hint: "Use <code>&lt;h1&gt;Hello World&lt;/h1&gt;</code> inside the body.",
            starter: "<!-- Write your code here -->",
            solution: "<html><body><h1>Hello World</h1></body></html>"
        },
        {
            title: "Add a Button",
            difficulty: "easy",
            description: "Add a button to your HTML page with the text <b>Click Me!</b>.",
            hint: "Use the <code>&lt;button&gt;</code> tag.",
            starter: "<html><body>\n<!-- Add your button here -->\n</body></html>",
            solution: "<html><body><button>Click Me!</button></body></html>"
        },
        {
            title: "Change Text with JavaScript",
            difficulty: "medium",
            description: "Add a button and a paragraph. When the button is clicked, change the paragraph text to <b>Button Clicked!</b>.",
            hint: "Use <code>document.getElementById</code> and <code>onclick</code>.",
            starter: `<html><body>
<p id="myPara">Original Text</p>
<button id="myBtn">Click Me!</button>
<script>
// Write your JS here
</script>
</body></html>`,
            solution: `<html><body>
<p id="myPara">Original Text</p>
<button id="myBtn">Click Me!</button>
<script>
document.getElementById('myBtn').onclick = function() {
    document.getElementById('myPara').textContent = 'Button Clicked!';
};
</script>
</body></html>`
        },
        {
            title: "Simple Calculator",
            difficulty: "hard",
            description: "Create two input fields and a button. When the button is clicked, show the sum of the two numbers below.",
            hint: "Use <code>parseInt()</code> or <code>Number()</code> to convert input values.",
            starter: `<html><body>
<input id="a" type="number">
<input id="b" type="number">
<button id="sumBtn">Add</button>
<p id="result"></p>
<script>
// Write your JS here
</script>
</body></html>`,
            solution: `<html><body>
<input id="a" type="number">
<input id="b" type="number">
<button id="sumBtn">Add</button>
<p id="result"></p>
<script>
document.getElementById('sumBtn').onclick = function() {
    const a = Number(document.getElementById('a').value);
    const b = Number(document.getElementById('b').value);
    document.getElementById('result').textContent = a + b;
};
</script>
</body></html>`
        }
    ],
    python: [
        {
            title: "Print Hello",
            difficulty: "easy",
            description: "Write a Python program that prints <b>Hello</b>.",
            hint: "Use <code>print('Hello')</code>",
            starter: "# Write your code here",
            solution: "print('Hello')"
        },
        {
            title: "Sum Two Numbers",
            difficulty: "easy",
            description: "Write a program that takes two numbers as input and prints their sum.",
            hint: "Use <code>input()</code> and <code>int()</code>.",
            starter: "# Write your code here",
            solution: "a = int(input())\nb = int(input())\nprint(a + b)"
        },
        {
            title: "Check Even or Odd",
            difficulty: "medium",
            description: "Write a program that takes a number as input and prints <b>Even</b> if it's even, or <b>Odd</b> if it's odd.",
            hint: "Use the modulo operator <code>%</code>.",
            starter: "# Write your code here",
            solution: "n = int(input())\nif n % 2 == 0:\n    print('Even')\nelse:\n    print('Odd')"
        },
        {
            title: "List Comprehension",
            difficulty: "hard",
            description: "Given a list of numbers, print a new list containing only the even numbers using list comprehension.",
            hint: "Use <code>[x for x in nums if x % 2 == 0]</code>.",
            starter: "nums = [1, 2, 3, 4, 5, 6]\n# Write your code here",
            solution: "nums = [1, 2, 3, 4, 5, 6]\nevens = [x for x in nums if x % 2 == 0]\nprint(evens)"
        }
    ]
};
