// 2.2.1 - Create a student object;
// const student = {
//     id: 101,
//     name: "Rahul",
//     age: 20,
//     course: "MERN Stack",
//     marks: 85
// };

// create and display an array of student objects.

// console.log(student);
// console.log("Student name:", student["name"]);
// console.log("Student course:", student["course"]);
// console.log("Student marks:", student["marks"]);

// 2.2.2 - read and update properties;
// console.log("Student age:", student["age"]);
// student["age"] = 21;
// console.log("updated student age:", student["age"]);

// console.log("student marks:", student["marks"]);
// student["marks"] = 92;
// console.log("updated student marks:", student["marks"]);

// console.log("student course:", student["course"]);
// student["course"] = "Full Stack Development";
// console.log("updated student course:", student["course"]);

// console.log(student);

// 2.2.3 add contact details;
// const contact = {
//     email: "rahul@gmail.com",
//     phone: "9876543210",
//     city: "Rajkot"
// };

// Object.assign(student, { contact });

// console.log("Student email:", student.contact.email);
// console.log("Student city:", student.contact.city);
// console.log("Student phone:", student.contact.phone);

// student.contact.phone = "0123456789";
// console.log("Updated student phone:", student.contact.phone);

// 2.2.4 - delete a property;
// delete student.age;
// console.log("Is age exists:", Object.hasOwn(student, "age"));
// console.log("After deleteing age student:", student);

// 2.2.5
const students = [
    {
        id: 1,
        name: "Rahul",
        age: 20,
        marks: 85
    },
    {
        id: 2,
        name: "Priya",
        age: 19,
        marks: 92
    },
    {
        id: 3,
        name: "Amit",
        age: 21,
        marks: 72
    },
    {
        id: 4,
        name: "Neha",
        age: 22,
        marks: 95
    },
    {
        id: 5,
        name: "Karan",
        age: 20,
        marks: 78
    }
];

console.log(" : complete students array : ");
console.log(students);

console.log("\n : each student name : ");
for (const stud of students) {
    console.log(stud.name);
}

console.log("\n : student with id 3 : ");
console.log(students.find(stud => stud.id === 3));

console.log("\n : students score more then 80 : ");
console.log(students.filter(stud => stud.marks > 80));

const avgMarks = students.reduce((acc, stud) => acc += stud.marks, 0) / students.length;
console.log("\nAverage marks: ", avgMarks);