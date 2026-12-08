//Accessing methods from basics7.js
const Person = require('./basics7.js');


let day = 'Tuesday ';
console.log(day.length); //8
console.log("*********************");

//Substring
let subDay = day.slice(0, 4);
console.log(subDay);
console.log("*********************");

console.log(day[1]);
console.log("*********************");

// Tue day
let splitDay = day.split('s');
console.log(splitDay[1].length);
console.log(splitDay[1].trim().length);
console.log("*********************");

// To convert string into number
let date = '23';
let nextDate = '27';
let diff = parseInt(nextDate) - parseInt(date);
console.log(diff);
console.log(diff.toString());
console.log("*********************");

let newQuote = day + "is Funday";
console.log(newQuote);
console.log("*********************");

let val = newQuote.indexOf("day");
console.log(val);
console.log("*********************");

let val1 = newQuote.indexOf("day", 5);
console.log(val1);
console.log("*********************");

let count = 0;
let value = newQuote.indexOf("day");
while (value != -1) {
    count++;
    value = newQuote.indexOf("day", value + 1);
}
console.log(count);
console.log("*********************");

let person = new Person("Chris", "Edward");
console.log(person.fullName());
console.log("*********************");