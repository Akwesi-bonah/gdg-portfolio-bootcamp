# Build Your Portfolio with HTML, CSS and JavaScript

A beginner-friendly personal portfolio, built live at the **GDG bootcamp** by
**Akwesi Bonah**. No frameworks, no installs, no build tools: just open
`index.html` in a browser and start learning.

![The finished portfolio on a laptop](docs/portfolio-desktop.png)

<p align="center">
  <img src="docs/portfolio-phone.png" alt="The portfolio on a phone" width="260">
</p>

---

## What you will learn

### Day 1: HTML and CSS (78 slides)

**HTML**
- What HTML is, the anatomy of a tag, and the page skeleton
- Everything inside `<head>`: doctype, `charset`, `viewport`, description,
  title, favicon
- Headings, paragraphs and text formatting: `strong`, `em`, `mark`, `small`,
  `sub`, `sup`, `blockquote`, `code`, `pre`
- Links in depth: absolute and relative paths, `#id` jumps, new tabs,
  `mailto:`, `tel:`, downloads
- Images in depth: `alt`, width and height, `figure` and `figcaption`,
  JPG, PNG, SVG and WebP
- Lists and tables (`thead`, `tbody`, `th`, `colspan`, `caption`)
- Comments, character entities (`&copy;`, `&lt;`, `&nbsp;`), `class`, `id`
  and `data-*` attributes, global attributes, void elements
- `<video>`, `<audio>` and `<iframe>` (YouTube and Google Maps)
- Forms in depth: how a form sends data, 12 input types, radio, checkbox,
  `select`, `textarea`, `label`
- Page structure: `header`, `nav`, `main`, `section`, `article`, `aside`,
  `footer`; `div` or `section`
- Accessibility: alt text, labels, heading order, ARIA labels, contrast

**CSS**
- The three ways to add CSS, the parts of a rule, comments
- Selectors: element, class, id, group, descendant, attribute, position
  (`:nth-child`, `:not`), states (`:hover`, `:focus`, `:checked`),
  pseudo-elements (`::before`, `::after`)
- The cascade: specificity scores, inheritance, `!important`, variables
- Colours (names, hex, rgb, hsl, transparency) and units (px, %, em, rem,
  vw, vh)
- Typography and Google Fonts, text and list styles, backgrounds and gradients
- The box model: margin and padding shorthand, borders, rounded corners,
  outlines, `box-sizing`
- `display`, `position` (relative, absolute, fixed, sticky), `z-index`,
  `overflow`, `object-fit`, four ways to centre
- Flexbox and Grid in depth, including responsive cards without media queries
- Transitions, 2D transforms, keyframe animations, shadows, opacity and filters
- Mobile-first media queries, resets, browser support and performance

Topics from the books that are too advanced for day one (floats, 3D
transforms, canvas and others) are left to the books in `books/`.

### Day 2: JavaScript (40 slides)
- Introduction to programming: algorithms, how computers run code, languages
- What JavaScript is (and why it is not Java)
- Statements and comments
- Identifiers and the rules for naming them
- Variables: declare, initialize and assign; `let`, `const` and `var`
- Data types and `typeof`
- The DOM: the page as a tree, selecting, changing, creating and removing
  elements, attributes, events, moving around the tree
- Functions, arrays, objects, loops, `if / else`, events and `localStorage`

---

## The portfolio features (built with JavaScript)

| # | Feature | JavaScript idea |
|---|---|---|
| 1 | A hello in the console | Variables and data types |
| 2 | Footer year updates itself | The DOM: find and change |
| 3 | Rotating job title | Functions, arrays, timers |
| 4 | Dark mode that remembers your choice | Events, `classList`, `localStorage` |
| 5 | Phone menu | Toggling a class |
| 6 | Project cards built from data | Objects and loops |
| 7 | Contact form that checks what you typed | Conditions: `if / else` |
| 8 | Back-to-top button | Scroll events |

