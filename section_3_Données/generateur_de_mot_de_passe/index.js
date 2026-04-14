const lower = "azertyuiopqsdfghjklmwxcvbn";
const upper = lower.toUpperCase();
const numbers = "0123456789";
const numbersCheckbox = document.getElementById("numbers");
const symbols = "!@#$%^&*()_+[]{}|;:,.<>?";
const symbolsCheckbox = document.getElementById("symbols");

const passwordOutput = document.getElementById("password-output");
const passwordLength = document.getElementById("password-length");

const generatePassword = () => {
  let data = [];
  let password = "";
  if (lowercase.checked) data.push(...lower);
  if (uppercase.checked) data.push(...upper);
  if (numbersCheckbox.checked) data.push(...numbers);
  if (symbolsCheckbox.checked) data.push(...symbols);

  if (data.length == 0) {
    alert("Veuillez cocher une case");
    return "";
  }
  for (i = 0; i < passwordLength.value; i++) {
    password += data[Math.floor(Math.random() * data.length)];
  }

  return password;
};

generateButton.addEventListener("click", () => {
  passwordOutput.value = generatePassword();
});

copyButton.addEventListener("click", () => {
  //**Copie-coller */
  passwordOutput.select();
  navigator.clipboard.writeText(passwordOutput.value);
  //** Ancienne méthode pour copier mais Deprecated */
  //document.execCommand("copy");

  //**Méthode asynchrone donc retourne un objet promesse */
  navigator.clipboard
    .readText()
    .then((text) => {
      console.log("Texte dans le presse-papier: " + text);
    })
    .catch((err) => {
      console.log("Erreur: " + err);
    });
  console.log("copié !");

  //   if (passwordOutput != "") {
  //     setTimeout((generateButton.textContent = "Copié !"), 2000);
  //   }
});
