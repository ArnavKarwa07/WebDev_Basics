// //object - collection of properties and methods

// const person = {
//     firstName: "Arnav",
//     lastName: "Karwa",
//     age : 18,
//     isStudent: true,
//     sayHello: function(){console.log("HELLO!")},
//     // sayHello: () => {console.log("HELLO!")},

// }

// console.log(person.age);
// person.sayHello();

// //this - does not work with arrow functions
// const person1 = {
//     firstName: "Arnav",
//     lastName: "Karwa",
//     age : 18,
//     isStudent: true,
//     sayHello: function(){console.log(`HELLO! I am ${this.firstName}`)},
//     //does not work without THIS keyword
// }

// person1.sayHello();

// //constructors
// function car(make, model, year, color){
//     this.make = make;
//     this.model = model;
//     this.year = year;
//     this.color = color;
//     this.drive = function(){
//         console.log(`you drive a ${this.model}`)
//     }
// }

// const car1 = new car("Ford","Mustang","2004","black");
// console.log(car1.make);
// car1.drive();

// //Classes

// class Products{
//     constructor(name , price){
//         this.name = name;
//         this.price = price;
//     }
//     displayproduct(){
//         console.log(`Product: ${this.name}`);
//         console.log(`Price: ${this.price.toFixed(2)}`);
//     }
//     calculatetotal(tax){
//         return this.price + (this.price * tax);
//     }
// }
// const tax = 0.05;
// const product1 = new Products("Laptop", 100000);

// product1.displayproduct();
// console.log(`total price with tax = ${product1.calculatetotal(tax)}`)

// //static - owned by the class not the object

// class Mathutil{
//     static PI = 3.14159; // belongs to the class not the object

//     static getDiameter(radius){
//         return radius * 2;
//     }
// }
// console.log(Mathutil.PI);
// console.log(Mathutil.getDiameter(5));

// class user{
//     static count = 0;
//     constructor(name){
//         this.name = name;
//         user.count++;
//     }
// }

// const user1 = new user("John");
// const user2 = new user("Doe");

// console.log(user.count);

// //inheritance
// class Animal{
//     alive = true;
//     eat(){
//         console.log(`this ${this.name} is eating`);
//     }
//     sleep(){
//         console.log(`this ${this.name} is sleeping`);
//     }
// }

// class Rabbit extends Animal{ //inherit properties of animal class
//     name = "Rabbit";
// }
// const rabbit = new Rabbit(); //object

// console.log(rabbit.alive);
// rabbit.eat();
// rabbit.sleep();

//super - used to call constructor or access properties and methods of parent
//similar to this but instead of object for the parent

//getters and setters
//getter - method that makes a property readable
//setter - method that sets a property writable

class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }
  set width(newwidth) {
    if (newwidth > 0) {
      this._width = newwidth; //_ is used to tell developers to not touch this property
    } else {
      // throw new Error("Width must be positive"); //stops the whole code
      console.error("Width must be positive"); //completes the remaining code
    }
  }
  set height(newheight) {
    if (newheight > 0) {
      this._height = newheight;
    } else {
      console.error("Height must be positive");
    }
  }
  get width() {
    return this._width;
  }
  get height() {
    return this._height;
  }
  get area() {
    return this.width * this.height;
  }
}
const rect1 = new Rectangle(50, 5);
rect1.width = 10;
rect1.height = 20;

console.log(rect1.width);
console.log(rect1.height);
console.log(rect1.area);

//nested objects
const person = {
  fullname: "John Doe",
  isstudent: true,
  age: 21,
  hobbies: ["karate", "food", "basketball"],
  address: {
    area: "bavdhan",
    city: "pune",
    pincode: 411038,
  },
};
console.log(person.address.city);
