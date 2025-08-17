let fruits = ["apple", "orange", "peach", "banana"];
console.log(fruits[0]); //index in bracket

// fruits[0] = "coconut"; //change element at 0 index

// fruits.push("coconut"); //add new element at the end
// fruits.pop(); //remove element at the end
// fruits.unshift("coconut"); // add new element at the front
// fruits.shift(); //remove element at the front
// console.log(fruits.length); // get length of the array
// console.log(fruits.indexOf("apple")); // get index of particular element returns -1 if element is not found
// console.log(fruits.includes("banana")); // check if an element exists in the array
// console.log(fruits.slice(1, 3)); // create a new array from a certain index to another
console.log(
  fruits.sort() //.reverse
); // sort in ascending order

console.log(fruits);

// //map

// const numbers = [1, 2, 3, 4, 5];
// const squares = numbers.map((num) => num * num);
// console.log(squares);

// //filter

// const filteredNumbers = numbers.filter((num) => num > 3);
// console.log(filteredNumbers);

// //reduce - reduce elements of array into a single value

// const sum = numbers.reduce((acc, num) => acc + num); //basically acc = num + acc and continue(like recursion)
// console.log(sum.toFixed(2));
//array of objects
fruits = [
  { name: "apple", color: "red", calories: 90 },
  { name: "orange", color: "orange", calories: 95 },
  { name: "banana", color: "yellow", calories: 100 },
  { name: "mango", color: "yellow", calories: 105 },
  { name: "grapes", color: "green", calories: 110 },
];
console.log(fruits[0].name);
//other same properties like a normal array

//random shuffle elements of an array
const cards = ["A", 2, 3, 4, 5, 6, 7, 8, 9, 10, "J", "Q", "K"];

// console.log(cards.sort(() => Math.random() - 0.5));
//this method becomes inefficient for larger arrays instead
//Fischer-Yates algorithm
function shuffle(array){
  for (let i = array.length - 1; i >=0, i--;){
    const random = Math.floor(Math.random() * (i + 1));

    [array[i], array[random]] = [array[random], array[i]];
  } 
}

shuffle(cards);
console.log(cards);