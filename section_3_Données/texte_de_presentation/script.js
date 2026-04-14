// script.js
document.addEventListener("DOMContentLoaded", () => {
  // ----- CONFIG -----
  const words = ["développeur", "créatif", "passionné"]; // remplace par ce que tu veux
  const typingSpeed = 100; // ms entre chaque caractère lors de la frappe
  const deletingSpeed = 45; // ms entre chaque caractère lors de la suppression
  const pauseAfterTyping = 1400; // ms à la fin d'un mot tapé
  const pauseAfterDeleting = 300; // ms après suppression complète avant le mot suivant

  // ----- ETAT -----
  const target = document.getElementById("target");
  // option : ajouter aria-live pour l'accessibilité
  target.setAttribute("aria-live", "polite");

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  // Fonction récursive qui gère l'animation
  function type() {
    const currentWord = words[wordIndex];
    // On met à jour le texte affiché (slice prend la sous-chaîne)
    target.textContent = currentWord.slice(0, charIndex);

    // Cas d'écriture
    if (!isDeleting) {
      // avancer d'un caractère
      if (charIndex < currentWord.length) {
        charIndex++;
        // délai normal de frappe
        setTimeout(type, typingSpeed);
      } else {
        // mot terminé -> faire une pause puis commencer la suppression
        isDeleting = true;
        setTimeout(type, pauseAfterTyping);
      }
      return;
    }

    // Cas de suppression
    if (isDeleting) {
      if (charIndex > 0) {
        charIndex--;
        // délai de suppression (plus rapide en général)
        setTimeout(type, deletingSpeed);
      } else {
        // mot complètement effacé -> passer au mot suivant
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(type, pauseAfterDeleting);
      }
      return;
    }
  }

  // Démarre l'animation
  type();
});
