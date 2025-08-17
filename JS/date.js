
//Date(year, month, day, hour, minute, second, millisecond)
//const date = new Date(); //current date
// const date = new Date(2006,0,19,9,30,23);
// const date = new Date("2006-01-19T9:30:23Z"); //string format
const date = new Date(1000); //time in milliseconds since epic (Jan 01 1970 by default)
console.log(date);
console.log(date.getFullYear(), date.getMonth(), date.getDate(), date.getDay(), date.getHours(), date.getMinutes());
//set inplace of get to set the date

//setTimeout(callback,delay);