// question 1
// What is Debounce?
// Debounce delays the execution of a function until the user has stopped triggering it for a specified amount of time.
// Ex: Search input, resize events

// function debounce(fn, delay) {
//     let timer;
//     return function (...args) {
//         clearTimeout(timer);
//         timer = setTimeout(() => {
//             fn.apply(this, args);
//         }, delay);
//     };
// }




// question 2
// What is Throttle?
// Throttle ensures a function executes at most once every specified interval.
// Ex: Scroll events, mouse move, window resize.

// function debounce(fn, delay) {
//     let timer;
//     return function (...args) {
//         clearTimeout(timer);

//         timer = setTimeout(() => {
//             fn.apply(this, args);
//         }, delay);
//     };
// }
