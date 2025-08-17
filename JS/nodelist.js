//nodelist - static collection of HTML elements
//         - dont automatically update with th DOM

let buttons = document.querySelectorAll(".mybuttons");

//foreach
buttons.forEach(button => {
    button.style.backgroundColor = "green";
    button.textContent += ".1";
});

buttons.forEach(button => {
    button.addEventListener("click", function() {
        alert(this.textContent);
    });
});

//add element
const newbutton = document.createElement("button");

newbutton.textContent = "Button 5";
newbutton.classList = "mybuttons";

document.body.appendChild(newbutton);

console.log(buttons); // only 4 buttons as button 5 does not get added to the nodelist directly - static collection

buttons = document.querySelectorAll(".mybuttons");
console.log(buttons); //updated the nodelist

//remove element

// buttons[4].remove();
// buttons = document.querySelectorAll(".mybuttons");
// console.log(buttons); //button 5 is removed from the nodelist & DOM

buttons.forEach(button => {
    button.addEventListener("click", function() {
        this.remove();
        console.log(buttons);
    });
});