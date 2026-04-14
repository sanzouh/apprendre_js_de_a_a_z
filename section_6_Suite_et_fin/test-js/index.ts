// let chiffre: number;
// chiffre = "voiture"; // Typescript sécurise vos variables
// let chiffre = 33;
// chiffre = false;

const sayName = (name?: string) => {
  console.log("Bonjour " + name);
};

// sayName(24); // Interdit par TypeScript
sayName("Rakoto");
