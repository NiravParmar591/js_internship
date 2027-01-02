// Accept multiple products, quantity and price; calculate subtotal; apply discount slabs; print an itemized receipt and final amount.
const prompt = require("prompt-sync")();

let products = [];

function addProduct() {
    const name = prompt("Enter product name: ").trim();
    const price = prompt("Enter product price: ").trim();
    const quantity = prompt("Enter product quantity: ").trim();

    if (!name || !price || !quantity || isNaN(price) || isNaN(quantity)) {
        console.log("Try again\n");
        return addProduct();
    }
    products.push({ name, price: Number(price), quantity: Number(quantity) });
}

function calcTotal() {
    products = products.map(pro => ({ ...pro, total: (pro.price * pro.quantity) }));
    let subTotal = products.reduce((acc, pro) => acc + pro.total, 0);
    let discount = 0;
    if (subTotal >= 10000) {
        discount = subTotal * 0.15;
    }
    else if (subTotal >= 5000) {
        discount = subTotal * 0.1;
    }
    else if (subTotal >= 1000) {
        discount = subTotal * 0.05;
    }

    return { subTotal, discount, finalTotal: (subTotal - discount) };
}

function displayBill() {
    const { subTotal, discount, finalTotal } = calcTotal();
    console.log("\n" + "=".repeat(15) + " SHOPING BILL " + "=".repeat(15));
    console.log("Product Name".padEnd(15) + "Price".padEnd(10) + "Qty".padEnd(10) + "Total".padEnd(10));
    for (const product of products) {
        console.log(product.name.padEnd(15) + product.price.toString().padEnd(10) + product.quantity.toString().padEnd(10) + product.total.toFixed(2).padEnd(10));
    }
    console.log("-".repeat(15) + "-".repeat(14) + "-".repeat(15));
    console.log("Sub total: " + subTotal.toFixed(2));
    console.log("Discount: " + discount.toFixed(2));
    console.log("Final total: " + finalTotal.toFixed(2));
    console.log("=".repeat(15) + "=".repeat(14) + "=".repeat(15));
}

const n = Number(prompt("Enter number of products: "));

for (let i = 0; i < n; i++) {
    console.log(`Product ${i + 1}:`);
    addProduct();
}
displayBill();