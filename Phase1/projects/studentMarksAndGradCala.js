const prompt = require("prompt-sync")();

// Accept student name, roll number and five subject marks;
const name = prompt("Enter student name: ");
const rollno = Number(prompt("Enter student roll no: "));
const clangMarks = Number(prompt("Enter c language marks: "));
const dsaMarks = Number(prompt("Enter DSA marks: "));
const cfMarks = Number(prompt("Enter computer fundamental marks: "));
const jsMarks = Number(prompt("Enter javascript marks: "));
const javaMarks = Number(prompt("Enter java marks: "));

// calculate total and percentage;
const total = clangMarks + dsaMarks + cfMarks + jsMarks + javaMarks;
const per = (total) / 5;

// assign a grade;
let grade;
if (per > 90) grade = "O";
else if (per > 80) grade = "A";
else if (per > 65) grade = "B";
else if (per > 50) grade = "C";
else if (per > 40) grade = "E";
else grade = "F";

// show pass/fail based on the required minimum;
console.log("Student is", (per > 40) ? "Pass" : "Fail");

// print a formatted result.
console.log(`
        STUDENT RESULT

    name: ${name}
    rollno: ${rollno}
    
        : Subjects marks :
    C language           : ${clangMarks}
    DSA                  : ${dsaMarks}
    Computer fundamental : ${cfMarks}
    javascript           : ${jsMarks}
    java                 : ${javaMarks}

    Objtained marks: ${total} / 500
    Percentage: ${per} (%)
    Grade: ${grade}
`);