// ============================================================
// JAVASCRIPT BASICS LAB
// ============================================================

// Subtask 2.1 - Declare Variables using var, let, and const
var studentName = "Juan dela Cruz";       // var: function-scoped, can be re-declared
let age = 20;                             // let: block-scoped, can be reassigned
const school = "University of the Philippines"; // const: block-scoped, cannot be reassigned

// Subtask 2.2 - Display Variable Values
console.log("=== VARIABLES ===");
console.log("Student Name (var):", studentName);
console.log("Age (let):", age);
console.log("School (const):", school);

// Demonstrating reassignment
age = 21; // let can be reassigned
console.log("Updated Age:", age);

// var can be re-declared
var studentName = "Maria Santos";
console.log("Re-declared Student Name (var):", studentName);


// Subtask 3.1 - Use Different Data Types
console.log("\n=== DATA TYPES ===");

// Number
let score = 95.5;
let year = 2025;

// String
let greeting = "Hello, World!";
let course = 'Bachelor of Science in Computer Science';

// Boolean
let isEnrolled = true;
let isGraduated = false;

// Array
let subjects = ["Math", "English", "Science", "Filipino", "PE"];

// Object
let student = {
  name: "Ana Reyes",
  age: 19,
  gpa: 1.25,
  course: "BSCS",
  isActive: true
};

// Subtask 3.2 - Check Data Types using typeof
console.log("score:", score, "| typeof:", typeof score);
console.log("year:", year, "| typeof:", typeof year);
console.log("greeting:", greeting, "| typeof:", typeof greeting);
console.log("isEnrolled:", isEnrolled, "| typeof:", typeof isEnrolled);
console.log("subjects:", subjects, "| typeof:", typeof subjects);
console.log("student:", student, "| typeof:", typeof student);

// Accessing array elements
console.log("\nFirst Subject:", subjects[0]);
console.log("Last Subject:", subjects[subjects.length - 1]);
console.log("All Subjects:", subjects.join(", "));

// Accessing object properties
console.log("\nStudent Name:", student.name);
console.log("Student GPA:", student.gpa);
console.log("Is Active:", student.isActive);


// Subtask 4.1 - Arithmetic Operators
console.log("\n=== ARITHMETIC OPERATORS ===");

let num1 = 50;
let num2 = 8;

console.log(`num1 = ${num1}, num2 = ${num2}`);
console.log("Addition       (+):", num1 + num2);       // 58
console.log("Subtraction    (-):", num1 - num2);       // 42
console.log("Multiplication (*):", num1 * num2);       // 400
console.log("Division       (/):", num1 / num2);       // 6.25
console.log("Modulus        (%):", num1 % num2);       // 2
console.log("Exponentiation (**):", num1 ** 2);        // 2500

// Increment and Decrement
let counter = 10;
console.log("\nCounter:", counter);
counter++;
console.log("After counter++:", counter);  // 11
counter--;
console.log("After counter--:", counter);  // 10

// Subtask 4.2 - Comparison and Logical Operators
console.log("\n=== COMPARISON OPERATORS ===");

let a = 10;
let b = 20;
let c = "10";

console.log(`a = ${a}, b = ${b}, c = "${c}"`);
console.log("a == c  (loose equality):", a == c);    // true  (type coercion)
console.log("a === c (strict equality):", a === c);  // false (different types)
console.log("a != b:", a != b);                      // true
console.log("a !== c:", a !== c);                    // true
console.log("a > b:", a > b);                        // false
console.log("a < b:", a < b);                        // true
console.log("a >= 10:", a >= 10);                    // true
console.log("b <= 15:", b <= 15);                    // false

console.log("\n=== LOGICAL OPERATORS ===");

let isAdult = age >= 18;
let hasID = true;
let hasPermit = false;

console.log("isAdult:", isAdult);
console.log("hasID:", hasID);
console.log("hasPermit:", hasPermit);

console.log("isAdult && hasID  (AND):", isAdult && hasID);      // true
console.log("hasID && hasPermit (AND):", hasID && hasPermit);   // false
console.log("hasID || hasPermit (OR):", hasID || hasPermit);    // true
console.log("!hasPermit        (NOT):", !hasPermit);            // true

// Practical example with conditions
console.log("\n=== PRACTICAL EXAMPLE ===");
let examScore = 78;
let passingScore = 75;
let hasAttendance = true;

if (examScore >= passingScore && hasAttendance) {
  console.log("Result: PASSED ✓");
} else {
  console.log("Result: FAILED ✗");
}

// Ternary operator
let grade = examScore >= 90 ? "Excellent" :
            examScore >= 80 ? "Very Good" :
            examScore >= 75 ? "Passed" : "Failed";
console.log("Grade Remark:", grade);


console.log("\n=== LAB COMPLETE ===");