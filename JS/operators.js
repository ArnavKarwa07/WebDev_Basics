//Arithmetic operators
let students = 30;

students += 1; // Add 1 to the number of students
students -= 1; // Subtract 1 to the number of students
students *= 2 // Multiply the number of students
students /= 2 // Divide the number of students
students **= 2// Exponents of the number of students
let extrastudents = students % 7 // mod

students ++; //increment by 1
students --; //decrement by 1

//Operator precedence(BODMAS)

console.log(students);
console.log(extrastudents);

//Ternary operator: shortcut to if and else statements - assign variables based on a conditon
let age = 18;
let message = age >= 18 ? "You're an adult" : "You're a minor";
// variable = conditon ? iftrue : iffalse;
console.log(message);

//Logical operators
const temperature = 20;

if (temperature > 0 && temperature <= 30){ //both conditions need to be true && nd operator
    console.log("The temperature is GOOD");
}
else{
    console.log("The temperature is BAD");
}
// || or operator atleast one need to be true 
//  ! not operator

//Strict equality operator === compare value and datatype 

//Spread operator (unpack elements of an array or string into separate elements)
let numbers = [1, 2, 3, 4, 5];
let max = Math.max(...numbers); //without operator output is NaN
console.log(max);

let username = "AK07";
let letters = [...username];

console.log(letters);

//Rest parameter (opposite of spread operator) - bundles diff elements into an array
const food1 = "pizza";
const food2 = "pasta";
const food3 = "maggi";
const food4 = "burger";

function combine(...foods){
    console.log(foods);
}

combine(food1 , food2 , food3 , food4);