let string = "Rakoto";
let number = 6;
let boolean = true;
let undefinedVar; // Type undefined (non-défini, différent de null)

//console.log(typeof string, typeof number, typeof boolean, typeof undefinedVar);

// Tableaux
let array = [29, ["Jeanne", 10, false], 34];

//console.log(array[1][0][0]);

let array2 = [1, "raza", { toerana: "arivo" }, [4, 5]];

// console.log(array2[2].toerana);

let client = {
  nom: "Rakoto",
  age: 30,
  adresse: {
    rue: "123 rue de Paris",
    ville: "Paris",
    appartement: ["1A", "2B"],
  },
};
// console.log(client);
// console.log(client.adresse.appartement[1]);

client.adresse.codePostal = 75000;
// console.log(client);

let data = {
  client1: {
    nom: "Rakoto",
    age: 30,
    adresse: {
      rue: "123 rue de Paris",
      ville: "Paris",
      appartement: ["1A", "2B"],
    },
    technos: ["HTML", "CSS", "JavaScript"],
    admin: false,
  },
  client2: {
    nom: "Rabe",
    age: 42,
    adresse: {
      rue: "Andoharanofotsy",
      ville: "Antananarivo",
    },
    technos: ["JavaScript", "React", "Node.js"],
  },
  admin: true,
};

// console.log(data.client1);

//----------------------------
// Les structures de contrôle
//----------------------------

// if (data.client1.age < data.client2.age) {
//   console.log(data.client1.nom + " est plus jeune que " + data.client2.nom);
// }

// Opérateur ternaire
// let resultat = data.client1.admin ? "C'est un admin" : "Ce n'est pas un admin";
// console.log(resultat);

// if(valeur à tester) valeur si vrai
// if (true) console.log("C'est vrai");
// else if (false) console.log("C'est faux");
// if(valeur à tester)
//     valeur si vrai
// else
//     valeur si faux

//--------------------
// Méthodes de String
//--------------------

//--------------------
// Méthodes de Number
//--------------------

//---------------------
// Méthodes de Tableau
//---------------------

//------------------
// Méthodes d'Objet
//------------------

//-------
// Dates
//-------

//** Date classique */
let date = new Date();
// console.log(date);

//** secondes écoulé depuis 1 Janv 1970 */
let timestamp = Date.parse(date);
// console.log(timestamp);

//** IsoString : norme (convention) */
let isoString = date.toISOString();
// console.log(isoString);

//** Se dépatouiller por obtenir une date lisible */
function dateParser(chaineAFormater) {
  let newDate = new Date(chaineAFormater).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "short",
    day: "numeric",
    // hour: "2-digit",
    // minute: "numeric",
  });
  return newDate;
}

//** N'importe quel format de date en paramètre */
// console.log(dateParser(date));
// console.log(dateParser(timestamp));
// console.log(dateParser(isoString));

//------------------
// Le Destructuring
//------------------

let objet = {
  destVar: ["Element 1", "Element 2"],
};

//** Pour créer un raccourci et ne pas avoir à
//   réecrire les choses à chaque fois */
const { destVar } = objet;
//** C'est comme dire : const destVar = objet.destVar; */

// console.log(objet.destVar);
// console.log(destVar);

let array1 = [24, 55, 72];

let [x, y, z] = array1;
// console.log(x);
// console.log(y);
// console.log(z);

/* // Ma version
const isoDestructuring = (chaineAFormater) => {
  let newDate = chaineAFormater.split("T");
  let dateFr = newDate[0].split("-");
  let [annee, mois, jour] = dateFr;
  return `${jour} - ${mois} - ${annee}`;
};

console.log(isoDestructuring(isoString));
*/

const isoDateDestructuring = (chaineAFormater) => {
  let newDate = chaineAFormater.split("T")[0];
  //Destructuring, let optionnel mais recommandé
  let [y, m, d] = newDate.split("-");
  return [d, m, y].join("/");
};

// console.log(isoDateDestructuring(isoString));

//--------------
// Les Datasets
//--------------
//** Données qu'on peut mettre en tant qu'attributs dans des balises HTML, permet donc de mieux cibler une balise
// Dans HTML, rajouter l'attribut : data-... = "..." (modifiable au choix).
// Puis dans JS : */

const h3js = document.getElementById("javascript");
// console.log(h3js.dataset); // Pour se récup la dataset de cette balise

const h3 = document.querySelectorAll("h3"); // Récup toutes les balises h3 du DOM

// h3.forEach((baliseH3) => console.log(baliseH3.dataset.level));

//--------------
// Les Regex
//--------------

//** Pour tester la validité d'une chaine, on les met entre deux slashs /.../ */

let mail = "santa_herizo2.0@gmail.com";
// console.log(mail);
// console.log(mail.search(/an/)); // Pas très utilisé Retourne 0 si trouvé, -1 si non
// console.log(mail.replace(/santaherizo/, "sanzouh"));

//** i : pour dire que c'est insensible à la casse : case non sensitive */
// console.log(mail.match(/HErizo/i)); // Renvoie null si non trouvé, sinon un tableau (true)
// console.log(mail.match(/[lqe]/)); // cherche la presence de l'une des lettres
// console.log(mail.match(/[12]/));
// console.log(mail.match(/\d/)); // check s'il y a au moins un chiffre
// console.log(mail.match(/[a-z]/)); // au moins une lettre, retourne true dès le premier trouvé

//** tester la validité d'un mail */
//** structure : []@[].[] ex : santaherizo@gmail.com
// ^ : marque le début de la chaine
// \w : mot : chiffre ou lettre ou nombre et underscore,
// + : un ou plusieurs des caractères précédents
// @ : contient obligatoirement un @
// \. : il faut qu'il y ai un point et le . doit être échappé avec \ sinon il signifierait n'importe quel caractère
// [a-z] : uniquement des lettres entre a et z
// {2, 4] : longueur entre 2 et 4
//  $ : fin de la phrase
// i : insensible à la casse */
// console.log(mail.match(/^[\w.-]+@[\w-]+\.[a-z]{2,4}$/i));

let separator = 255255255000;

// Tous les 3 élem, tu vas me faire une séparation
console.log(separator.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "."));
