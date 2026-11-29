/* =========================================================
   learn-js.js: the code behind every live demo on learn-js/index.html
   Read one demo at a time, then try it on the page.
   ========================================================= */


/* =========================================================
   DEMO 1: Variables and data types
   ========================================================= */
const typeInput = document.getElementById("type-input");
const typeOutput = document.getElementById("type-output");

// Turn the typed text into a real JavaScript value
function toValue(text) {
  if (text === "true") return true;
  if (text === "false") return false;
  if (text === "null") return null;
  if (text === "undefined") return undefined;
  if (text !== "" && !isNaN(text)) return Number(text);   // looks like a number
  return text;                                             // otherwise: a string
}

typeInput.addEventListener("input", function () {
  const text = typeInput.value;   // .value is ALWAYS a string
  const myValue = toValue(text);  // our variable

  let type = typeof myValue;
  if (myValue === null) {
    type = "null (typeof says \"object\", a famous old bug)";
  }

  typeOutput.textContent =
    `const myValue = ${JSON.stringify(myValue)};  // type: ${type}`;
});


/* =========================================================
   DEMO 2: Naming rules for identifiers
   ========================================================= */
const nameInput = document.getElementById("name-input");
const nameOutput = document.getElementById("name-output");

// Words JavaScript already uses: you cannot use them as names
const reservedWords = [
  "let", "const", "var", "if", "else", "for", "while", "function",
  "return", "class", "new", "true", "false", "null", "this", "switch",
  "case", "break", "continue", "do", "try", "catch", "typeof", "delete",
];

function checkName(name) {
  if (name === "") return "Type a name to check it.";
  if (name.includes(" ")) return "Not valid: names cannot contain spaces.";
  if (name.includes("-")) return "Not valid: a hyphen means minus.";
  if (/^[0-9]/.test(name)) return "Not valid: a name cannot start with a digit.";
  if (reservedWords.includes(name)) return `Not valid: "${name}" is a reserved word.`;
  if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name)) {
    return "Not valid: use only letters, digits, _ and $.";
  }
  if (name === name.toUpperCase() && /[A-Z]/.test(name)) {
    return "Valid! UPPER_CASE is a good habit for fixed values.";
  }
  if (/^[a-z][a-zA-Z0-9]*$/.test(name)) return "Valid! And it is camelCase, nice.";
  return "Valid! (Tip: camelCase like firstName is the usual style.)";
}

nameInput.addEventListener("input", function () {
  const message = checkName(nameInput.value.trim());
  nameOutput.textContent = message;

  // Green for valid, red for not valid
  nameOutput.classList.toggle("good", message.startsWith("Valid"));
  nameOutput.classList.toggle("bad", message.startsWith("Not valid"));
});


/* =========================================================
   DEMO 3: Declare, initialize, assign
   ========================================================= */
const varValue = document.getElementById("var-value");
const varOutput = document.getElementById("var-output");

let isDeclared = false;   // has "let age;" run yet?
let age;                  // our real variable

function showAge(message) {
  varValue.textContent = String(age);
  varValue.classList.toggle("filled", age !== undefined);
  varOutput.textContent = message;
}

document.getElementById("btn-declare").addEventListener("click", function () {
  if (isDeclared) {
    varOutput.textContent = "Error: Identifier 'age' has already been declared";
    return;
  }
  isDeclared = true;
  age = undefined;
  showAge("Declared: the box exists but is empty, so its value is undefined.");
});

document.getElementById("btn-init").addEventListener("click", function () {
  if (!isDeclared) {
    varOutput.textContent = "Error: age is not defined. Declare it first!";
    return;
  }
  age = 20;
  showAge("Initialized: the first value, 20, is in the box.");
});

document.getElementById("btn-assign").addEventListener("click", function () {
  if (age === undefined) {
    varOutput.textContent = "The box is empty: undefined + 1 gives NaN. Put a value in first.";
    return;
  }
  age = age + 1;
  showAge(`Assigned: the box now holds ${age}. Same box, new value.`);
});

document.getElementById("btn-reset").addEventListener("click", function () {
  isDeclared = false;
  age = undefined;
  varValue.textContent = "does not exist yet";
  varValue.classList.remove("filled");
  varOutput.textContent = 'Start with "let age;"';
});


/* =========================================================
   DEMO 4: The DOM: find it, change it
   ========================================================= */
const domCard = document.getElementById("dom-card");
const domTitle = document.getElementById("dom-title");
const domList = document.getElementById("dom-list");
const domCode = document.getElementById("dom-code");

const colours = ["#4285f4", "#ea4335", "#fbbc04", "#34a853"];
let colourIndex = 0;
let itemCount = 0;

