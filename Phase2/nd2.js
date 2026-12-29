// 2.2.1
// const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
// fruits.push("Pineapple");
// fruits.unshift("Strawberry");
// fruits.pop();
// fruits.splice(fruits.indexOf("Banana"), 1);
// console.log(fruits);

// 2.2.2
// const numbers = [10, 20, 30, 40, 50, 60, 70, 80, 90];
// const extr = numbers.slice(2, 6);
// console.log(extr);
// const lastThree = numbers.slice(numbers.length - 3, numbers.length);
// console.log(lastThree);
// const copy = [...numbers];
// console.log(copy);

// 2.2.3
// const prices = [100, 250, 400, 550, 800, 1000];
// const increasedPrices = prices.map(price => Math.floor(price * 1.1));
// const discountedPrices = prices.map(price => price - (price * 0.2));
// const newTransformedPrices = prices.map(price => Math.floor(price * 1.1) - (price * .2));
// console.log("10% increased prices:", increasedPrices);
// console.log("20% discounted prices:", discountedPrices);
// console.log("transformed prices:", newTransformedPrices);

// 2.2.4
// const numbers2 = [12, 7, 8, 15, 22, 31, 40, 53, 64, 77, 90];
// const evenNums = numbers2.filter(num => num % 2 === 0);
// const oddNums = numbers2.filter(num => num % 2 !== 0);
// const greater30 = numbers2.filter(num => num > 30);
// console.log("EvenNums:", evenNums);
// console.log("OddNums:", oddNums);
// console.log("Greater then 30:", greater30);

// 2.2.5
// const students = [
//     { id: 1, name: "Rahul", age: 20, marks: 85 },
//     { id: 2, name: "Amit", age: 21, marks: 72 },
//     { id: 3, name: "Priya", age: 19, marks: 92 },
//     { id: 4, name: "Neha", age: 22, marks: 65 },
//     { id: 5, name: "Karan", age: 20, marks: 78 }
// ];

// const findStudWithName = students.find(stud => stud.name === "Priya");
// const findStudWithId = students.find(stud => stud.id === 4);
// const findStudsWithScore = students.filter(stud => stud.marks > 75);

// console.log("the student named Priya:", findStudWithName);
// console.log("the student whose ID is 4:", findStudWithId);
// console.log("all students who scored more than 75 marks: ", findStudsWithScore);

// 2.2.6
// const cart = [
//     { id: 1, name: "Keyboard", price: 1200, quantity: 2 },
//     { id: 2, name: "Mouse", price: 500, quantity: 1 },
//     { id: 3, name: "Monitor", price: 8500, quantity: 2 },
//     { id: 4, name: "Headphones", price: 1500, quantity: 3 },
//     { id: 5, name: "USB Cable", price: 200, quantity: 4 }
// ];

// const cartWithProTotal = cart.map(pro => ({...pro, total: pro.price * pro.quantity}));
// const totalCartAm = cartWithProTotal.reduce((acc, pro) => acc += pro.total, 0);
// const totalNumbersOfItems = cart.reduce((acc, pro) => acc += pro.quantity, 0);

// console.log("cart with products' total:", cartWithProTotal);
// console.log("total cart amount:", totalCartAm);
// console.log("total number of items in the cart:", totalNumbersOfItems);