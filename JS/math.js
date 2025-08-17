//built in library that provides various methods and properties

console.log(Math.PI);
console.log(Math.E);

let x = 5.42;
let y = 5;
let z;

z = Math.ceil(x); // rounds up to the nearest integer
z = Math.round(x); // rounds to the nearest integer
z = Math.floor(x); // rounds down to the nearest integer
z = Math.trunc(x); // eliminate decimal portion
z = Math.pow(y, 2); //y to the power of 2
z = Math.sqrt(y); //sqroot
z = Math.log(10); //natural log 
z = Math.sin(1); //sin
z = Math.cos(1); //cos
z = Math.tan(1); //tan
z = Math.abs(z); //eliminate -ve sign if present
z = Math.sign(z); //find the sign of the number 1->+ -1->- 0->0
z = Math.max(x,y); //max value of the given set of numbers
z = Math.min(x,y); //min value of the given set of numbers
console.log(z);

let randomNum = Math.random();//generates random number from 0 to 1
randomNum = Math.random() * 6; //random number from 0 to 6
randomNum = Math.floor(Math.random() * 6) + 1; // +1 to set min to 1
console.log(randomNum);




