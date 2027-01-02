const prompt = require("prompt-sync")();

const cart = [];
let idCount = 1;

function addProduct(name, price, quantity, discount = 0) {
    if (!name || !price || !quantity) {
        console.log("Provide a requried fileds");
        return;
    }

    cart.push({ id: idCount++, name, price, quantity, discount });
    console.log("Product added successfully");
}

function searchProduct(id) {
    return cart.find(product => product.id === id) || null;
}

function updateProduct(id, name, price, quantity, discount) {
    const product = searchProduct(id);
    if (!product) {
        console.log("Product not found");
        return;
    }

    product.name = name ?? product.name;
    product.price = price ?? product.price;
    product.quantity = quantity ?? product.quantity;
    product.discount = discount ?? product.discount;
    console.log("Product updated successfully");
}

function deleteProduct(id) {
    const product = searchProduct(id);
    if (!product) {
        console.log("Product not found");
        return;
    }

    cart.splice(cart.indexOf(product), 1);
    console.log("Product deleted successfully");
}

function dispCart() {
    if (cart.length === 0) {
        console.log("No products available to display");
        return;
    }
    console.table(cart);
}

function dispCartSummary() {
    if (cart.length === 0) {
        console.log("No products available to display");
        return;
    }

    const cartWithTotal = cart.map(product => ({ ...product, total: (product.price * product.quantity) - (product.discount * (product.price * product.quantity)) / 100 }));

    console.log(" ".repeat(10) + ": CART SUMMARY :" + " ".repeat(10));
    console.log("-".repeat(50));
    console.log("Product Name".padEnd(15) + "Price".padEnd(10) + "Qty".padEnd(10) + "Total".padEnd(10));
    for (const product of cartWithTotal) {
        console.log(product.name.padEnd(15) + product.price.toString().padEnd(10) + product.quantity.toString().padEnd(10) + product.total.toFixed(2).padEnd(10));
    }
    console.log("-".repeat(50));
    console.log("Total products: " + cart.length);
    console.log("Cart total: " + cartWithTotal.reduce((acc, pro) => acc += Number(pro.total), 0));
}

let choice;

while (true) {
    console.log(`
        Shopping cart
        1. Add Product
        2. Update Product
        3. Delete Product
        4. Display Cart
        5. Display Cart Summary
        6. Exit
    
    `);

    choice = Number(prompt("Enter choice: "));

    if (choice === 1) {
        const name = prompt("Enter product name: ");
        const price = Number(prompt("Enter product price: "));
        const quantity = Number(prompt("Enter product quantity: "));
        const discount = Number(prompt("Enter product discount: ")) || 0;

        addProduct(name, price, quantity, discount);
    }
    else if (choice === 2) {
        const id = Number(prompt("Enter product id: "));

        const name = prompt("Enter product name (leave empty to skip): ");
        const price = prompt("Enter product price (leave empty to skip): ");
        const quantity = prompt("Enter product quantity (leave empty to skip): ");
        const discount = prompt("Enter product discount (leave empty to skip): ");

        updateProduct(id, name || undefined, price !== "" ? Number(price) : undefined, quantity !==  "" ? Number(quantity) : undefined, discount !==  "" ? Number(discount) : undefined);
    }
    else if (choice === 3) {
        const id = Number(prompt("Enter product id: "));
        deleteProduct(id);
    }
    else if (choice === 4) {
        dispCart();
    }
    else if (choice === 5) {
        dispCartSummary();
    }
    else if (choice === 6) {
        console.log("End of cart system");
        break;
    }
    else {
        console.log("Enter valid choice");
    }
}