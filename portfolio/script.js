/* =========================================================
   script.js: the BEHAVIOUR of the portfolio
   HTML = structure, CSS = look, JavaScript = what it DOES.
   Open the browser console (F12, then Console) to see the logs.
   ========================================================= */


/* =========================================================
   STEP 1: Hello, console! (variables and data types)
   ========================================================= */
console.log("Hello from script.js!");

const myName = "Akwesi Bonah";   // const: a value that will not change (string)
let visits = 1;                  // let: a value that CAN change (number)
const isLearning = true;         // boolean: true or false

console.log("My name is " + myName);
console.log(`Visits: ${visits}`); // template literal: text with ${...} inside backticks
visits = visits + 1;
console.log("Visits now:", visits, "| still learning?", isLearning);


/* =========================================================
   STEP 2: Change the page (select an element, change its text)
   The footer year updates itself every year.
   ========================================================= */
const yearSpan = document.getElementById("year");  // find the element by its id
const today = new Date();                          // the date right now
yearSpan.textContent = today.getFullYear();        // put the year inside it


/* =========================================================
   STEP 3: Arrays and timers (a rotating job title)
   ========================================================= */
const roles = [
  "Full Stack Developer",
  "Software Engineer",
  "Django Developer",
  "React Developer",
];
let roleIndex = 0;
const roleSpan = document.getElementById("role");

function showNextRole() {
  roleIndex = roleIndex + 1;
  if (roleIndex === roles.length) {  // reached the end of the list?
    roleIndex = 0;                   // start again from the first one
  }
  roleSpan.textContent = roles[roleIndex];
}

setInterval(showNextRole, 2000);     // run showNextRole every 2000 ms (2 seconds)


/* =========================================================
   STEP 4: Events (dark mode button) + remembering a choice
   ========================================================= */
const themeButton = document.getElementById("theme-toggle");

function applyTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");     // CSS has a .dark style
    themeButton.textContent = "☀️";
  } else {
    document.body.classList.remove("dark");
    themeButton.textContent = "🌙";
  }
}

// When the page opens, use the theme saved last time (if any)
const savedTheme = localStorage.getItem("theme");
applyTheme(savedTheme);

// When the button is clicked, switch the theme and save the choice
themeButton.addEventListener("click", function () {
  const isDark = document.body.classList.contains("dark");
  const newTheme = isDark ? "light" : "dark";   // if dark, go light; else go dark
  applyTheme(newTheme);
  localStorage.setItem("theme", newTheme);      // the browser remembers it
});


/* =========================================================
   STEP 5: Toggle a class (mobile menu)
   ========================================================= */
const menuButton = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuButton.addEventListener("click", function () {
  nav.classList.toggle("open");   // add "open" if missing, remove it if there
});

// Close the menu after a link is tapped
const navLinks = nav.querySelectorAll("a");   // ALL the links inside the nav
navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    nav.classList.remove("open");
  });
});


/* =========================================================
   STEP 6: Objects + loops (build the project cards from data)
   To add a project, just add another { } to this list.
   ========================================================= */
const projects = [
  {
    title: "RENTBRiG",
    description: "A rental platform for Ghana. Find houses, apartments and rooms, book a viewing and pay rent online.",
    image: "images/rentbrig.png",
    link: "https://rentbrig.com",
    linkText: "Visit site",
  },
  {
    title: "360° Virtual Tour",
    description: "Walk through a home from your phone. 360° photos linked room to room, like being there.",
    image: "images/rentals.png",
    link: "https://rentbrig.com",
    linkText: "Try a tour",
  },
  {
    title: "RooMates",
    description: "A hostel management system. Students book rooms, and hostel owners track bookings and payments.",
    image: "images/roomates.svg",
    link: "#",
    linkText: "View project",
  },
];

const projectList = document.getElementById("project-list");

projects.forEach(function (project) {
  // Create a new <article class="card"> for each project
  const card = document.createElement("article");
  card.className = "card";

  card.innerHTML = `
    <img src="${project.image}" alt="${project.title}" class="card-image">
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <a href="${project.link}" class="card-link" target="_blank" rel="noopener">${project.linkText}</a>
  `;

  projectList.appendChild(card);   // add the card to the page
});

console.log(`Built ${projects.length} project cards from data`);


/* =========================================================
   STEP 7: Forms (check what the visitor typed)
   ========================================================= */
const form = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

form.addEventListener("submit", function (event) {
  event.preventDefault();   // stop the page from reloading

  // .value = what was typed; .trim() removes spaces at the start and end
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "") {
    showFormMessage("Please type your name.", "error");
  } else if (!email.includes("@")) {
    showFormMessage("Please type a valid email address.", "error");
  } else if (message.length < 10) {
    showFormMessage("Your message is a bit short. Tell me a little more!", "error");
  } else {
    showFormMessage(`Thank you, ${name}! I will reply soon.`, "success");
    form.reset();   // clear the form
  }
});

function showFormMessage(text, type) {
  formMessage.textContent = text;
  formMessage.className = "form-message " + type;   // "error" or "success" style
}


/* =========================================================
   STEP 8: Scroll events (back-to-top button)
   ========================================================= */
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
  // window.scrollY = how many pixels you have scrolled down
  if (window.scrollY > 400) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
