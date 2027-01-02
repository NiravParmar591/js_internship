const prompt = require("prompt-sync")();

let balence = 0;
let choice;

while (true) {
    console.log(`
        1. Check balance
        2. Withdrow
        3. Deposite
        4. Exit
    `);

    choice = Number(prompt("Enter your choice: "));

    if (choice === 1) {
        console.log("Current balance: " + balence);
    }
    else if (choice === 2) {
        const ammount = Number(prompt("Enter ammount for withdrow: "));
        if (ammount > balence || (balence - ammount) < 0) {
            console.log("insufficient balance");
            continue;
        }
        balence -= ammount;
        console.log("Ammount withdorws successfully");
        console.log("Updated balance: " + balence);
    }
    else if (choice === 3) {
        const ammount = Number(prompt("Enter ammount for withdrow: "));
        balence += ammount;
        console.log("Ammount deposits successfully");
        console.log("Updated balance: " + balence);
    }
    else if (choice === 4) {
        console.log("End of ATM simulator");
        break;
    }
    else {
        console.log("Enter valid choice");
    }
}