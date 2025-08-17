
console.log(`Hello`);
//can use "" '' ``
console.log("World");

//Alert box
window.alert(`This is an alert box`);

document.getElementById("h1a").textContent = "Hello";
document.getElementById("pa").textContent = "World";

//Variables

let age; //variable declaration
age = "eighteen"; //variable assignment
let price = 50; //variable declaration and assignment
const pi = 3.14;//making pi constant ie not changeable
console.log(typeof age);
console.log(typeof price);
console.log(typeof pi);
console.log(`You are ${age} years old`);
console.log(`Value of pi is ${pi}`);
console.log(`Item price is $${price}`);

//Booleans

let online = true;
let forsale = false;
console.log(typeof online);
console.log(`You are online: ${online}`);
console.log(`This car is for sale: ${forsale}`);

let fullname = `Arnav Karwa`;
// let age = 18;
let isstudent = true;
document.getElementById("p1").textContent = `My name is ${fullname}`;
document.getElementById("p2").textContent = `You are ${age} years old`;
document.getElementById("p3").textContent = `I am a student: ${isstudent}`;

//Constants
