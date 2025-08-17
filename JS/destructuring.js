//destructuring [] -> array ; {} -> object
//swap 2 numbers
let a = 1;
let b = 2;

[a, b] = [b, a]; //destructuring of left and creatong array on right
console.log(a,b);

//swap 2 elements
const colors = ["red", "green", "blue", "yellow", "orange", "pink"];

[colors[0], colors[4]] = [colors[4], colors[0]];
console.log(colors);

//assign array elements to variables
const [firstcolor, secondcolor, thirdcolor ,...extracolors] = colors;
console.log(secondcolor);

//extract values from objects
const person1={
    firstname: "John",
    lastname: "Doe",
    age: 21,
    job: "student",
}
const person2={
    firstname: "Arnav",
    lastname: "Karwa",
    age: 18,
}
const {firstname, lastname,age,job="unemployed"} = person1; //unemployed is a default value
console.log(firstname);

//destructure in function parameters
function displayperson({firstname, lastname,age,job="unemployed"}){
 console.log(`name: ${firstname} ${lastname}`);
 console.log(`job: ${job}`);
 console.log(`age: ${age}`);
}

displayperson(person2)