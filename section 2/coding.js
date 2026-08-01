// question 1
// const str = "Hello JavaScript World";

// const result = str
//   .split(" ")
//   .map(word => word.split("").reverse().join(""))
//   .join(" ");

// console.log(result); // olleH tpircSavaJ dlroW


// question 2
// const str = "programming";
// const result = [...new Set(str)].join("");
// console.log(result); // using set


// question 3
// Array.prototype.myMap = function (callback) {
//     let newArray = [];
//     for (let i = 0; i < this.length; i++) {
//         newArray[i] = callback(this[i]);
//     }
//     return newArray;
// };
// const names = ["Aman", "harsh", "rahul"];
// const upper = names.myMap(name => name.toUpperCase());
// console.log(upper);
// output-> ["AMAN", "HARSH", "RAHUL"]




// question 4
// function flatten(arr) {
//     let result = [];

//     for (let i = 0; i < arr.length; i++) {
//         if (Array.isArray(arr[i])) {
//             result = result.concat(flatten(arr[i]));
//         } else {
//             result.push(arr[i]);
//         }
//     }
//     return result;
// }
// const arr = [1, [2, [3, [4, [5]]]]];
// console.log(flatten(arr)); 
// output -> [1, 2, 3, 4, 5];



// question 5;
// function deepClone(obj) {
//     if (obj === null || typeof obj !== "object") {
//         return obj;
//     }
//     let copy = Array.isArray(obj) ? [] : {};

//     for (let key in obj) {
//         copy[key] = deepClone(obj[key]);
//     }

//     return copy;
// }
// const user = {
//     name: "Aman",
//     age: 20,
//     address: {
//         city: "Vadodara",
//         pincode: 391760
//     },
//     marks: [90, 95, 98]
// };
// const clone = deepClone(user);
// clone.address.city = "Delhi";
// clone.marks[0] = 100;
// console.log(user);
// console.log(clone);

// output
   // Original:{
//   name: 'Aman',
//   age: 20,
//   address: { city: 'Vadodara', pincode: 391760 },
//   marks: [90, 95, 98]
// }

// Clone:{
//   name: 'Aman',
//   age: 20,
//   address: { city: 'Delhi', pincode: 391760 },
//   marks: [100, 95, 98]
// }