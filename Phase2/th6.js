// 2.6.1 Remove duplicate values with Set;
// const numbers = [10, 20, 30, 20, 40, 10, 50, 30, 60, 20];
// const fruits = ["Apple", "Banana", "Mango", "Apple", "Orange", "Banana", "Grapes"];

// const setOfNumbers = new Set(numbers);
// const setOfFruits = new Set(fruits);
// const UniqueNumbers = [...setOfNumbers];
// const UniqueFruits = [...setOfFruits];

// console.log("Unique numbers:", UniqueNumbers);
// console.log("Unique fruits:", UniqueFruits);

// 2.6.2 find common values between two groups;
// const groupA = ["Rahul", "Priya", "Amit", "Neha", "Karan", "Jay"];
// const groupB = ["Priya", "Neha", "Vishal", "Karan", "Meera", "Jay"];

// const groupASet = new Set(groupA);
// const groupBSet = new Set(groupB);

// const uniqueNames = new Set();

// for (const name of groupASet) {
//     if (groupBSet.has(name)) {
//         uniqueNames.add(name);
//     }
// }
// console.log("Unique names:", [...uniqueNames]);

// const uniqueNamesOfGroupA = new Set();
// const uniqueNamesOfGroupB = new Set();

// for (const name of groupASet) {
//     if (!groupBSet.has(name)) {
//         uniqueNamesOfGroupA.add(name);
//     }
// }
// for (const name of groupBSet) {
//     if (!groupASet.has(name)) {
//         uniqueNamesOfGroupB.add(name);
//     }
// }

// console.log("Unique names of groupA:", [...uniqueNamesOfGroupA]);
// console.log("Unique names of groupB:", [...uniqueNamesOfGroupB]);

// 2.6.3 and 2.6.4
// const students = [
//     { id: 101, name: "Rahul" },
//     { id: 102, name: "Priya" },
//     { id: 103, name: "Amit" },
//     { id: 104, name: "Neha" },
//     { id: 105, name: "Karan" }
// ];

// const studsMap = new Map();
// for (const student of students) {
//     studsMap.set(student.id, student.name);
// }
    
// 2.6.3 use Map to store student IDs and names;
// console.log(studsMap);

// console.log("student with id 103:", studsMap.get(103));
// console.log("student with id 106 exist or not:", studsMap.has(106));
// console.log("total number of student:", studsMap.size);

// 2.6.4 update, search and delete entries.
// studsMap.set(103, "Amit Patel");
// console.log("Updated setudnet:", studsMap.get(103));

// studsMap.set(106, "Temp");
// console.log("\nNew setudnet:", studsMap.get(106));

// console.log("\nsearch student with id 104:", studsMap.get(104));

// studsMap.delete(102);
// console.log("\nAfter delete students' map:", studsMap);

// studsMap.clear();
// console.log("\nAfter clear the students number:", studsMap.size);