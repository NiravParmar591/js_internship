const prompt = require("prompt-sync")();

const str = prompt("Enter a string: ");

const counterObj = {};
const words = str.trim().toLowerCase().split(/\s+/g);

for (const word of words) {
    counterObj[word] = (counterObj[word] ?? 0) + 1;
}

console.log(" : Unique words and their frequency : ");
for (const word in counterObj) {
    console.log(`${word}: ${counterObj[word]}`);
}

const mostFrequestWordPair = Object.entries(counterObj).reduce((max, curr) => curr[1] > max[1] ? curr : max);
console.log(`\nmost frequest word: ${mostFrequestWordPair[0]}`);
console.log(`frequency: ${mostFrequestWordPair[1]}`)