---

## See JavaScript work

`learn-js/index.html` is a page of live demos. Type, click and watch the code
run, then open `learn-js/learn-js.js` to read it.

![Live JavaScript demos](docs/learn-js.png)

Demos: variables and data types, valid identifier checker, declare /
initialize / assign, the DOM, events log, `if / else`, arrays and loops.

---

## Files

```
.
├── index.html                 home page linking everything (GitHub Pages)
├── portfolio/                 the website you build
│   ├── index.html             the page (structure)
│   ├── style.css              the look; every selector type is labelled
│   ├── script.js              Day 2: the eight JavaScript features
│   └── images/                profile photo and project pictures
├── learn-js/                  see JavaScript work
│   ├── index.html             the live demo page
│   ├── learn-js.js            the code behind every demo
│   └── learn-js.css           extra styles for the demo page
├── practice/
│   └── fundamentals.js        console practice: names, variables, types, DOM
├── guides/
│   ├── day-1-html-css.md      live-coding guide: HTML and CSS
│   └── day-2-javascript.md    live-coding guide: JavaScript and the DOM
├── slides/
│   ├── day-1-html-css-slides.pdf     78 slides
│   └── day-2-javascript-slides.pdf   40 slides
├── books/                     free reference books (see credits below)
│   ├── html5-notes-for-professionals.pdf
│   └── css-notes-for-professionals.pdf
└── docs/                      screenshots for this README
```

---

## Run it

1. Click **Code**, then **Download ZIP** (or `git clone` this repository).
2. Open the `portfolio` folder and double-click `index.html`.
3. Press **F12** and open the **Console** tab to see JavaScript at work.
4. Open `learn-js/index.html` (or the **See JS work** link in the menu) for
   the demos.
5. Teaching? Follow `guides/` with the PDFs in `slides/`.

You only need a browser and a code editor such as
[VS Code](https://code.visualstudio.com/).

---

## Make it yours

- Put your name, photo, skills and journey in `portfolio/index.html`.
- Change the main colour in one line: `--primary` at the top of
  `portfolio/style.css`.
- Add a project by adding one object to the `projects` list in
  `portfolio/script.js`.
- Try the challenges at the end of each guide in `guides/`.

## Publish it free with GitHub Pages

1. Fork or upload this folder to your own GitHub repository.
2. Go to **Settings**, then **Pages**.
3. Choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. After a minute your site is live at
   `https://<your-username>.github.io/<repo-name>/`.

---

## Learn more

**Free books in this repository** (`books/` folder)
- *HTML5 Notes for Professionals* (124 pages)
- *CSS Notes for Professionals* (244 pages)

These are unofficial free books from [GoalKicker.com](https://goalkicker.com/),
compiled from Stack Overflow Documentation. Their text is released under
Creative Commons BY-SA; full credits are at the end of each book. They are
shared here unchanged, free, for learning.

**Free courses with exercises**
- [freeCodeCamp: Responsive Web Design (HTML and CSS)](https://www.freecodecamp.org/learn/2022/responsive-web-design/)
- [freeCodeCamp: JavaScript Algorithms and Data Structures](https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/)
- [W3Schools: HTML Tutorial](https://www.w3schools.com/html/)
- [W3Schools: CSS Tutorial](https://www.w3schools.com/css/)
- [W3Schools: JavaScript Tutorial](https://www.w3schools.com/js/)
- [W3Schools: JavaScript HTML DOM](https://www.w3schools.com/js/js_htmldom.asp)

**Reference (look things up)**
- [MDN Web Docs: HTML](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [MDN Web Docs: CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [MDN Web Docs: JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [MDN Web Docs: Document Object Model (DOM)](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model)

---

Made with care for the **GDG** community by
[Akwesi Bonah](https://github.com/Akwesi-bonah).
Free to use for learning: copy it, change it, make it yours.
