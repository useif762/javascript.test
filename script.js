// 1. Variables & Data Types

let name = "John Doe";          // string
let age = 22;                   // number
let isStudent = true;          // boolean

// 2. Arithmetic Operators

let x = 20;
let y = 5;

let sum = 3 + 1;
let difference = 3 - 1;
let product = 3 * 1;
let quotient = 3 / 1;
let remainder = 3 % 1;

console.log("Sum:", sum);
console.log("Difference:", difference);
console.log("Product:", product);
console.log("Quotient:", quotient);
console.log("Remainder:", remainder);

// 3. Array

let fruits = ["Apple", "Banana", "Mango", "Orange", "Pineapple"];

console.log("First fruit:", fruits[0]);
console.log("Last fruit:", fruits[fruits.length - 1]);

fruits.push("Strawberry");
console.log("After push:", fruits);

fruits.shift();
console.log("After shift:", fruits);

// 4. Object

let student = {
    name: "Alice",
    age: 19,
    grade: "A",
    subjects: ["Math", "Science", "English"]
};

console.log("Student Name:", student.name);
console.log("Student Grade:", student.grade);

student.isGraduated = false;

console.log("Updated Student Object:", student);
