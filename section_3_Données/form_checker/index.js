/* 
const pseudoChecker = (value) => {
  const pseudoContainer = document.querySelector(".pseudo-container");
  const span = document.querySelector(".pseudo-container > span");

  if ((value.length > 0 && value.length < 3) || value.length > 20) {
    span.textContent = "Le pseudo doit être compris entre 3 et 20 caractères ";
    pseudoContainer.classList.add("error");
  } else if (!value.match(/^[a-zA-Z0-9_.-]*$/)) {
    span.textContent =
      "Le pseudo ne doit pas comporter de caractères spéciaux ";
    pseudoContainer.classList.add("error");
  } else {
    pseudoContainer.classList.remove("error");
    span.textContent = "";
  }
};
*/

/*if (value.length > 0) {
    progressBar.style.visibility = "visible";
  }
  if (value.length < 4) {
    progressBarFill.style.width = "10%";
    progressBarFill.style.backgroundColor = "red";
  }
  if (value.length > 4) {
    progressBarFill.style.width = "33%";
    progressBarFill.style.backgroundColor = "red";
  }
  if (value.length > 7) {
    progressBarFill.style.width = "67%";
    progressBarFill.style.backgroundColor = "blue";
  }
  if (value.length > 10) {
    progressBarFill.style.width = "100%";
    progressBarFill.style.backgroundColor = "green";
  }*/

//** Regex de la vidéo mais ne fonctionne pas :
// /^(?=.*?[A-Z])(?=(.*[a-z]){1,})(?=(.*[\d]){1,})(?=(.*[\W]){1,})(?!.*\s).{8,}$/; */

const form = document.querySelector(".form-container");

const inputs = document.querySelectorAll(
  'input[type="text"], input[type="email"], input[type="password"]'
);

let pseudo, email, password, confirmPass;

const errorDisplay = (tag, message, valid) => {
  const container = document.querySelector("." + tag + "-container");
  const span = document.querySelector("." + tag + "-container > span");

  if (!valid) {
    span.textContent = message;
    container.classList.add("error");
  } else {
    span.textContent = "";
    container.classList.remove("error");
  }
};

const pseudoChecker = (value) => {
  if ((value.length > 0 && value.length < 3) || value.length > 20) {
    errorDisplay(
      "pseudo",
      "Le pseudo doit être compris entre 3 et 20 caractères",
      false
    ); // le false est optionnel car false par défaut
    pseudo = null;
  } else if (!value.match(/^[a-zA-Z0-9_.-]*$/)) {
    errorDisplay(
      "pseudo",
      "Le pseudo ne doit pas comporter de caractères spéciaux",
      false
    );
    pseudo = null;
  } else {
    errorDisplay("pseudo", "", true);
    pseudo = value;
  }
};

const emailChecker = (value) => {
  if (!value.match(/^[\w.-]+@[\w-]+\.[a-z]{2,4}$/i)) {
    errorDisplay("email", "email invalide");
    email = null; // Pour réinitialiser sa valeur dans le cas où il a déjà rempli les conditions et donc incrémenté avant d'être non valide
  } else {
    errorDisplay("email", "", true);
    email = value;
  }
};

const progressBarEvolution = (width, color, visibility) => {
  const progressBar = document.getElementById("progress-bar");
  const progressBarFill = document.getElementById("progress-bar-fill");

  if (!visibility) {
    progressBar.style.visibility = "visible";
  } else {
    progressBar.style.visibility = "hidden";
  }
  progressBarFill.style.width = width;
  progressBarFill.style.backgroundColor = color;
};

const passwordChecker = (value) => {
  //** Explications
  // (?=.*[A-Z]) → au moins une majuscule
  //  (?=.*[a-z]) → au moins une minuscule
  // (?=.*\d) → au moins un chiffre
  // (?=.*\W) → au moins un caractère spécial (non mot)
  // (?!.*\s) → pas d’espace
  // .{8,} → au moins 8 caractères */

  // Regex pour s'assurer que le mdp fonctionne
  if (!value.match(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*\W)(?!.*\s).{8,}$/)) {
    errorDisplay(
      "password",
      "Un minimum de 8 caractères, une majuscule, un chiffre et un caractère spécial"
    );
    progressBarEvolution("33%", "red");
    password = null;
  } else if (value.length < 12) {
    errorDisplay("password", "", true);
    progressBarEvolution("67%", "blue");
    password = value;
  } else {
    errorDisplay("password", "", true);
    progressBarEvolution("100%", "green");
    password = value;
  }

  if (confirmPass) confirmChecker("");
};

const confirmChecker = (value) => {
  if (value !== password) {
    errorDisplay("confirm", "Les mots de passe ne correspondent pas");
    confirmPass = false;
  } else {
    errorDisplay("confirm", "", true);
    confirmPass = true;
  }
};

inputs.forEach((input) => {
  input.addEventListener("input", function (e) {
    switch (e.target.id) {
      case "pseudo":
        pseudoChecker(e.target.value);
        break;
      case "email":
        emailChecker(e.target.value);
        break;
      case "password":
        passwordChecker(e.target.value);
        break;
      case "confirm-password":
        confirmChecker(e.target.value);
        break;
      default:
        null;
    }
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (pseudo && email && password && confirmPass) {
    let data = {
      pseudo, // Syntaxe moderne JS ES6 : équivalent à pseudo: pseudo,
      email,
      password,
    };
    console.log(data);

    inputs.forEach((input) => {
      input.value = "";
    });
    progressBarEvolution("0%", "red", true);

    pseudo = null;
    email = null;
    password = null;
    confirmPass = null;

    alert("Inscription validée !");
  } else {
    alert("Veuillez remplir les champs correctement");
  }
});
