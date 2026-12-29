const prompt = require("prompt-sync")();

// 8.1
// const n = Number(prompt("Enter number: "));

// if (n > 0) {
//     console.log("positive");
// }
// else if (n < 0){
//     console.log("negative");
// }
// else {
//     console.log("zero");
// }

// 8.2
// const num = Number(prompt("Enter number: "));
// if (num % 2 === 0) {
//     console.log("Even number");
// }
// else {
//     console.log("Odd number");
// }

// 8.3
// const n1 = Number(prompt("Enter number1: "));
// const n2 = Number(prompt("Enter number2: "));

// if (n1 > n2) {
//     console.log(`${n1} is big`);
// }
// else{
//     console.log(`${n2} is big`);
// }

// 8.4
// const studMarks = Number(prompt("Enter student marks: "));

// if (studMarks >= 80) {
//     console.log("Exellnt");
// }
// else if (studMarks >= 60) {
//     console.log("Good");
// }
// else if (studMarks >= 40) {
//     console.log("Pass");
// }
// else {
//     console.log("Fail");
// }

// 8.5
// const n1 = Number(prompt("Enter number1: "));
// const n2 = Number(prompt("Enter number2: "));
// const operation = prompt("Enter operator (sum, sub, mul, div): ");

// switch (operation) {
//     case "sum":
//         console.log("addition: " + (n1 + n2));
//         break;
//     case "sub":
//         console.log("subtraction: " + (n1 - n2));
//         break;
//     case "mul":
//         console.log("multiplication: " + (n1 * n2));
//         break;
//     case "div":
//         console.log("division: " + (n1 / n2));
//         break;
//     default:
//         console.log("Invalid operation");
//         break;
// }