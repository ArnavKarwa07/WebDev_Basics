const minimum = 1;
const maximum = 100;
const answer = Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;

let attempts = 0;
let guess;
let running = true;

while (running) {
  guess = window.prompt(`Guess a number between ${minimum} and ${maximum}`);
  guess = Number(guess);
  if (isNaN(guess)) {
    alert("Invalid input. Please enter a number.");
    continue;
  } else if (guess < minimum || guess > maximum) {
    alert(`Please enter a number between ${minimum} and ${maximum}.`);
    continue;
  } else {
    attempts++;
    if (guess < answer) {
      alert("Too low! Try again.");
    } else if (guess > answer) {
      alert("Too high! Try again.");
    } else {
      alert(
        `Congratulations! The answer was ${answer}.
        You guessed the correct number in ${attempts} attempts.`
      );
      running = false;
    }
  }
}
