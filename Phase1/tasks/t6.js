const prompt = require("prompt-sync")();

// 6.1
// const n1 = Number(prompt("Enter number1: "));
// const n2 = Number(prompt("Enter number2: "));

// console.log("addition: " + (n1 + n2));
// console.log("subtraction: " + (n1 - n2));
// console.log("multiplication: " + (n1 * n2));
// console.log("division: " + (n1 / n2));
// console.log("modulus: " + (n1 % n2));

// 6.2
// const n = Number(prompt("Enter number: "));

// console.log("Square: " + (n * n));
// console.log("Cube: " + (n * n * n));

// 6.3
// const n1 = Number(prompt("Enter number1: "));
// const n2 = Number(prompt("Enter number2: "));

// console.log(n1 == n2);

// 6.4
// const n = Number(prompt("Enter number: "));
// console.log(n >= 10 && n <= 50);

// 6.5
// let counter = 0;

// counter++;
// console.log("Counter++: ", counter);
// counter--;
// console.log("Counter--: ", counter);
// ++counter;
// console.log("++Counter: ", counter);
// --counter;
// console.log("--Counter: ", counter);

// let counter = 0;

// for (let i = 1; i <= 100; i++) {
//     counter += 1;
//     console.log("Counter: " + counter);
// }

// console.log("\n");
// for (let j = 50; j > 0; j--) {
//     counter -= 1;
//     console.log("Counter: " + counter);
// }

let increCount = 0;
for (let i = 1; i <= 100; i++) {
    increCount += 1;
    console.log("increment counter: " + increCount);
}

let decCount = 50;
for (let j = 50; j > 0; j--) {
    decCount -= 1;
    console.log("decrement counter: " + decCount);
}