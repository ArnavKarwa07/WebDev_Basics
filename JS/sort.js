//elements are sorted in lexicographic order

let numbers = [1, 6, 3, 8, 10, 9, 2, 4, 5, 7];

// console.log(numbers.sort()); //o/p - 1 10 2 3 4 5 6 7 8 9
// console.log(numbers.sort((a, b) => a - b));
// console.log(numbers.sort((a, b) => b - a)); //reverse order

const people = [
  { name: "John", age: 20 },
  { name: "Doe", age: 21 },
  { name: "Smith", age: 18 },
  { name: "Williams", age: 22 },
];

console.log(people.sort((a, b) => a.age - b.age));
console.log(people.sort((a, b) => a.name.localeCompare(b.name)));
