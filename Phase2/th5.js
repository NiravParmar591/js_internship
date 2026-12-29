// 2.5.1 Create nested student records with subject marks;
const students = [
    {
        id: 1,
        name: "Rahul",
        age: 20,
        subjects: {
            maths: 85,
            science: 90,
            english: 78
        }
    },
    {
        id: 2,
        name: "Priya",
        age: 19,
        subjects: {
            maths: 95,
            science: 92,
            english: 88
        }
    },
    {
        id: 3,
        name: "Amit",
        age: 21,
        subjects: {
            maths: 72,
            science: 80,
            english: 75
        }
    },
    {
        id: 4,
        name: "Neha",
        age: 20,
        subjects: {
            maths: 90,
            science: 96,
            english: 94
        }
    },
    {
        id: 5,
        name: "Karan",
        age: 22,
        subjects: {
            maths: 68,
            science: 75,
            english: 82
        }
    }
];


// 2.5.2 display each student;
for (const student of students) {
    console.log(`Student: ${student.name}`);
    console.log(`Age: ${student.age}`);
    console.log(`Maths: ${student.subjects.maths}`);
    console.log(`Science: ${student.subjects.science}`);
    console.log(`English: ${student.subjects.english}`);
    console.log(`-----------------`);
}

// 2.5.3 calculate per-student totals;
console.log("\n : each student marks total : ");
students.forEach(student => {
    const marksTotal = Object.values(student.subjects).reduce((acc, mark) => acc += mark, 0);
    console.log(`${student.name}: ${marksTotal}`);
});

// 2.5.4 update a subject mark;
const rahulStudent = students.find(stud => stud.name.toLowerCase() === "rahul");
rahulStudent.subjects.maths = 95;
console.log("\nUpdated student rahul: ", rahulStudent);

// 2.5.5 find the highest scorer;
const highestScorer = students.reduce((data, stud) => {
    const marksTotal = Object.values(stud.subjects).reduce((acc, mark) => acc += mark, 0);
    if (marksTotal > data.marksTotal) {
        data = {...stud, marksTotal};
    }
    return data;
}, { marksTotal: 0 });

console.log(`\nHighest Scorer:
Name: ${highestScorer.name}
Total Marks: ${highestScorer.marksTotal}`);

// 2.5.6 avg marks
console.log("\n : each student'1 average marks : ");
students.forEach(student => {
    const marksTotal = Object.values(student.subjects).reduce((acc, mark) => acc += mark, 0);
    console.log(`${student.name}: ${(marksTotal / Object.keys(student.subjects).length).toFixed(2)}`);
});