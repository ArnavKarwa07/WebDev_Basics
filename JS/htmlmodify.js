//Create element
const newh1 = document.createElement("h1"); //(type of element)
//Add attributes and properties
newh1.textContent = "Adding attributes and properties";
newh1.id = "myh1";
newh1.style.textAlign = "center";
//Append element to DOM
// document.body.append(newh1); //at the end
// document.body.prepend(newh1); //at the start
// document.getElementById("box1").append(newh1);
const box2 = document.getElementById("box2");
document.body.insertBefore(newh1, box2); //(new element, current element)
//Remove element
document.body.removeChild(box5);