//while

// let username = "";

// while(username === "" || username === null){
//     username = window.prompt("Enter your username");
// }
// console.log(username);

//do while

// let username;

// do {
//     username = window.prompt("Enter your username");
// } 
// while(username === "" || username === null);

// console.log(username);

// for
// for (let i = 1; i <= 20; i++) {
//     if(i == 13){
//         continue; //skip iteration
//         // break; //end loop
//     } 
//     else{
//     console.log(i);
//     }
// }

//foreach

const numbers = [1, 2, 3, 4, 5];
function display(element){
    console.log(element);
}

function double(element,index,array){
    array[index] = element*2;
}

function triple(element,index,array){
    array[index] = element*3;
}
// numbers.forEach(double);
// numbers.forEach(triple);
numbers.forEach(display);