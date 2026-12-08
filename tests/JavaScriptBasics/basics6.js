// object is collection of properties

let person = {
    firstName: 'Tim',
    lastName: 'Joe'
}
console.log(person.lastName);
console.log(person['lastName']);

person.firstName = 'Tim Dane';
console.log(person.firstName);

person.gender = 'Male';
console.log(person);

delete person.gender;
console.log(person);
console.log('gender' in person);

console.log("*********************");

for (let key in person) {
    console.log(person[key]);
}

console.log("*********************");

let person1 = {
    firstName1: 'Tim',
    lastName1: 'Joe',
    age1: 24,
    fullName: function () {
        console.log(this.firstName1 + this.lastName1);
    }
}

console.log(person1.fullName());
console.log(person1);
console.log("*********************");
