// Tout élément du DOM (balises HTML) est un objet (en JS): Document Object Model
// que ça soit : les arrays, les objets, les document.body, les éléments null

const obj = {
  //index: value
  pseudo: "Santa",
  ville: "Tanà",
  admin: false,

  //** Méthode d'objet : pas besoin de déclarer avec function mais mauvaise pratique*/
  //** this : fait référence à l'objet courant */
  /*direBonjour() {
    console.log("Bonjour, je suis " + this.pseudo);
  },*/

  //** Bonne pratique */
  direBonjour: function () {
    // console.log("Bonjour, je suis " + this.pseudo);
  },
};

//** Ajouter : 2 méthodes  */
obj.age = 24;
obj["nationalite"] = "mlg";

//** Modifier */
obj.pseudo = "Atnas";
obj["admin"] = true;

//** Supprimer */
delete obj.ville;
// console.log(obj);

//** Checker si une propriété existe, renvoie un bool */
// console.log("pseudo" in obj);
// console.log("pseudo" in obj);

//** Parcours d'un objet */
for (const key in obj) {
  // for(let i = ...) est plus favorable aux tab
  //   console.log(key + ": " + obj[key]);
}

// console.log(obj.direBonjour());

//--------------------------------
// Méthodes natives des obj en JS
//--------------------------------

//** Obtenir les clés (indexs) */
const keys = Object.keys(obj);
// console.log(keys);

//** Obtenir les values */
const values = Object.values(obj);
// console.log(values);

// tous les (Clé + valeur) de l'obj dans un tab de +eurs elems
const nestedArray = Object.entries(obj);
// console.log(nestedArray);

const obj2 = {
  taille: "1m70",
  poid: "65kg",
  pseudo: "Herizo",
};

//** Fusionner objets: en cas de conflit (même propriété ds les deux objs), celui déclaré en dernier l'emporte */
const fusion = Object.assign({}, obj, obj2);
// console.log(fusion);

//** Empêcher toute modif dans l'objet */
const newObj = Object.freeze(obj);

//** Empêche ajouts nvlles val mais permet modifs */
const newObj2 = Object.seal(obj);
newObj2.pseudo = "SH";
// console.log(newObj2);

//------------------------------------
// Construire des objets (4 méthodes)
//------------------------------------

// 1 - Fonction constructeur (sert à constr des obj) : comme une fonc mais 1ère lettre en maj, donct en qlq sorte c'est un obj
// Syntaxe : tjr this.qlqChose = ...
function User(pseudo, ville) {
  this.pseudo = pseudo;
  this.ville = ville;

  this.getCity = function () {
    return this.pseudo + " habite à " + this.ville;
  };
}

const user1 = new User("James", "Toronto");
const user2 = new User("Rangory", "Betroka");
// console.log(user1, user2);
// console.log(user1.getCity());

// 2 - Factory functions : similaire à function constructeur sauf au niv de la syntaxe : on retourne direct

function User3(pseudo, ville) {
  return {
    pseudo,
    ville, // En JS, équivaut à pseudo: pseudo, ville:ville (implicite)
  };
}
const user4 = User3("Rambo", "U.S");
// console.log(user4); // Syntaxe plus concise : pas besoin de this ni de new

// 3 - Les classes (class) : depuis ES6

class Utilisateur {
  constructor(pseudo, ville) {
    this.pseudo = pseudo;
    this.ville = ville;
  }
  // METHODES
  sayMyName = function () {
    console.log("Bonjour, je suis " + this.pseudo);
  };
}
const user5 = new Utilisateur("Bigjee", "67ha Sud");

// En POO n'utilisez pas les fonc fléchées, piégeux
// Car elles perdent leur contexte (l'endroit où elles sont), la notion de Scope(portée) et ne savent donc pas où chercher quand on fait this. (à quoi ça fait référence)

//prototype : lieu commun à toutes les instances de l'obj, on y a accès aux meths communes pour éviter les redondances à chaque instance
// Utilisteur.prototype équivaut à user5.__proto__ (c'est la perspective qui change, l'un au niv de la classe, l'autre de l'instance)

// Tous les objets en JS héritent de l'objet Object
// Les fonctions ont aussi leurs prototypes car elles sont aussi des objets en JS (Function.prototype)

// Fonc sayCity rajouté directement au prototype de l'objet Utilisateur et non dans la classe Utilisateur
Utilisateur.prototype.sayCity = function () {
  console.log("J'habite à " + this.ville);
};

// console.log(user5.sayCity());

// Les arrays aussi ont leur prototype qui contient toutes les meths embarquées/dispos à tous les arrays
let array = [1, 3, 2];
// let array2 = array.filter((numb) => numb < 3);
// console.log(array2);

//** Autre moyen d'ajouter +eurs meths au prototype */
// En concaténant l'obj passé en param à l'objet prototype de Utilisateur
Object.assign(Utilisateur.prototype, {
  maMethode1() {
    // Ma Méthode
  },
  matchMedia2() {
    // Ma Méthode
  },
  //...
});

// FONCTIONS DECLAREES DANS LE PROTOTYPE 30% PLUS PERFORMANTES

//-----------
// Heritage
//-----------

class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  saySomething(text) {
    console.log(this.name + " dit : " + text);
  }
}

class Dog extends Animal {
  run() {
    console.log("Le chien coure !");
  }
}
class Cat extends Animal {
  hun() {
    console.log("J'ai attrapé un oiseau !");
  }
}

const rintintin = new Dog("Rintintin", 9);
// console.log(rintintin.saySomething("Helloo"));
