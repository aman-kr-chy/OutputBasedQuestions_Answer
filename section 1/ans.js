// question 1

// console.log(a);
// var a = 10;
// function a(){
//     console.log("Hello");
// }
// console.log(a); // 10




// question 2

// let obj = {
//     name: "Harsh",

//     getName() {
//         return this.name;
//     }
// };

// const fn = obj.getName;

// console.log(fn()); // undefined -> global object
// console.log(obj.getName()); // Harsh


// question 3

// for (var i = 0; i < 5; i++) {
//     setTimeout(() => {
//         console.log(i);
//     }, 100);
// } 
// output -> 5 5 5 5 5
// var is function scope
// var creates only one variable i for the entire loop
// 1st iteration → i = 0
// 2nd iteration → i = 1
// 3rd iteration → i = 2
// 4th iteration → i = 3
// 5th iteration → i = 4
//setTimeout() does not execute immediately, It wait the callback to run after 100 ms.



// question 4
// const user = {
//     "name" : "Jhon"
// }
// Object.freeze(user);
// user.name = "Aman";
// console.log(user.name);
// output -> Jhon 
// because freeze() make a object immutable


// question 5
// console.log([] == false); // true              -> become[] "", 
// console.log([] === false); // false            -> === checks both value and type
// console.log(null == undefined); // true         ->  javascript special loose-equality rule
// console.log(null === undefined); // false       ->  // different  data types

