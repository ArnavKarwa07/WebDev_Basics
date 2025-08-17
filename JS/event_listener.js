//eventListener - Listens for specific events to make web pages interactive
//.addEventListener(event, callback/function/arrow function);

const mybox = document.getElementById("mybox");
const mybutton = document.getElementById("mybutton");

function changeColor(event) {
  event.target.style.backgroundColor = "red";
  event.target.textContent = "Clicked";
}
mybox.addEventListener("click", (event) => {
  event.target.style.backgroundColor = "red";
  event.target.textContent = "Clicked";
});

mybox.addEventListener("mouseover", (event) => {
  event.target.style.backgroundColor = "yellow";
  event.target.textContent = "Hovering";
});

mybox.addEventListener("mouseout", (event) => {
  event.target.style.backgroundColor = "lightgreen";
  event.target.textContent = "Click Me";
});

mybutton.addEventListener("click", (event) => {
  mybox.style.backgroundColor = "red";
  mybox.textContent = "Clicked";
});

mybutton.addEventListener("mouseover", (event) => {
  mybox.style.backgroundColor = "yellow";
  mybox.textContent = "Hovering";
});

mybutton.addEventListener("mouseout", (event) => {
  mybox.style.backgroundColor = "lightgreen";
  mybox.textContent = "Click Me";
});

const box = document.getElementById("box");
const movedistance = 10;

document.addEventListener("keydown", (event) => {
  box.textContent = "❤️";
  box.style.backgroundColor = "gold";
});
document.addEventListener("keyup", (event) => {
  box.textContent = "😂";
  box.style.backgroundColor = "aqua";
});

let x = 0;
let y = 0;
document.addEventListener("keydown", (event) => {
  if (event.key.startsWith("Arrow")) {
    event.preventDefault(); // prevent default scrolling

    switch (event.key) {
      case "ArrowUp":
        y -= movedistance;
        break;
      case "ArrowDown":
        y += movedistance;
        break;
      case "ArrowLeft":
        x -= movedistance;
        break;
      case "ArrowRight":
        x += movedistance;
        break;
    }
    if (x < 0) {
      x = 0;
    }
    if (y < 0) {
      y = 0;
    }
    box.style.top = `${y}px`;
    box.style.left = `${x}px`;
  }
});

//visibility - hidden/visible - to hide or show element while reserving space
//display - none - to hide element without reserving space