// Each button has data-action="..." in the HTML
document.querySelectorAll("[data-action]").forEach(function (button) {
  button.addEventListener("click", function () {
    const action = button.dataset.action;

    if (action === "text") {
      domTitle.textContent = "JavaScript changed me!";
      domCode.textContent = 'domTitle.textContent = "JavaScript changed me!";';
    } else if (action === "color") {
      colourIndex = (colourIndex + 1) % colours.length;
      domTitle.style.color = colours[colourIndex];
      domCode.textContent = `domTitle.style.color = "${colours[colourIndex]}";`;
    } else if (action === "class") {
      domCard.classList.toggle("special");
      domCode.textContent = 'domCard.classList.toggle("special");';
    } else if (action === "add") {
      itemCount = itemCount + 1;
      const item = document.createElement("li");
      item.textContent = `New skill ${itemCount}`;
      domList.appendChild(item);
      domCode.textContent =
        `const item = document.createElement("li");\nitem.textContent = "New skill ${itemCount}";\ndomList.appendChild(item);`;
    } else if (action === "remove") {
      const last = domList.lastElementChild;
      if (last) {
        last.remove();
        domCode.textContent = "domList.lastElementChild.remove();";
      } else {
        domCode.textContent = "// Nothing left to remove: lastElementChild is null";
      }
    }
  });
});


/* =========================================================
   DEMO 5: Events
   ========================================================= */
const eventZone = document.getElementById("event-zone");
const eventInput = document.getElementById("event-input");
const eventLog = document.getElementById("event-log");

function logEvent(text) {
  const line = document.createElement("li");
  const time = new Date().toLocaleTimeString();
  line.textContent = `${time}  ${text}`;
  eventLog.prepend(line);             // newest at the top

  if (eventLog.children.length > 8) { // keep only 8 lines
    eventLog.lastElementChild.remove();
  }
}

eventZone.addEventListener("click", function (event) {
  logEvent(`click on <${event.target.tagName.toLowerCase()}>`);
});
eventZone.addEventListener("mouseenter", function () {
  logEvent("mouseenter: the mouse came in");
});
eventZone.addEventListener("mouseleave", function () {
  logEvent("mouseleave: the mouse went out");
});
eventInput.addEventListener("input", function () {
  logEvent(`input: the value is now "${eventInput.value}"`);
});
eventInput.addEventListener("keydown", function (event) {
  logEvent(`keydown: you pressed "${event.key}"`);
});


/* =========================================================
   DEMO 6: Conditions: if / else
   ========================================================= */
const ageInput = document.getElementById("age-input");
const ageOutput = document.getElementById("age-output");

ageInput.addEventListener("input", function () {
  const typedAge = Number(ageInput.value);   // convert the string to a number

  ageOutput.classList.remove("good", "bad");

  if (ageInput.value === "") {
    ageOutput.textContent = "Type an age.";
  } else if (typedAge < 0) {
    ageOutput.textContent = "if (age < 0): that is not a real age!";
    ageOutput.classList.add("bad");
  } else if (typedAge < 13) {
    ageOutput.textContent = "else if (age < 13): a child. Keep learning!";
  } else if (typedAge < 18) {
    ageOutput.textContent = "else if (age < 18): a teenager. Not old enough to vote yet.";
  } else {
    ageOutput.textContent = "else: an adult. You can vote!";
    ageOutput.classList.add("good");
  }
});


/* =========================================================
   DEMO 7: Arrays and loops
   ========================================================= */
const skillInput = document.getElementById("skill-input");
const skillAdd = document.getElementById("skill-add");
const arrayCode = document.getElementById("array-code");
const skillPills = document.getElementById("skill-pills");

const skills = [];   // an empty array

function showSkills() {
  // Show the array as code
  arrayCode.textContent = `const skills = ${JSON.stringify(skills)};  // length: ${skills.length}`;

  // Loop: one pill per item in the array
  skillPills.innerHTML = "";
  for (let i = 0; i < skills.length; i++) {
    const pill = document.createElement("li");
    pill.textContent = `[${i}] ${skills[i]}`;
    skillPills.appendChild(pill);
  }
}

function addSkill() {
  const skill = skillInput.value.trim();
  if (skill === "") return;          // ignore empty input
  skills.push(skill);                // add to the end of the array
  skillInput.value = "";
  showSkills();
}

skillAdd.addEventListener("click", addSkill);
skillInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") addSkill();
});


/* =========================================================
   Footer year (same as the portfolio)
   ========================================================= */
document.getElementById("year").textContent = new Date().getFullYear();
console.log("learn-js.js loaded: every demo is ready.");
