# Build a Portfolio with HTML and CSS: live coding steps

A beginner practical. Students start with an empty folder and finish with a
portfolio that works on phones and laptops. Each step is small: type it, save,
refresh the browser, see the change.

**You need:** VS Code (or any editor) and a browser. No installs.

**Files:** `index.html` (the content) and `style.css` (the look).

---

## Part 1: HTML (the structure)

### Step 1: The skeleton (5 min)
Create `index.html`, type `!` and press Tab in VS Code (or type it by hand):
`<!DOCTYPE html>`, `<html>`, `<head>`, `<body>`.
- Explain: `head` = settings, `body` = what you see.
- Add `<title>` and open the file in the browser. The tab shows the title.

### Step 2: Header and navigation (5 min)
Add `<header>` with a logo link and a `<nav>` with 4 links.
- Explain `<a href="#about">`: `#` jumps to the element with `id="about"`.

### Step 3: Hero (5 min)
Add a `<section id="home">` with a photo `<img>`, an `<h1>`, a `<p>` and a
button link.
- Explain `<img src alt>`: `src` is the file path, `alt` describes the picture
  for screen readers and shows if the image fails to load.
- Explain headings `h1` to `h6`: one `h1` per page.

### Step 4: About and Skills (5 min)
About: an `<h2>` and a `<p>`. Skills: a `<ul>` with `<li>` items.
- Explain `id` (one element) vs `class` (many elements).

### Step 5: Projects (5 min)
Three `<article class="card">` blocks, each with `<h3>`, `<p>`, `<a>`.
- Tip: build one card, then copy it twice.

### Step 6: Contact form and footer (5 min)
`<form>` with `<label>` + `<input>` pairs, a `<textarea>` and a `<button>`.
- Explain: `for` on the label matches `id` on the input (click the label, the
  field gets focus). `type="email"` checks the email format for free.
- Footer with `&copy;`.

**Checkpoint:** the page works but looks plain. That is the point: HTML is
structure, CSS is style.

---

## Part 2: CSS (the look)

### Step 7: Three ways to add CSS (8 min)
Show all three. The portfolio uses each one, so point at them:
1. **Inline**: `style="..."` on one tag (the footer name in `index.html`).
   Quick, but only styles that one element and is hard to maintain.
2. **Internal**: a `<style>` block in the `<head>` (the `.highlight` rule).
   Styles this page only.
3. **External file**: `<link rel="stylesheet" href="style.css">` in `head`.
   The best way: one file styles every page.

Create `style.css`, link it, and test with `body { background: pink; }`, then
remove it. If rules clash, the closest wins: inline beats internal, internal
beats an earlier file.

### Step 7b: Selectors (8 min)
Every rule in `style.css` is labelled with its selector type. Walk through:
| Selector | Example in our file | Picks |
|---|---|---|
| Universal | `*` | everything (the reset) |
| Element | `body` | every tag of that name |
| Class | `.card` | every element with `class="card"` |
| Id | `#about` | one element (we use ids for jump links) |
| Descendant | `.nav a` | links inside the nav only |
| Group | `.form input, .form textarea` | both at once |
| Pseudo-class | `.nav a:hover`, `input:focus` | an element in a state |

When rules clash: id beats class, class beats element.

### Step 8: Variables and reset (STEP A and B in style.css) (5 min)
- `:root` variables: change `--primary` once, the whole site changes.
- The `*` reset and `box-sizing: border-box`.

### Step 9: Header with Flexbox (STEP C) (8 min)
`display: flex`, `justify-content: space-between`, `align-items: center`.
- Show it live: remove `justify-content` and watch the logo and links move.
- `position: sticky` keeps the header on top while scrolling.

### Step 10: Hero and the round avatar (STEP D and E) (8 min)
- `border-radius: 50%` turns a square into a circle.
- `margin: 0 auto` centres a block.
- `:hover` on the button.

### Step 11: Sections and skill pills (STEP F and G) (5 min)
- `max-width` + `margin: 0 auto` keeps text readable.
- `flex-wrap: wrap` and `gap` for the pills.

### Step 12: Project cards with Grid (STEP H) (8 min)
`display: grid` and `grid-template-columns: repeat(3, 1fr)`.
- Show it live: change 3 to 2.

### Step 13: Form and footer (STEP I and J) (5 min)
`flex-direction: column` to stack the fields, `:focus` to show the active one.

### Step 14: Make it responsive (STEP K) (8 min)
Open DevTools (F12), turn on the phone view, then add the `@media` block.
- The header stacks and the cards become one column.

---

## Challenges for students (pick one)
1. Change `--primary` to your favourite colour.
2. Put your own name, skills and projects in.
3. Add a fourth project card.
4. Add a "Download CV" button next to "See my work".
5. Add a hover effect to the cards (for example `transform: translateY(-4px)`).

## Publish it free (optional, 5 min)
Push the folder to GitHub, then Settings, Pages, Deploy from branch `main`.
The site goes live at `https://<username>.github.io/<repo>/`.

## Keep learning (free)
- freeCodeCamp, Responsive Web Design: https://www.freecodecamp.org/learn/2022/responsive-web-design/
- freeCodeCamp, JavaScript Algorithms and Data Structures: https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/
- W3Schools HTML: https://www.w3schools.com/html/
- W3Schools CSS: https://www.w3schools.com/css/
- W3Schools JavaScript: https://www.w3schools.com/js/
- W3Schools JavaScript HTML DOM: https://www.w3schools.com/js/js_htmldom.asp
- MDN Web Docs (reference): https://developer.mozilla.org/
