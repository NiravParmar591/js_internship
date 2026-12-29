// 2.4.1 Print all keys and values;
// const user = {
//     id: 101,
//     name: "Rahul",
//     age: 21,
//     email: "rahul@gmail.com",
//     city: "Rajkot",
//     course: "MERN Stack"
// };

// console.log("keys:", Object.keys(user));
// console.log("values:", Object.values(user), "\n");

// for (const key in user) {
//     console.log(`${key}: ${user[key]}`);    
// }

// console.log("\nTotal keys:", Object.keys(user).length);

// 2.4.2 convert entries to a display list;
// const product = {
//     id: 1,
//     name: "Mechanical Keyboard",
//     brand: "Logitech",
//     price: 2500,
//     stock: 15,
//     category: "Electronics"
// };

// const entries = Object.entries(product);
// console.log("Entries:", entries, "\n");

// for (const entrie of entries) {
//     console.log(`${entrie[0]}: ${entrie[1]}`);
// }

// const reconstructedProduct = Object.fromEntries(entries);
// console.log("\nReconstructed product:", reconstructedProduct);

// 2.4.3 merge two profile objects;
// const personalInfo = {
//     id: 101,
//     name: "Rahul",
//     age: 21,
//     city: "Rajkot"
// };

// const professionalInfo = {
//     course: "MERN Stack",
//     experience: "Intern",
//     skills: ["HTML", "CSS", "JavaScript", "Node.js"]
// };

// const profileUsingSpread = { ...personalInfo, ...professionalInfo }; // creates complete copy
// const profileUsingMethod = Object.assign(personalInfo, professionalInfo); // also udpates the personalInfo
// console.log(profileUsingSpread);
// console.log(profileUsingMethod);

// profileUsingSpread.email = "rahul@gmail.com";
// console.log("updated Mearged object:", profileUsingSpread);

// 2.4.4 check whether a property exists;
const student = {
    id: 1,
    name: "Priya",
    age: 20,
    marks: 92,
    course: "Computer Science"
};

if (student.name) console.log("Name exists");
else console.log("Name not exists");

if (student.email) console.log("Email exists");
else console.log("Email not exists");

if (Object.hasOwn(student, "marks")) console.log("Marks exists");
else console.log("Marks not exists");

if ("age" in student) console.log("Age exists");
else console.log("Age not exists");

delete student["course"];
if (student["course"]) console.log("Course exists");
else console.log("Course not exists");

// 2.4.5 count object properties;
// const employee = {
//     id: 501,
//     name: "Amit",
//     department: "IT",
//     salary: 35000,
//     city: "Ahmedabad",
//     experience: 3,
//     active: true
// };

// console.log("Total number of properties:", (Object.keys(employee).length));

// let countStringValues = 0;
// let countNumberValues = 0;

// for (const value of Object.values(employee)) {
//     if (typeof value === "string") countStringValues++;
//     else if (typeof value === "number") countNumberValues++;
// }

// console.log("Total number of properties whose values are string:", countStringValues);
// console.log("Total number of properties whose values are number:", countNumberValues);

// console.log("All properties name: ", Object.keys(employee));