// 2.7.1 Compare primitive and object assignments;
// let a = 10;
// let b = a;

// console.log("compare primitive:");
// console.log(a); // 10
// console.log(b); // 10
// console.log(a === b); // true
// b = 20;
// console.log(a); // 10
// console.log(b); // 20
// console.log(a === b); // false

// const obj1 = { name: "Temp", age: 20 };
// const obj2 = obj1;

// obj2.name = "temp22"; // obj2 object is refresh to obj1 object so they shares properties on same referance
// console.log(obj1.name); // temp22
// console.log(obj2.name); // temp22

// 2.7.2 demonstrate shared array references;
// const arr1 = [10, 20, 30, 40];
// const arr2 = arr1;
// const arr3 = arr1;

// arr2[0] = 100;
// console.log(arr1[0]); // 100
// console.log(arr2[0]); // 100
// console.log(arr3[0]); // 100

// arr3.push(60);
// console.log(arr1);
// console.log(arr2);
// console.log(arr3);

// arr1.pop();
// console.log(arr1);
// console.log(arr2);
// console.log(arr3);

// console.log(arr1 === arr2); 
// console.log(arr2 === arr3); // both things are returns true because arr1, arr2 and arr3 refresh to same array

// 2.7.3 create copies of an object and array;
// const obj = {
//     name: "Temp",
//     age: 21
// };

// const obj1 = { ...obj };
// const obj2 = Object.assign({}, obj);
// console.log(obj === obj1); // both returns false
// console.log(obj === obj2); // because both are an independant copies

// obj1.name = "temp";
// console.log(obj);
// console.log(obj1);

// const arr = [10, 20, 30];
// const arr1 = [...arr];
// const arr2 = arr.slice();
// console.log(arr === arr1); // false
// console.log(arr === arr2); // false - same here the slice and spread operator creates new array not stores a ref

// arr1.push(40);

// console.log(arr);
// console.log(arr1);

// 2.4.4 modify nested data and explain the result.
const student = {
    id: 1,
    name: "Rahul",
    address: {
        city: "Rajkot",
        state: "Gujarat"
    },
    subjects: ["Maths", "Science", "English"]
};

const studentShallow = { ...student };
studentShallow.name = "manoj";
studentShallow.address.city = "Bharuch";
studentShallow.subjects.push("com");

console.log(student);
console.log(studentShallow);
// here in shallow copy the nested structures are shares the same ref 
// so the city can be changes too in student

const studentDeep = structuredClone(student);
studentDeep.name = "kokila";
studentDeep.address.city = "Pune";
studentDeep.subjects.push("BA");
console.log(student);
console.log(studentDeep);
// here a structuredClone creates deep copy the nested structures are not shares the same ref 
// so the city can't changes in student