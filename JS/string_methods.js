let username = "AK 07";

// console.log(username.charAt(0)); //character at 0 position
// console.log(username.indexOf("0")); //index of 1st instance of character returns -1 if character is not present
// console.log(username.lastIndexOf("A"));
// console.log(username.length); // length of username
// console.log(username.trim()); //remove whitespace
// console.log(username.toLowerCase());
// console.log(username.toUpperCase());
// console.log(username.repeat(3)); //no. of times in brackets
// console.log(username.startsWith("A")); //returns boolean value
// console.log(username.endsWith("A"));
// console.log(username.includes("h"));
// console.log(username.replaceAll("-", "_"));
// console.log(username.padStart(10 , "5")); // (required length , start-filler)
// console.log(username.padEnd(10 , "5")); // (required length , end-filler)
// console.log(username.slice(0,2)); //string slicing remember - ending index in exclusive
console.log(username.slice(0,username.indexOf(" ")));
