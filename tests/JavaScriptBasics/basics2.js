const flag = true;

if (flag) {
    console.log("Condition satisfied");
} else {
    console.log("Condition not satisfied");
}

if (!flag) {
    console.log("Condition satisfied");
} else {
    console.log(flag);
    console.log("Condition not satisfied");
}

let i = 0;
while (i < 10) {
    i++;
    console.log(i);
}

do {
    i++;
} while (i < 10);
console.log(i);

for (let k = 0; k <= 10; k++) {
    console.log(k);
}

// from 1 to 100, print all common multiple values of 2 and 5
console.log("*************************************");
for (let k = 1; k <= 100; k++) {
    if (k % 2 == 0 && k % 5 == 0) {
        console.log(k);
    }
}

let required = true;
while (required) {
    console.log(required);
    required = false;
}


// from 1 to 10, print all common multiple values of 2 or 5
console.log("*************************************");
for (let k = 1; k <= 10; k++) {
    if (k % 2 == 0 || k % 5 == 0) {
        console.log(k);
    }
}


// from 1 to 100, print all common multiple values of 2 and 5 ONLY 1st 3 numbers
console.log("*************************************");
let n = 0;
for (let k = 1; k <= 100; k++) {
    if (k % 2 == 0 && k % 5 == 0) {
        console.log(k);
        n++;
        if (n === 3) {
            break;
        }
    }
}