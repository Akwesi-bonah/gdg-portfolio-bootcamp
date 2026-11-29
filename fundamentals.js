/* =========================================================
   fundamentals.js: JavaScript basics practice
   Paste these lines into the browser console one at a time
   (F12, then Console), or link this file and watch the output.
   ========================================================= */

// ---------- 1. Statements and comments ----------
// A statement is one instruction. It ends with a semicolon.
console.log("Hello, GDG!");

// ---------- 2. Identifiers (names) ----------
// Valid names
let firstName = "Ama";
let _count = 0;
let $price = 25;
let student2 = "Kofi";
const MAX_STUDENTS = 30;   // UPPER_CASE for fixed settings
let isLoggedIn = false;    // booleans read like a question

// NOT valid (uncomment one at a time to see the error)
// let 2student = "Yaw";     // starts with a digit
// let first name = "Esi";   // has a space
// let first-name = "Esi";   // hyphen means minus
// let let = 5;              // reserved word

// Case sensitive: these are three different variables
let age = 20;
let Age = 21;
let AGE = 22;
console.log(age, Age, AGE);   // 20 21 22

// ---------- 3. Declare, initialize, assign ----------
let city;                      // declare: empty box
console.log(city);             // undefined
city = "Accra";                // assign: put a value in
console.log(city);             // "Accra"
let school = "KNUST";          // declare AND initialize in one line
school = "University of Ghana"; // assign a new value (no keyword)

const country = "Ghana";       // const must be initialized at once
// country = "Togo";           // error: Assignment to constant variable
// const pi;                   // error: Missing initializer in const declaration

// ---------- 4. Data types ----------
const name = "Akwesi";            // string
const year = 2026;                // number
const price = 3.5;                // number (decimal)
const isStudent = true;           // boolean
let nothingYet;                   // undefined
const emptyOnPurpose = null;      // null
const bigNumber = 12345678901234567890n;   // bigint
const id = Symbol("id");          // symbol
const person = { name: "Kofi", age: 21 };  // object
const skills = ["HTML", "CSS", "JS"];      // array (an object)

console.log(typeof name);           // "string"
console.log(typeof year);           // "number"
console.log(typeof isStudent);      // "boolean"
console.log(typeof nothingYet);     // "undefined"
console.log(typeof emptyOnPurpose); // "object" (a famous old bug)
console.log(typeof bigNumber);      // "bigint"
console.log(typeof id);             // "symbol"
console.log(typeof person);         // "object"
console.log(typeof skills);         // "object"

// ---------- 5. Watch out: strings vs numbers ----------
console.log("20" + 5);          // "205" (joins text)
console.log(20 + 5);            // 25    (adds numbers)
console.log(Number("20") + 5);  // 25    (convert first)

// ---------- 6. The DOM in the console ----------
// (run these on the portfolio page)
// document.title
// document.querySelector("h1").textContent = "Hello GDG!";
// document.querySelector("h1").style.color = "tomato";
// const item = document.createElement("li");
// item.textContent = "Firebase";
// document.querySelector(".skills").appendChild(item);
// item.remove();
