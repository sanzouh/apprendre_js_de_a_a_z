// ** Les sélecteurs **
/* document.querySelector("h4").style.backgroundColor = "green"; */

// ** Click event **
const quizContainer = document.querySelector(".click-event");
const btn1 = document.querySelector("#btn-1");
/* Même rôle que querySelector mais légèrement plus performant -> plus besoin de spécifier le #*/
const btn2 = document.getElementById("btn-2");
const answer = document.querySelector("p");

const btn2Action = () => {
  answer.classList.toggle("show-answer");
  answer.style.backgroundColor = "#960502";
};

/* Dès que l'événement se déclenche, la fonction en 2ème paramètre est executée*/
quizContainer.addEventListener("click", () => {
  quizContainer.classList.toggle("quiz-clicked");
});

btn1.addEventListener("click", () => {
  answer.classList.toggle("show-answer");
  answer.style.backgroundColor = "green";
});

btn2.addEventListener("click", btn2Action);

//--------------------------------------------------------------

// ** Mouse events **
const mouseMove = document.querySelector(".mousemove");

/* L'objet window est encore plus haut que l'objet document du DOM, il représente la fenêtre */
/* À chaque fois que l'événement est appelé, on peut se récupérer l'événement en paramètre correspondant à e pour event. Il contient une panoplie d'informations (la position de la souris, l'heure de l'action, ...) */
window.addEventListener("mousemove", (e) => {
  mouseMove.style.left = `${e.pageX}px`;
  mouseMove.style.top = e.pageY + "px";
});

document.addEventListener("mousedown", () => {
  mouseMove.style.boxShadow = "0px 0px 20px orange";
  mouseMove.style.transform = "scale(2) translate(-25%, -25%)";
  /*Pour qu'il soit plus gros, sans oublier de rappeler l'anciène valeure translate qui risquerait d'être ecrasée*/
});
document.addEventListener("mouseup", () => {
  mouseMove.style.boxShadow = "0px 0px 0px #000";
  mouseMove.style.transform = "scale(1) translate(-50%, -50%)";
});

quizContainer.addEventListener("mouseenter", function () {
  quizContainer.style.backgroundColor = "rgba(0, 0, 10, 0.6)";
});
// mouseleave bug parfois, mouseout recommandé
quizContainer.addEventListener("mouseout", function () {
  quizContainer.style.backgroundColor = "rgba(0, 0, 10, 1)";
});

answer.addEventListener("mouseover", () => {
  answer.style.transform = "rotate(2deg)";
});

//--------------------------------------------------------------

// ** KeyPress event **
const keyPressContainer = document.querySelector(".keypress");
const key = document.getElementById("key");

const ring = (key) => {
  const audio = new Audio();
  audio.src = key + ".mp3";
  audio.play();
};

document.addEventListener("keypress", function (e) {
  key.textContent = e.key; // Injecter du texte dans HTML
  if (e.key === "G") {
    keyPressContainer.style.boxShadow = "0px 0px 10px #ee1F00";
  } else if (e.key === "g") {
    keyPressContainer.style.boxShadow = "0px 0px 10px #d8f377";
  } else {
    keyPressContainer.style.boxShadow = "0px 0px 10px #1b094d";
  }

  if (e.key === "z") ring(e.key);
});

//--------------------------------------------------------------

// ** Scroll event **
const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 120) {
    nav.style.top = 0;
  } else {
    nav.style.top = "-50px";
  }
});

//--------------------------------------------------------------

// ** Form events **
const inputNom = document.querySelector(
  'input[placeholder="Entrez votre nom"]'
);
const selectLangage = document.querySelector("select");
const form = document.querySelector("form");

let pseudo = "";
let langage = "";

inputNom.addEventListener("input", (e) => {
  pseudo = e.target.value;
  console.log(pseudo);
});

selectLangage.addEventListener("input", (e) => {
  langage = e.target.value;
});

form.addEventListener("submit", function (e) {
  e.preventDefault();
  // Pas besoin de déclarer de variables pour les checkbox, juste pointer l'id
  if (cgv.checked) {
    document.querySelector(
      "form > div"
    ).innerHTML = `<h3>Pseudo : ${pseudo}</h3><h4>Langage préféré : ${langage}</h4>`;
  } else {
    alert("Vueillez accepter les CGV.");
  }
});

//--------------------------------------------------------------

/* Se déclenche une fois que toute la page a été chargée */
// ** Load event
window.addEventListener("load", () => {
  console.log("Document chargé !!");
});

//--------------------------------------------------------------

