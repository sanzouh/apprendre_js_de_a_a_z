// Chercher la fonc addNum dans add.js
const addNum = require("./add");

//** Fonctionnement des tests */
// arg 1: ce que le test est censé faire
// arg 2: expect: ce qu'on attend comme résultat du test
// rentrer une mauvaise condition d'abord pour s'assurer que ça fonctionne ensuite
test("Additionne 2 nombres", () => {
  expect(addNum(1, 2)).toBe(3);
  expect(addNum(2, -4)).toBe(-2);
});
