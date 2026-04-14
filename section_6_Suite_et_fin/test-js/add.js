/*// Pour exporter une simple fonction
export function addNum(a, b) {
  return a + b;
}*/

// Pour exporter la fonction comme un module pr fonctionner avec jest:
function addNum(a, b) {
  return a + b;
}
// exporte le module suivant: addNum
module.exports = addNum; // la fonc est dispo n'importe où dans le projet test-js
