// constusers= [
//     {
//         name:"John",
//         age:20
//     },
//     {
//         name:"Alice",
//         age:18
//     },
//     {
//         name:"Bob",
//         age:25
//     }
// ]constresult=users.filter(user=>{user.age>18
// }).map(user=>{name:user.name
// })console.log(result);

// issue in this code
// 1 -> constusers is treated as variable name, not use const keyword
// 2 -> Missing semicolon after the array end
// 3 -> Wrong variable declaration  -> constresult
// 4  -> filter() callback doesn't return anything


// corrected version code
const users = [{
        name: "John",
        age: 20
    },
    {
        name: "Alice",
        age: 18
    },
    {
        name: "Bob",
        age: 25
    }
];
const result = users
    .filter(user => user.age > 18)
    .map(user => ({
        name: user.name
    }));

console.log(result);