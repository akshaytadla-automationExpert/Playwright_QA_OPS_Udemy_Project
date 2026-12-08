module.exports = class Person {
    age = 25
    //location = "Canada"
    get location() {
        return "Canada"
    }
    //Constructor is the method which gts executed when we create the object of the class.
    constructor(firstName, lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
    }

    fullName() {
        console.log(this.firstName + this.lastName);
    }

}

// let person = new Person("Tim", "Joseph");
// let person1 = new Person("Chris", "Jones");
// console.log(person.age);
// console.log(person.location);
// console.log(person.fullName());
// console.log(person1.fullName());
// console.log("*********************");


