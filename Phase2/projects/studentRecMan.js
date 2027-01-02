const prompt = require("prompt-sync")();

function studentManagerFun() {
    const students = [];
    let id = 1;

    function isValidNumber(num, label) {
        if (!Number.isSafeInteger(Number(num)) || Number(num) <= 0) {
            console.log(`${label} must be a positive integer`);
            return false;
        }
        return true;
    }

    function validateId(id) {
        if (!id) {
            console.log("id is required");
            return false;
        }
        if (!isValidNumber(id, "ID")) return false;
        return true;
    }

    function findStudent(id) {
        if (!validateId(id)) return null;

        const student = students.find(student => student.id === Number(id));
        if (!student) {
            console.log("student not found");
            return null;
        }
        return student;
    }

    function addStud(parmas) {
        // const name = prompt("Enter student name: ");
        // const age = Number(prompt("Enter student age: "));

        // students.push({ id: id++, name, age });
        // console.log("Student added successfully\n");

        const [name, age, math, science, english] = parmas;

        if (!name || !age || !math || !science || !english) {
            console.log("Provide all the information of the student");
            return;
        }

        if (!isValidNumber(age, "age")) return;
        if (!isValidNumber(math, "math's marks")) return;
        if (!isValidNumber(science, "science's marks")) return;
        if (!isValidNumber(english, "english's marks")) return;

        if ((math <= 0 || math > 100) || (science <= 0 || science > 100) || (english <= 0 || english > 100)) {
            console.log("Enter valid marks");
            return;
        }

        students.push({
            id: id++, name, age: Number(age), marks: {
                math: Number(math),
                science: Number(science),
                english: Number(english)
            }
        });
        console.log("Student added successfully");
    }

    function viewStuds() {
        console.log(" : list of students : ");
        if (students.length === 0) {
            console.log("no studentes available to display");
            return;
        }
        const table = [];
        for (const student of students) {
            const total = Object.values(student.marks).reduce((acc, m) => acc += m, 0);
            table.push({ id: student.id, name: student.name, age: student.age, ...student.marks, total });
        }
        console.table(table);
    }

    function viewSortStuds(sort = "id") {
        if (!["id", "age", "total"].includes(sort)) {
            console.log("Invalid sort");
            return;
        }
        console.log(" : list of sorted students : ");
        if (students.length === 0) {
            console.log("no studentes available to display");
            return;
        }

        const table = [];
        for (const student of students) {
            const total = Object.values(student.marks).reduce((acc, m) => acc += m, 0);
            table.push({ id: student.id, name: student.name, age: student.age, ...student.marks, total });
        }
        console.table(table.sort((a, b) => b[sort] - a[sort]));
    }

    function searchStud(id) {
        const student = findStudent(id);
        if (!student) return;
        const total = Object.values(student.marks).reduce((acc, m) => acc += m, 0);
        console.table({ id: student.id, name: student.name, age: student.age, ...student.marks, total });
    }

    function updateStud(id) {
        const student = findStudent(id);
        if (!student) return;

        const newName = prompt("Enter student new name: ");
        const newAge = Number(prompt("Enter student age: "));

        student.name = newName;
        student.age = newAge;
        console.log("studetn udpated successfully");
    }

    function deleteStud(id) {
        const student = findStudent(id);
        if (!student) return;

        students.splice(students.indexOf(student), 1);
        console.log("studetn deleted successfully");
    }

    return { addStud, viewStuds, searchStud, updateStud, deleteStud, viewSortStuds };
}

const studManager = studentManagerFun();

console.log(`
    COMMANDS
    - add <name> <age> <math-marks> <science-marks> <english-marks>
    - view
    - sort <id | age | total>
    - search <id>
    - update <id>
    - delete <id>
    - exit
    - help
`);

while (true) {
    const commandStr = prompt("> ").trim();
    const dividedCommandStr = commandStr.split(/\s+/);
    const command = dividedCommandStr[0];
    // const param = dividedCommandStr[1];
    const paramStr = dividedCommandStr.slice(1);

    if (command === "add") {
        studManager.addStud(paramStr);
    }
    else if (command === "view") {
        studManager.viewStuds();
    }
    else if (command === "search") {
        studManager.searchStud(paramStr[0]);
    }
    else if (command === "update") {
        studManager.updateStud(paramStr[0]);
    }
    else if (command === "delete") {
        studManager.deleteStud(paramStr[0]);
    }
    else if (command === "sort") {
        studManager.viewSortStuds(paramStr[0]);
    }
    else if (command === "help") {
        console.log("COMMANDS\n- add <name> <age> <math-marks> <science-marks> <english-marks>\n- view\n- sort <id | age | total>\n- update <id>\n- delete <id>\n- exit\n- help");
    }
    else if (command === "exit") {
        console.log("End of program");
        break;
    }
    else {
        console.log("Enter valid command. -- use help");
    }
}