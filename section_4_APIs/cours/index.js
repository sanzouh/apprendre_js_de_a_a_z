//----------------
// XMLHttpRequest
//----------------
//** Ancienne méthode pr faire des requêtes */

function reqListener() {
  console.log(this.responseText);
}

let xmlHttpReq = new XMLHttpRequest();
xmlHttpReq.onload = reqListener;
// xmlHttpReq.open("get", "data.txt", true);
// xmlHttpReq.open("get", "data-test.json", true);
// xmlHttpReq.open("get", "https://api.blablagues.net/?rub=blagues", true);
// xmlHttpReq.send();

//--------
// FETCH
//--------

/*fetch("data-test.json") // 2e param : object d'options
  .then((ok) => {
    console.log(ok);
  })
  .catch((err) => {
    console.log(err);
  });*/

//** Passer un objet en paramètre d'une requete fetch*/
const myHeader = new Headers();

const init = {
  method: "GET",
  header: myHeader,
  mode: "cors",
  cache: "default",
};

/*fetch("data-test.json", init)
  //.then((response) => response.json())
  .then((data) => console.log(data));*/

//---------
//  CRUD
//---------
const init2 = {
  method: "POST",
  headers: {
    "content-type": "application/json",
  },
  body: JSON.stringify({
    nom: "Boyka",
    mdp: "CrisiChaos",
  }),
  mode: "cors",
  credentials: "same-origin", // Indique si l'agent utilisateur doit envoyer des cookies ds le cas de req cors. same-origin: oui si URL mm origine que le script
};

const init3 = {
  method: "DELETE",
  headers: {
    "content-type": "application/json",
  },
  mode: "cors",
  credentials: "same-origin",
};

document.querySelector("form").addEventListener("submit", () => {
  fetch("http://localhost:3000/users", init2).then(() =>
    console.log("Data envoyée.")
  );
  /*fetch("http://localhost:3000/posts/6e39", init3).then(() =>
    console.log("Data supprimée.")
  );*/
});

//------------
// Asynchrone
//------------

//** Une manière de faire de l'asynchrone mais très limitée */
/*setTimeout(() => {
  console.log("Coucou après 2sec");
}, 2000);*/

//** 2 manières principales : */

// 1 - Promise (promesses)
/*fetch("data.txt")
  .then((resp) => resp.text())
  .then((data) => console.log(data))
  .catch((error) => console.log(error));*/

// 2 - async/await

// On assigne le mot-clé async à une fonction pour dire qu'elle est asynchrone
/*async function fetchData() {
  await fetch("monlien");
  // Attend d'avoir executé l'await avant de faire la suite
  // On peut faire +eurs await à la suite
  console.log("Lecture terminée");
}*/

//** pour les fonctions fléchées*/
/*const fetchData2 = async () => {
  await fetch("monlien");
  // attend que le await soit exécuté avant de faire la suite
  executeFonction();
};*/

//----------
// JSON
//---------

// Méthodes : .json() : s'auto-résout en renvoyant le corps (body) de la requête
fetch("data-test.json")
  .then((res) => res.json())
  .then((data) => {
    let settings = JSON.stringify(data); // Converti en json (serialize en C#)
    // console.log(JSON.parse(settings));
  });

//----------
// Web API
//----------
// Dispo de base dans JS (API du navigateur)

//** CLIENT STORAGE */

//-------------------
// 1 - Local Storage

// différent des cookies (4Ko, les données du client sont récupérés), plus large (10Mo, Les données restent chez le client, ex: mode nuit)

localStorage.data = "Je stocke la data"; // Stocké dans le navigateur (onglet application/Stockage local) dispo même quand l'user s'en va et reviens

//document.body.textContent = localStorage.data;
localStorage.removeItem("data");

const obj = {
  nam: "Rakoto",
  age: 22,
};
// Ne peut stocker que des chaines de carac, une conversion s'impose
localStorage.user = JSON.stringify(obj);
// console.log(JSON.parse(localStorage.user));

//---------------------
// 2 - Session storage
// Stocke les données pdt tte la durée de la session de l'user

/*sessionStorage.dataSettings = "55px";
console.log(sessionStorage.dataSettings);*/
sessionStorage.clear();

//-------------
// 3 - Cookies

// des données envoyées d'un serveur vers un navigateur et stocké par ce dernier
// cookies quasi tjr envoyés lors des req de l'user pour l'authentifier(la bonne personne ? S'est bien connécté ? )

document.cookie = "sanzouh";

// Bonne pratique
document.cookie = "pseudo=FS;path=/;max-age=300000;secure;samesite"; //max-age ou expires: date au format js, secure : en transitte que en https, samesite: que des requêtes qui viennent d'un même site
