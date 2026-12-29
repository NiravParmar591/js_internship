const arr = [7, 2, 3, 2, 5, 6, 2, 8, 9, 1];

const sumOfArr = arr.reduce((acc, e) => acc + e, 0);
console.log("Sum of array:", sumOfArr);

const avgOfArr = sumOfArr / arr.length;
console.log("Average of array:", avgOfArr);

const minOfArr = Math.min(...arr);
const maxOfArr = Math.max(...arr);
console.log("Min of array:", minOfArr);
console.log("Max of array:", maxOfArr);

let i = 0;
let j = arr.length - 1;

console.log("Before reverse:", arr);
while (i <= j) {
    const temp = arr[i];
    arr[i++] = arr[j];
    arr[j--] = temp;
}
console.log("After reverse:", arr);

console.log("Before sort:", arr);
arr.sort((a, b) => a - b);
console.log("After sort:", arr);

const arr1 = [4, 2, 5, 1, 3];
const arr2 = [7, 8, 9, 10, 6];
const meargedArr = [...arr1, ...arr2];
console.log("Mearged array:", meargedArr);