What is the difference between var, let, and const?

Explain scoping (function, block), re-declaration, and mutability.

Example:

var x = 1;
let y = 2;
const z = 3;


What is hoisting in JavaScript?

Describe how variable and function declarations are moved to the top of their scope before code execution.

Example:

console.log(a); // undefined
var a = 10;


Explain the difference between == and ===.

== performs type coercion, while === checks strict equality.

Example:

0 == '0' // true
0 === '0' // false


What is a closure? Give an example.

A closure is when a function “remembers” variables from its lexical scope even after the outer function has finished executing.

Example:

function outer() {
  let count = 0;
  return function inner() {
    count++;
    return count;
  };
}
const counter = outer();
console.log(counter()); // 1
console.log(counter()); // 2


What is the difference between null and undefined?

undefined means a variable is declared but not assigned a value.

null is an assigned value that represents “nothing” or “empty.”

⚙️ Advanced / Practical Questions

What is event delegation and why is it useful?

It allows you to attach a single event listener to a parent element to manage events on its children.

Example:

document.querySelector('#list').addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') console.log('Item clicked:', e.target.textContent);
});


Explain asynchronous JavaScript and the event loop.

JavaScript is single-threaded but can handle async operations via the event loop, using callbacks, promises, and async/await.

Example:

console.log('Start');
setTimeout(() => console.log('Async task'), 0);
console.log('End');
// Output: Start → End → Async task


What is the difference between call(), apply(), and bind()?

All three set the this context of a function.

call and apply invoke the function immediately, while bind returns a new function.

Example:

function greet(greeting) {
  console.log(greeting + ', ' + this.name);
}
const person = { name: 'Farhan' };
greet.call(person, 'Hello');
greet.apply(person, ['Hi']);
const bound = greet.bind(person, 'Hey');
bound();


What is a promise and how does it differ from a callback?

A Promise represents a value that may be available now, later, or never.

It helps avoid callback hell.

Example:

new Promise((resolve, reject) => {
  setTimeout(() => resolve('Done'), 1000);
}).then(console.log);


Explain destructuring and give an example.

It allows extracting values from arrays or objects into variables.

Example:

const user = { name: 'Farhan', age: 24 };
const { name, age } = user;
console.log(name, age);
