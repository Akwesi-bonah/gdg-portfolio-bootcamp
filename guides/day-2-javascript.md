# Make the Portfolio Come Alive with JavaScript: live coding steps

Day 2 of the bootcamp. Students already have the HTML and CSS portfolio.
Today they add `script.js`. Each step adds one feature and teaches one idea.
Type, save, refresh, watch it work.

**You need:** the portfolio from the HTML and CSS session, VS Code, and a browser.
**Open the console:** F12 (or right-click, Inspect), then the **Console** tab.

**Rule of three:** HTML = what it **is**, CSS = how it **looks**,
JavaScript = what it **does**.

---

## Part A: Programming fundamentals (about 35 min, slides 3 to 13)
Use the console and `practice/fundamentals.js` (sections 1 to 5) for live demos.
1. **What is programming:** instructions; input, process, output.
2. **What is JavaScript:** the language of the web (1995), runs in every
   browser, also on servers (Node.js). **Not the same as Java.**
3. **Statements and comments:** one instruction ends with `;`, runs top to
   bottom; `//` and `/* */` comments.
4. **Identifiers:** the names of variables and functions.
5. **Naming rules (must):** letters, digits, `_`, `$`; no digit first; no
   spaces or hyphens; no reserved words; case sensitive.
   **Habits (should):** camelCase, meaningful, UPPER_CASE constants,
   booleans like `isDark`. Then the "valid or not?" quiz.
6. **Variables:** labelled boxes; keyword, name, value.
7. **Declare, initialize, assign:** `let age;` (undefined), `let age = 20;`,
   `age = 21;`. A `const` must be initialized at once.
8. **let, const, var:** const by default, let when it changes, avoid var.
9. **Data types:** string, number, boolean, undefined, null, bigint, symbol
   (primitive) and object (arrays too). `typeof`, and the `"20" + 5` trap.

## Part B: The DOM (about 30 min, slides 17 to 26)
Source: MDN Web Docs, "Document Object Model (DOM)". Demo every line in the
console on the portfolio (section 6 of `practice/fundamentals.js`).
1. **What the DOM is:** the browser's model of the page as a tree of objects;
   JS changes the tree and the page redraws (the HTML file does not change).
2. **The tree:** document, html, head, body; parents, children, siblings.
   Show the Elements tab.
3. **Nodes:** document, element, text, attribute; `console.dir(document.body)`.
4. **Select:** `getElementById`, `querySelector`, `querySelectorAll`
   (same selectors as CSS); `null` means no match.
5. **Change:** `textContent` (safe default), `innerHTML` (never with visitor
   input), `style`, `classList` (best practice).
6. **Attributes and values:** `getAttribute`, `setAttribute`, `.src`,
   `.value` (always a string).
7. **Create and remove:** `createElement`, fill, `append`/`prepend`, `remove`.
8. **Events:** `addEventListener`, click, input, submit, keydown, the
   `event` object and `event.target`.
9. **Move around:** `parentElement`, `children`, `nextElementSibling`,
   `closest`.
10. **Cheat sheet:** find it, change it, react to it.

## Part C: Build the portfolio features (steps below)

## Step 0: Connect the script (5 min)
Create `script.js` next to `index.html` and add this in the `<head>`:
```html
<script src="script.js" defer></script>
```
- `defer` runs the script after the HTML is ready, so JS can find every element.

## Step 1: Hello, console (10 min): variables and data types
```js
console.log("Hello from script.js!");
const myName = "Akwesi Bonah";   // string, will not change
let visits = 1;                  // number, can change
const isLearning = true;         // boolean
console.log(`Visits: ${visits}`);
```
- `const` vs `let`. Strings, numbers, booleans.
- Template literals: backticks with `${...}` inside.
- Students type in the console too: `2 + 3`, `"Hi " + myName`.

## Step 2: Change the page (5 min): the DOM
Footer year updates itself:
```js
const yearSpan = document.getElementById("year");
yearSpan.textContent = new Date().getFullYear();
```
- The DOM is the page as JavaScript sees it. Find an element, change it.

## Step 3: Arrays and timers (10 min): rotating job title
- An array of roles, an index, `if` to start again at the end.
- A **function** `showNextRole()`, run every 2 seconds with `setInterval`.
- Challenge: add your own role to the list.

## Step 4: Events (15 min): dark mode button
- `addEventListener("click", ...)`: run code when something happens.
- `classList.add/remove/contains`: JS switches a CSS class, CSS does the look
  (`body.dark` swaps the colour variables).
- The `? :` shortcut: `isDark ? "light" : "dark"`.
- `localStorage` remembers the choice after a refresh. Demo: refresh the page.

## Step 5: Toggle a class (5 min): phone menu
- `classList.toggle("open")` adds or removes in one line.
- `querySelectorAll("a")` + `forEach`: close the menu when a link is tapped.
- Test in DevTools phone view.

## Step 6: Objects and loops (15 min): project cards from data
- An **object** groups facts about one thing: `{ title, description, image, link }`.
- An **array of objects** is a list of projects.
- `forEach` + `createElement` + `innerHTML` with a template literal builds each card.
- Big idea: change the **data**, the page follows. Add a 4th project as an
  object, no HTML needed.

## Step 7: Forms (15 min): check what the visitor typed
- `submit` event, `event.preventDefault()` stops the reload.
- `.value.trim()` reads the input.
- `if / else if / else` with `===`, `!`, `.includes("@")`, `.length`.
- Show a friendly error or a thank-you message, then `form.reset()`.

## Step 8: Scroll events (5 min): back-to-top button
- `window.scrollY` and the `scroll` event show the button after 400px.
- `window.scrollTo({ top: 0, behavior: "smooth" })`.

---

## Debugging tips to show live
- Red error in the console? Read the line number, click it.
- `null` errors usually mean a wrong id: compare the HTML id and the JS string.
- Use `console.log()` to see a value at any point.

## Challenges (pick one)
1. Add your own project to the `projects` array.
2. Add a "Copy email" button that uses `navigator.clipboard.writeText()`.
3. Count how many times the dark mode button was clicked and log it.
4. Show a greeting by time of day: "Good morning" before 12, else "Good afternoon".
5. Add a project filter: buttons that show only "Web" or "Mobile" projects.

**Timing:** about 90 to 100 minutes plus challenges.

## Keep learning (free)
- freeCodeCamp, Responsive Web Design: https://www.freecodecamp.org/learn/2022/responsive-web-design/
- freeCodeCamp, JavaScript Algorithms and Data Structures: https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/
- W3Schools HTML: https://www.w3schools.com/html/
- W3Schools CSS: https://www.w3schools.com/css/
- W3Schools JavaScript: https://www.w3schools.com/js/
- W3Schools JavaScript HTML DOM: https://www.w3schools.com/js/js_htmldom.asp
- MDN Web Docs (reference): https://developer.mozilla.org/
