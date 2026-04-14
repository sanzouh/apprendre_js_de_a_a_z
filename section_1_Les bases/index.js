// alert('Depuis un fichier index.js');
/* Commenter 
plusieurs
lignes */

// ** Les variables **
// Kamel Case
//let maVariable = true;
// var : vieux JS
var unTexte = "voici un texte";

// const : constante (qui ne changera jamais)
const prenom = "Justine";

// let : la variable peut évoluer
let unChiffre = 24;
unChiffre = 22;

let uneChaine = "Pour démontrer la concaténation";
let uneAutreChaine = "À rajouter au précédent.";

// Concaténation avec guillemets Alt Gr+7
let concatenation = `les chaine précédentes : ${uneChaine}. ${uneAutreChaine}`;

//---------------------------------------------

// ** Types de données **
let array = [10, "Frank", true, "H"];

// Objets : association clé-valeur
let object = {
  ville: "Tanà",
  age: 22,
  prenom: "Santa",
};

//---------------------------------------------

// ** Les opérateurs **
// puissance
//console.log(4 ** 5);

//---------------------------------------------

// ** Opérateurs d'affectation **
let total = 0;

total = total + 10;
total--;
total /= 5;
total **= 5;

//---------------------------------------------

// ** Structures de contrôle **
let x = 6;
let y = 4;

//x < y ? console.log("X < Y") : console.log("X > Y");

// On teste si la variable est "true" x === true
if (!x) {
  alert("X n'existe pas !");
}

// === teste l'égalité en type et valeur
// == teste l'égalité de valeurs sans prendre en compte les types
/*if (x === y) {
  console.log("X et Y sont égaux");
} else {
  console.log("X et Y ne sont pas égaux");
}*/

//---------------------------------------------

// ** Les fonctions **
// Fonction classique (à l'ancienne) mais se fait toujours
function faireQuelqueChose() {
  // suite d'instructions;
}

// Fonction flêchée (JavaScript plus moderne)
// La syntaxe => s'agit obligatoirement d'une fonction
const addition = (a, b) => {
  console.log(a + b);
};
//addition(254, 99);

// ** La portée (scope) des variables **
function add2() {
  let num = 3;
  console.log(num + 2);
}

console.log(num);
