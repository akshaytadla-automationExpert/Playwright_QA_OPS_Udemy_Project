//Inheritance is the Main pillar in Object Oreinted Programming.
//One class can inherit the properties and methods of another class. 
//The class which inherits the properties and methods of other is known as subclass (derived class, child class)
//The class whose properties and methods are inherited is known as superclass (parent class).

const Person = require('./basics7.js');
class Pet extends Person {

    get location() {
        return "BlueCross";
    }

    constructor(firstName, lastName) {
        //Call Parent class constructor using super keyword
        super(firstName, lastName);
    }

}

let pet = new Pet("Sam", "San");
console.log(pet.fullName());
console.log(pet.location);
console.log("*********************");
