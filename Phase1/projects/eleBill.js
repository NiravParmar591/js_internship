const prompt = require("prompt-sync")();

const custName = prompt("Enter customer name: ");
const consUnits = Number(prompt("Enter consumed units: "));
let total = 0;

if (consUnits > 300) {
    total = (100 * 2) + (100 * 3) + (100 * 5) + ((consUnits - 300) * 7);
}
else if (consUnits > 200) {
    total = (100 * 2) + (100 * 3) + ((consUnits - 200) * 5);
}
else if (consUnits > 100) {
    total = (100 * 2) + ((consUnits - 100) * 3);
}
else {
    total = consUnits * 2;
}

console.log(`
    Customer name: ${custName}
    Consumed units: ${consUnits}
    
    Fixed meter charge: 50
    Bill per unit: ${total}
    -------------------------
    Total Bill: ${total + 50}
`);