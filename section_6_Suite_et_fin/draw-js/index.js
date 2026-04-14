const art = document.getElementById("canvas");
const ctx = art.getContext("2d");
const resetBtn = document.getElementById("resetBtn");

function getMousePos(e) {
  const rect = art.getBoundingClientRect();
  return { x: e.clientX - rect.left, y: e.clientY - rect.top };
}

function mouseMove(e) {
  // Si la fonction est appelée sans event (appel manuel), on ignore
  if (!e) return;
  const mousePos = getMousePos(e);
  ctx.lineTo(mousePos.x, mousePos.y);
  ctx.stroke(); // Pour dessiner la ligne
  ctx.strokeStyle = "rgb(0,230, 122)"; // Change la couleur du trait
  ctx.lineWidth = 8; // Epaisseur de la ligne
}

function onMouseUp() {
  // Retire les écouteurs de mouvement quand on relâche la souris
  art.removeEventListener("mousemove", mouseMove);
  window.removeEventListener("mouseup", onMouseUp);
  art.removeEventListener("mouseleave", onMouseUp);
}

art.addEventListener("mousedown", (e) => {
  e.preventDefault();
  const mousePos = getMousePos(e);
  ctx.beginPath();
  ctx.moveTo(mousePos.x, mousePos.y);

  // On commence à écouter les déplacements — le navigateur passera `e` à mouseMove
  art.addEventListener("mousemove", mouseMove);

  // On écoute le relâchement globalement pour s'assurer de retirer le listener
  window.addEventListener("mouseup", onMouseUp);
  // Et au cas où la souris quitte le canvas
  art.addEventListener("mouseleave", onMouseUp);
});

resetBtn.addEventListener("click", () => {
  ctx.clearRect(0, 0, art.width, art.height); // À partir de 0 sur 0, entre 800 et 400
});
