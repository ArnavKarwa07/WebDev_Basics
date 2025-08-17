function generatePassword(
  passwordlength,
  includeLowercase,
  includeUppercase,
  includeSymbols,
  includeNumbers
) {
  const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
  const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numberChars = "1234567890";
  const symbolChars = "!@#$%^&*()_+-=";

  let allowedChars = "";
  let password = "";

  allowedChars += includeLowercase ? lowercaseChars : "";
  allowedChars += includeUppercase ? uppercaseChars : "";
  allowedChars += includeSymbols ? symbolChars : "";
  allowedChars += includeNumbers ? numberChars : "";

  for (let i = 0; i < passwordlength; i++) {
    const randomIndex = Math.floor(Math.random() * allowedChars.length);
    password += allowedChars[randomIndex];
  }

  return password;
}

const passwordlength = 10;
const includeLowercase = true;
const includeUppercase = true;
const includeNumbers = true;
const includeSymbols = true;

const password = generatePassword(
  passwordlength,
  includeLowercase,
  includeUppercase,
  includeSymbols,
  includeNumbers
);

console.log(`Generated password: ${password}`);
