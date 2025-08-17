//Window prompt

// let username;

// username = window.prompt("Enter username");

// console.log(username);


//HTML textbox

let username;
document.getElementById("mySubmit").onclick = function () {
  username = document.getElementById("mytext").value;
  document.getElementById("name").textContent = `hello ${username}`;
};
