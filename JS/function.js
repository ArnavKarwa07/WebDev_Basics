// function happybirthday(username, age) {
//   console.log(`Happy birthday ${username}`);
//   console.log(`You are ${age} years old`);
// }

// happybirthday("Arnav", 18);

// function add(x, y) {
//   return x + y;
// }

// console.log(add(2, 2));

// //function callback
// //used to handle asynchronous operations
// function hello(callback) {
//   console.log("Hello World!");
//   callback();
// }
// function goodbye() {
//   console.log("Goodbye World!");
// }

// hello(goodbye); //makes sure goodbye is executed after hello if there is any delay

// function sum(callback, x, y) {
//     let result = x+y;
//     callback(result);
// }
// function display(result) {
//   console.log(result);
// }

// sum(display, 5, 5);

// //function expressions

// let greet = function(name) {
//   console.log(`Hello ${name}`);
// }

// greet("Arnav");

// //Arrow functions   (paramaters) => code
// //concise way to write functions that you only use once

// let greetArrow = (name) => {
//   console.log(`Hello ${name}`);
// }

// greetArrow("Arnav");

//Closure - function inside a function (similar to inheritance inner function has access to variables and scopes of outer function)

function outer() {
  let message = "hello";
  function inner() {
    console.log(message); // inner has access to message which is a variable of the outer function
  }
  inner();
}

message = "bye"; // doesn't work as variable is private
outer();

function creategame() {
  let score = 0;

  function increaseScore(points) {
    score += points;
    console.log(`+${points} pts`);
  }

  function decreaseScore(points) {
    score -= points;
    console.log(`-${points} pts`);
  }

  function getScore() {
    return score;
  }

  return{increaseScore,decreaseScore,getScore};
  //closure makes sure the score is not set to anything absurd
}

const game = creategame();

game.increaseScore(10);
game.decreaseScore(5);

console.log(`the final score is ${game.getScore()}`);