// ** Boucle foreach **
/* Pour sélectionner tous les éléments ayant la même classe */
//const boxes = document.getElementsByClassName("box"); //Génère des problèmes
// Alternative à getElementsByClassName
const boxes = document.querySelectorAll(".box");

boxes.forEach((box) => {
  box.addEventListener(
    "click",
    (e) => (e.target.style.trFansform = "scale(0.8)")
  );
});

//--------------------------------------------------------------

// ** addEventListener() Vs on...() (non recommandé) **
/* onclick, onscroll, onmousemove, ... : 
Ne permet pas d'adosser plusieurs événements à un même élément
Peut être injecté directement dans le HTML (déconseillé)
Supporté par les très vieux navigateurs */

/*document.body.onclick = function () {
  console.log("Click !!");
};*/

/* addEventListener : 
Permet d'adosser plusieurs événements à un même élément */

// Bubbling : l'eventListener est paramétré en mode Bubbling par défaut (se déclenche en remontant dans l'arbre des événements), 3ème paramètre : false.
document.body.addEventListener("click", () => console.log("click 1"), false);

// Usecapture : se déclenche avant tous les autres événements(en descendant dans l'arbre des événements), 3ème paramètre : true.
document.body.addEventListener("click", () => console.log("click 2"), true);

//--------------------------------------------------------------

// ** Méthodes pour mieux gérer les événements **

// stopPropagation()
/* quizContainer.addEventListener("click", function (e) {
  alert("Test quizContainer !!");
  e.stopPropagation(); // Pour éviter qu'un événement en déclenche un autre.
}); */

// removeEventListener()

//--------------------------------------------------------------

// ** BOM (Browser Object Model : au dessus de tout, contient l'objet window), mais on n'a pas besoin de spécifier window.qlqchose pour les objets issus de window **
/* console.log(window.innerHeight);
console.log(window.scrollY); */
/* window.open("./index.html", "Cours JS", "height=600, width=800");
window.close(); */

// Evénements adossés à window
// alert
//window.alert("Bonjour");

// confirm
btn2.addEventListener("click", () => {
  confirm("Voulez-vous vraiment vous tromper ?");
});

// prompt
let response;
btn1.addEventListener("click", () => {
  response = prompt("Entrez votre nom");
  quizContainer.innerHTML += "<h3>Bravo " + response + "</h3>";
});

// Déclencher des sequences d'instruction à rebours
setTimeout(() => {
  keyPressContainer.style.borderRadius = "300px";
}, 3000 /* Temps en ms avant le déclenchement*/);

// Déclencher des sequences d'instruction par intervalle
let interval = setInterval(() => {
  document.body.innerHTML += `
  <div class="box">
    <h2>Nouvelle boîte !!</h2>
  </div>`;
}, 200000);

// Pour arrêter l'intervalle en cliquant sur le body
document.body.addEventListener("click", function (e) {
  //console.log(e.target); // Pour savoir où on clique
  e.target.remove(); // Pour enlever l'élément cliqué du DOM
  clearInterval(interval);
});

// L'objet location (le lien de la page dans laquelle on se trouve)
/* console.log(location.href);
console.log(location.host);
console.log(location.pathname);
console.log(location.search); */
//location.replace("http://lequipe.fr"); // Rediriger vers un autre lien
/* window.onload = () => {
  location.href = "http://youtube.com";
}; */

// navigator
console.log(navigator.userAgent);

// Connaitre la position avec vanilla JS (JS pur)
// lien : https://developer.mozilla.org/fr/docs/Web/API/Geolocation/getCurrentPosition

/* var options = {
  enableHighAccuracy: true,
  timeout: 5000,
  maximumAge: 0,
};

function success(pos) {
  var crd = pos.coords;

  console.log("Votre position actuelle est :");
  console.log(`Latitude : ${crd.latitude}`);
  console.log(`Longitude : ${crd.longitude}`);
  console.log(`La précision est de ${crd.accuracy} mètres.`);
}

function error(err) {
  console.warn(`ERREUR (${err.code}): ${err.message}`);
}

navigator.geolocation.getCurrentPosition(success, error, options); */

/* console.log(history); // history (consulter l'historique de navigation)

window.history.back(); // Pour revenir sur la page prédédente
history.go(-2); // Pour revenir en arrière sur une page spécifique */

//--------------------------------------------------------------

// ** setProperty (quand on ne peut pas sélectionner l'élément ex: nav::after), on utilise des variables CSS et se les récupérer, y injecter des choses en JS **
window.addEventListener("mousemove", (e) => {
  nav.style.setProperty("--x", e.layerX + "px");
  nav.style.setProperty("--y", e.layerY + "px");
});
