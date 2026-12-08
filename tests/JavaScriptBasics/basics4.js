//block of code

// Addition
function add(a, b) {
    return a + b;
}

let sum = add(2, 3);
console.log(sum);
console.log("*********************");

// Functions that do not have name => Anonymous function => Function Expressions

let sumOfIntegers = function (c, d) {
    return c + d;
}

let sumOfIntegers1 = (c, d) => c + d; // Arrow function
// Here it will convert function internally just like the above function

sumOfIntegers1(5, 6);
//Here, function name and variable name are same

console.log(sumOfIntegers(5, 6));
console.log("*********************");

//block of code
// var - global/functional scope

var greet = "Evening";

if (1 == 1) {
    var greet = "Afternoon";
}

function testVar() {
    var greet = "Morning";
}

testVar();
console.log(greet);
console.log("*********************");

//block of code
// let - global level/block level

let greet1 = "Evening";

if (1 == 1) {
    let greet1 = "Afternoon";
}

function testVar() {
    let greet1 = "Morning";
}

testVar();
console.log(greet1);
console.log("*********************");

//block of code
// let - global level/block level
// Reinitialising the value

let greet2 = "Evening";
greet2 = "Night";

if (1 == 1) {
    let greet2 = "Afternoon";
}

function testVar() {
    let greet2 = "Morning";
}

testVar();
console.log(greet2);
console.log("*********************");

//block of code
// const - jus like let but once assigned value cannot be changed

const greet3 = "Evening";
//greet3 = "Night"; 
// Error - TypeError: Assignment to constant variable.


if (1 == 1) {
    let greet3 = "Afternoon";
}

function testVar() {
    let greet3 = "Morning";
}

testVar();
console.log(greet3);
console.log("*********************");