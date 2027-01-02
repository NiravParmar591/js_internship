// Store employee ID, name, department and salary; search and update records; find the highest-paid employee; filter by department.
const prompt = require("prompt-sync")();

let choice = 0;
let empArr = [];
let idCount = 1;

while (true) {
    console.log("\n" + "=".repeat(10) + " MENU " + "=".repeat(10));
    console.log("1. add employee");
    console.log("2. search employee");
    console.log("3. view employee");
    console.log("4. update employee");
    console.log("5. display highest-paid employee");
    console.log("6. display deprartment employees");
    console.log("7. exit");

    choice = Number(prompt("Enter your choice: "));

    if (choice === 1) {
        const name = prompt("Enter employee name: ").trim();
        const department = prompt("Enter employee department: ").trim();
        const salary = Number(prompt("Enter employee salary: ").trim());

        if (!department || !name) {
            console.log("name and depratment required");
            continue;
        }

        if (isNaN(salary) || salary <= 0) {
            console.log("Enter valid salary");
            continue;
        }

        empArr.push({ id: idCount++, name, department, salary });
        console.log("Employee added succesfully");
    }
    else if (choice === 2) {
        const id = Number(prompt("Enter employee id: ").trim());
        const emp = empArr.find(emp => emp.id === id);

        if (!emp) {
            console.log("Employee not found");
            continue;
        }
        console.table(emp);
    }
    else if (choice === 3) {
        if (empArr.length === 0) {
            console.log("No such employees to display");
            continue;
        }
        console.table(empArr);
    }
    else if (choice === 4) {
        const id = Number(prompt("Enter employee id: "));
        const emp = empArr.find(emp => emp.id === id);
        if (!emp) {
            console.log("Employee not found");
            continue;
        }

        const name = prompt("Enter employee name (leave for skip): ").trim();
        const department = prompt("Enter employee department (leave for skip): ").trim();
        const salary = prompt("Enter employee salary (leave for skip): ").trim();

        emp.name = name !== "" ? name : emp.name;
        emp.department = department !== "" ? department : emp.department;
        emp.salary = salary !== "" && !isNaN(salary) && Number(salary) > 0 ? Number(salary) : emp.salary;
        console.log("Employee updated succesfully");
    }
    else if (choice === 5) {
        if (empArr.length === 0) {
            console.log("No such employees for searching highest paid");
            continue;
        }
        const emp = empArr.reduce((acc, emp) => emp.salary > acc.salary ? emp : acc);
        console.log(" : Highest paied employee : ");
        console.table(emp);
    }
    else if (choice === 6) {
        const department = prompt("Enter employee department: ").trim();

        const emps = empArr.filter(emp => emp.department.toLowerCase() === department.toLowerCase());
        if (emps.length === 0) {
            console.log("No such employee found from this department");
            continue;
        }
        console.log(" : departments employees : ");
        console.table(emps);
    }
    else if (choice === 7) {
        break;
    }
    else {
        console.log("Enter valid choice");
    }
}