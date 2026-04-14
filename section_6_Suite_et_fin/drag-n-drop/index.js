let item;
document.addEventListener("dragstart", (e) => {
  // Quand on grab l'elem
  item = e.target; // l'elem transporté
});

document.addEventListener("dragover", (e) => {
  // Qd on commence à déplacer l'elem
  e.preventDefault(); // Pr autoriser le cliquer-glisser interdit par défaut
});

document.addEventListener("drop", (e) => {
  // Qd on relâche l'elem
  // Pr se mettre une p'tite sécu : drop uniquement sur les ul (target)
  if (e.target.getAttribute("data-draggable") == "target") {
    e.preventDefault(e); // Pr se donner l'autorisation de se dropper l'elem où on veut tant que c'est draggable
    // e.target ici => l'elem qui reçoit l'elem draggé (au dessus duquel on est)
    e.target.appendChild(item); // appendChild() : je veux que cet elem soit l'enfant de cet elem
  }
});

// Vider l'item pr se prémunir d'une erreur fréquente en fin de drop
document.addEventListener("dragend", () => (item = null));
