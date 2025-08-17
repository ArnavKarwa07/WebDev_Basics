//elements selectors - used to target and manipulate elements in the DOM
//document.getElementById()         returns the element
//document.getElementByClassName()  returns a HTML collection
//document.getElementByTagName()    returns a HTML collection
//document.querySelector()          returns the element - 1st occurrence
//document.querySelectorAll()       returns a nodelist of elements

//DOM navigation

//.firstElementChild
// const element = document.getElementById('fruits');
// const firstElementChild = element.firstElementChild;
// firstElementChild.style.backgroundColor = "yellow";
// const ulElements = document.querySelectorAll('ul');
// ulElements.forEach(ulElements =>{
//     const firstElementChild = ulElements.firstElementChild;
//     firstElementChild.style.backgroundColor = "yellow";
// })

//.lastElementChild
// const ulElements = document.querySelectorAll('ul');
// ulElements.forEach(ulElements =>{
//     const lastElementChild = ulElements.lastElementChild;
//     lastElementChild.style.backgroundColor = "yellow";
// })

//.nextElementSibling // apple orange banana are siblings in this case // the uls fruits vegetables desserts are also siblings
// const element = document.getElementById('Apple');
// const nextElementSibling = element.nextElementSibling;
// nextElementSibling.style.backgroundColor = "red";

//.previousElementSibling
// const element = document.getElementById('desserts');
// const previousElementSibling = element.previousElementSibling;
// previousElementSibling.style.backgroundColor = "red";

//.parentElement
// const element = document.getElementById('Cake');
// const parent = element.parentElement;
// parent.style.backgroundColor = "lightgreen";

//.children
const element = document.getElementById("vegetables");
const children = element.children;
// children.style.backgroundColor = "lightblue"; //doesnt work because it returns a html collection
Array.from(children).forEach((child) => {
  child.style.backgroundColor = "lightblue";
});
children[1].style.backgroundColor = "blue"; // children can be accessed by indexes
