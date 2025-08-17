//JSON (JavaScript Object Notation) - data-interchange format
//Exchange data between server and client

//JSON as object - {key: value} or array [value1, value2,...]
//JSON.stringify() - JS object to JSON string
//JSON.parse() - JSON string to JS object
//fetch() 

const names = ["Arnav", "Anagha", "Abha", "Anand"];
const person = {
    "name": "Arnav",
    "age": "18",
    "isEmployed": false,
    "hobbies": ["Basketball", "Badminton", "Dance"]
}
const people = [{
    "name": "Arnav",
    "age": "18",
    "isEmployed": false
},
{
   "name": "Anagha",
    "age": "18",
    "isEmployed": true
},
{
    "name": "Abha",
    "age": "50",
    "isEmployed": true 
},
{
    "name": "Anand",
    "age": "51",
    "isEmployed": false
}]

const namesstring = JSON.stringify(names);
const personstring = JSON.stringify(person);
const peoplestring = JSON.stringify(people);
const namesparse = JSON.parse(namesstring);
const personparse = JSON.parse(personstring);
const peopleparse = JSON.parse(peoplestring);

console.log(names);
console.log(namesstring);
console.log(person);
console.log(personstring);
console.log(people);
console.log(peoplestring);
console.log(namesparse);
console.log(personparse);
console.log(peopleparse);

fetch("person.json") //returns a promise 
    .then(response => response.json())//response.json also returns a promise
    .then(data => console.log(data))
    .catch(error => console.error(error));
