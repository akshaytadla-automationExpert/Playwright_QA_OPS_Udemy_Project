console.log("Hello World!");

// These are comments in JavaScript

/*
    Multi Line comments in JavaScript
*/

var a = 4;
console.log(a);

let b = 234.6;
console.log(b);

// var  (let, cons) --> from ES6 onwards

console.log(typeof (a));
console.log(typeof (b));

var c = "Akshay Tadla";
console.log(c);
console.log(typeof (c));

let required = true;
console.log(required);
console.log(typeof (required));

// let c = a + b; // It will not work because we cannot redeclare a variable with let or const, 
// but we can reassign a variable with let. We can reassign and redeclare a variable with var.

var c = a + b;
console.log(c);

// We cannot redeclare a variable with let or const, but we can reassign a variable with let. 
// We can reassign and redeclare a variable with var.

console.log(!required);

c = a - b; // Reassigning a variable with let is allowed.
console.log(c);


