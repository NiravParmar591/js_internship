// 7.1
// const name = prompt("Enter your name: ");
// alert(`Welcome, ${name}`);

// 7.2
// const n1 = Number(prompt("Enter num1: "));
// const n2 = Number(prompt("Enter num2: "));
// document.write(`Sum: ${n1 + n2}`);

// 7.3
// const name = prompt("Enter Name: ");
// const rollno = Number(prompt("Enter Rollno: "));
// const marks = Number(prompt("Enter Marks: "));
// document.write("Name: " + name);
// document.write("<br>Rollno: " + rollno);
// document.write("<br>Marks: " + marks);

// 7.4
// let total = 0;

// for (let i = 0; i < 5; i++) {
//     let mark = Number(prompt(`Enter Subject${i+1} mark: `));
//     if (mark < 0 || mark > 100) {
//         alert("Invalid marks");
//         break;
//     }
//     total += mark;
// }
// const avg = total / 5;
// document.write("Total: " + total);
// document.write("<br>Average: " + avg);

// 7.5
const proName = prompt("Enter product name: ");
const proQuan = Number(prompt("Enter product quantity: "));
const proPrice = Number(prompt("Enter product price: "));

document.write("product name: " + proName );
document.write("<br>product quantity: " + proQuan );
document.write("<br>product price: " + proPrice );