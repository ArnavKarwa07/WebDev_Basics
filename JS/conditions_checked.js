let age = 18;

if (age >= 18) {
  console.log("You are an adult");
} else {
  console.log("You are not an adult");
}

const cb = document.getElementById("cb");
const visa = document.getElementById("visa");
const mastercard = document.getElementById("mastercard");
const upi = document.getElementById("upi");
const submitBtn = document.getElementById("submitBtn");
const cbresult = document.getElementById("cbresult");
const paymethodresult = document.getElementById("paymethodresult");

submitBtn.onclick = function () {
  if (cb.checked) {
    cbresult.textContent = "Label checked";
  } else {
    cbresult.textContent = "Label not checked";
  }

  if (visa.checked) {
    paymethodresult.textContent = "Visa checked";
  } else if (mastercard.checked) {
    paymethodresult.textContent = "Mastercard checked";
  } else if (upi.checked) {
    paymethodresult.textContent = "UPI checked";
  } else {
    paymethodresult.textContent = "no payment method checked ";
  }
};

let day = 1;
switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  case 5:
    console.log("Friday");
    break;
  case 6:
    console.log("Saturday");
    break;
  case 7:
    console.log("Sunday");
    break;
  default:
    console.log("Invalid day");
  break;
}
