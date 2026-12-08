var marks = Array(6);
var marks = new Array(20, 40, 35, 15, 37, 100);
var marks = [20, 40, 35, 12, 37, 100];

// Part of array as per start and end index passed in slice() method, end index is exclusive
var subMarks = marks.slice(2, 5);
console.log(subMarks);

console.log(marks[2]);

marks[3] = 14;
console.log(marks[3]);
console.log(marks);
console.log(marks.length);

marks.push(200);
console.log(marks);
console.log(marks.length);

marks.pop();
console.log(marks);
console.log(marks.length);

marks.unshift(12);
console.log(marks);
console.log(marks.length);

console.log(marks.indexOf(100));

//check whether 120 is present in array or not
console.log(marks.includes(120));
console.log("*********************");

for (let i = 0; i < marks.length; i++) {
    console.log(marks[i]);
}
console.log("*********************");

let sum = 0;
//sum of all elements in array
for (let i = 0; i < marks.length; i++) {
    sum = sum + marks[i];
}
console.log(sum);
console.log("*********************");

let total = marks.reduce((sum, mark) => sum + mark, 0);
console.log(total);
console.log("*********************");

//print even numbers
var scores = [12, 13, 14, 16];
for (let i = 0; i < scores.length; i++) {
    if (scores[i] % 2 == 0)
        console.log(scores[i]);
}
console.log("*********************");

//copy even numbers into new array
var scores = [12, 13, 14, 16];
var evenScores = [];

for (let i = 0; i < scores.length; i++) {
    if (scores[i] % 2 == 0)
        evenScores.push(scores[i]);
}
console.log(evenScores);
console.log("*********************");

let newFilterEvenScores = scores.filter(score => score % 2 == 0);
console.log(newFilterEvenScores);
console.log("*********************");

//map function
//copy even numbers into new array and multiply each element with 3

let mappedArray = newFilterEvenScores.map(score => score * 3);
console.log(mappedArray);
console.log("*********************");

//copy even numbers into new array and multiply each element with 3 and sum them
let totalValue = mappedArray.reduce((sum, value) => sum + value, 0);
console.log(totalValue);
console.log("*********************");

//Chaining into one step
var scores1 = [12, 13, 14, 16];
let sumValue = scores1.filter(score => score % 2 == 0).map(score => score * 3).reduce((sum, value) => sum + value, 0);
console.log(sumValue);
console.log("*********************");

//Sorting array
let fruits = ["Banana", "Mango", "Pomogrante", "Apple"];
fruits.sort();
console.log(fruits);
//Descending sort
console.log(fruits.reverse());
console.log("*********************");

var scores1 = [12, 13, 19, 16, 14];
console.log(scores1.sort());
console.log("*********************");

//sort is not working
var scores1 = [12,003, 19, 16, 14];
console.log(scores1.sort());
console.log("*********************");

// Custom Sort
console.log(scores1.sort((a, b) => a - b));
console.log("*********************");

// Custom Sort Descending order
console.log(scores1.sort((a, b) => b - a));
console.log("*********************");