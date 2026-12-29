const prompt = require("prompt-sync")();

// 3.1
let name = prompt("Enter name: ");
let age = Number(prompt("Enter age: "));
let city = prompt("Enter city: ");
let salary = Number(prompt("Enter salary: "));

console.log(`name: ${name}`);
console.log(`age: ${age}`);
console.log(`city: ${city}`);
console.log(`salary: ${salary}`);

// 3.2
var v = prompt("Enter var: ");
let l = prompt("Enter let: ");
const c = prompt("Enter const: ");
console.log("var: " + v);
console.log("let: " + l);
console.log("const: " + c);

// 3.3
// let n1 = Number(prompt("Enter number 1: "));
// let n2 = Number(prompt("Enter number 2: "));
// console.log("Sum: " + (n1 + n2));

// 3.4
let n1 = Number(prompt("Enter number 1: "));
let n2 = Number(prompt("Enter number 2: "));

console.log("Before: " + n1);
console.log("After: " + n2);

let temp = n1;
n1 = n2;
n2 = temp;

console.log("Before: " + n1);
console.log("After: " + n2);

// 3.5
const StudName = prompt("Enter sutdent name: ");
const StudAge = Number(prompt("Enter sutdent age: "));
const StudCity = prompt("Enter sutdent city: ");
const StudEducation = prompt("Enter sutdent eduction: ");

console.log(`
     : Student details :
    Student name: ${StudName}
    Student age: ${StudAge}
    Student city: ${StudCity}
    Student education: ${StudEducation}
`);