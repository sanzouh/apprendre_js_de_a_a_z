"use strict";
//----------
// CANVAS
//----------
// Bcp de potentiel, peut faire des annimations complexes comme le jeu flappy bird

/*function draw() {
  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "rgba(200, 0, 0, 0.5";
  ctx.fillRect(50, 50, 50, 150); // position sur l'axe des x (50px), y (50px), largeur 50px, hauteur 150px

  ctx.fillStyle = "rgba(10, 25, 255, 0.5";
  ctx.fillRect(100, 30, 100, 50);

  ctx.fillStyle = "rgba(100, 100, 200, 0.5";
  ctx.fillRect(10, 25, 100, 100);
  ctx.clearRect(35, 25, 40, 40); // Crée un creux où aucun rectangle ne peux se matérialiser

  ctx.strokeRect(125, 75, 50, 50); // réctangle creux avec juste des bordures

  ctx.fillStyle = "rgba(200, 100, 200, 0.8";
  ctx.beginPath(); // J'aimerais démarrer une forme géométrique
  ctx.moveTo(180, 150); // positionnement de l'elem
  ctx.lineTo(100, 75); // à cette position, fais moi une ligne de ... sur ...
  ctx.lineTo(100, 150); // et une ligne de...
  ctx.fill(); // Ajoute tout
}

window.addEventListener("load", draw);*/ // Bonne pratique: tout mettre dans une fonc et on se la joue qd la page est chargée

//-------------
// TRY / CATCH
//-------------

try {
  maFonction();
} catch (err) {
  // console.log(err);
}

function isValidJSON(txt) {
  try {
    JSON.parse(txt);
    return true;
  } catch {
    return false;
  }
}
// console.log(isValidJSON());

//** finally */
try {
  // test un bloc de code
  mafonction();
  // isValidJSON(25);
} catch (err) {
  // console.log(err);
} finally {
  // console.log("On est arrivé au bout !"); // Quoi qu'il arrive, tu fais ça
}

//** Throw => On lance explicitement l'exception qu'on peut attraper avec catch */
// Permet de personnaliser le message d'erreur
function isNumber(nb) {
  if (isNaN(nb)) {
    // isNan(): ne teste pas le type donc isNan("2") est true
    throw "Is not a number !"; // Arrête toute l'exécution du code et envoie ds la console l'erreur
  } else {
    console.log("C'est un nombre");
  }
}
try {
  isNumber("Hello");
} catch (error) {
  // console.log("Erreur: " + error);
}

//-------------
// Strict mode
//-------------
// Pr utiliser la syntaxe moderne et être plus strict au niveau de la syntaxe ds un js très permissif et m-à-j constantes pr limiter le bordel et plus cadré
//ex : declaration de variable sans type non tolérée
// voiture = "toyota";
// console.log(voiture);

//-----------------
// Import / Export (voir rubrique test-js)
//-----------------

// Utilisation d'un bundler requise (ici parcel)
// Ajout de "start": "parcel index.html" pour parcel prenne notre index.html comme le fichier maître de notre projet et tout compiler autour de lui
// Alternatives: Vite, Webpack, Rollup, Gulp (pas vrmt un bundler)

//-------
// Tests (voir test-js)
//-------

// Outil principalde test en JS: Jest
// Liste la dépendance dans : package.json
// --save-dev: spécifie que la dépendance est requise uniquement en phase de dev et pas en prod
// Création du fichier add.test.js
// Ds package.json, si dans "test": "jest --coverage": generation d'un rapport des tests
// Ds le cas d'une fonction non testée ds un fichier écouté par un test, le rapport l'indiquera clairement

//---------------
// Cache Storage
//---------------

// Permet de mettre des choses en cache via une Service workers
// Permet mettre en memoire ds le navig de l'user des choses déjà prétéléchargées (les fonts) pr ne pas avoir à les retélécharger lors de la prochaine visite de l'user et ainsi améliorer les perfs.

//----------------
// Les librairies
//----------------

// Permet de reprendre du code réutilisable et ne plus recoder de 0
// Carousel: Swiper.js
// Paralax: GreenSock, effets d'apparition, ...
// 3D: Three.js
//...
