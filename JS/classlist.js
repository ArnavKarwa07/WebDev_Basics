//classlist
const mybutton = document.getElementById('mybutton');


mybutton.classList.add("enabled"); //add enabled class to the button

mybutton.classList.remove("enabled"); //remove enabled class from the button

mybutton.addEventListener("mouseover", event => {
    event.target.classList.toggle("hover");
});

mybutton.addEventListener("mouseout", event => {
    event.target.classList.toggle("hover");
});

//toggle - remove if present, add if absent

mybutton.classList.add("enabled");

mybutton.addEventListener("dblclick", event => {
    if(event.target.classList.contains("disabled")){
        event.target.textContent += " Disabled";
    }
    else{
    event.target.classList.replace("enabled", "disabled"); //replace(old,new)
    }
});