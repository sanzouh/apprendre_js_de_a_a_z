const main = document.querySelector("main");

let defaultArray = [
  { id: 0, min: 1 },
  { id: 1, min: 1 },
  { id: 2, min: 1 },
  { id: 3, min: 1 },
  { id: 4, min: 1 },
  { id: 5, min: 1 },
  { id: 6, min: 1 },
  { id: 7, min: 1 },
  { id: 8, min: 1 },
  { id: 9, min: 1 },
];

let exerciseArray = [];

// Une fonction qui se lance tout seul pour charger les données dans exerciseArray
(() => {
  if (localStorage.exercises) {
    exerciseArray = JSON.parse(localStorage.exercises);
  } else {
    exerciseArray = defaultArray;
  }
})();

class Exercise {
  constructor() {
    this.index = 0; // Index du tableau (position courante)
    this.minutes = exerciseArray[this.index].min;
    this.seconds = 0;
  }
  updateCountdown() {
    this.seconds = this.seconds < 10 ? "0" + this.seconds : this.seconds;

    setTimeout(() => {
      if (this.minutes === 0 && this.seconds === "00") {
        this.index++;
        this.ring();
        if (this.index < exerciseArray.length) {
          this.minutes = exerciseArray[this.index].min;
          this.seconds = 0;
          this.updateCountdown();
        } else {
          return vues.finish(); // Condition de sortie de setTimeout
        }
      } else if (this.seconds === "00") {
        this.minutes--;
        this.seconds = 59;
        this.updateCountdown();
      } else {
        this.seconds--;
        this.updateCountdown();
      }
    }, 1000);

    return (main.innerHTML = `
      <div class="exercise-card">
        <p>${this.minutes}:${this.seconds}</p>
        <img src="./assets/fitness_positions/${
          exerciseArray[this.index].id
        }.png" class="exercise-img">
        <p>${this.index + 1}/${exerciseArray.length}</p>
      </div>
    `);
  }
  ring() {
    const audio = new Audio();
    audio.src = "./assets/ring.mp3";
    audio.play();
  }
}

const utils = {
  vuesContent: function (title, exercises, btn) {
    document.querySelector("h1").innerHTML = title;
    main.innerHTML = exercises;
    document.querySelector(".btn-container").innerHTML = btn;
  },

  handleInputEvent: function () {
    const inputs = document.querySelectorAll("input[type='number']");
    inputs.forEach((input) => {
      input.addEventListener("input", function (e) {
        exerciseArray.map((exo) => {
          if (exo.id == e.target.id) {
            // == et non === car e.target.id est un string
            // Car value injecté est en string, int plus pratique pour les comptes à rebours
            exo.min = parseInt(e.target.value);
            // `this` here is the input element, not `utils` — call utils.store() explicitly
            utils.store();
          }
        });
      });
    });
  },

  handleLeftArrowEvent: function () {
    const leftArrows = document.querySelectorAll(".icon-left");
    leftArrows.forEach(function (leftArrow) {
      leftArrow.addEventListener("click", function (e) {
        let position = 0;
        exerciseArray.map(function (exo) {
          if (exo.id == e.target.dataset.pic && position !== 0) {
            [exerciseArray[position], exerciseArray[position - 1]] = [
              exerciseArray[position - 1],
              exerciseArray[position],
            ];
            vues.param();
            // `this` inside the click handler is the clicked element, so call utils.store()
            utils.store();
          } else {
            position++;
          }
        });
      });
    });
  },

  deleteItem: function () {
    const deleteButtons = document.querySelectorAll(".icon-delete");
    deleteButtons.forEach(function (deleteButton) {
      deleteButton.addEventListener("click", function (e) {
        // currentTarget : l'élément sur lequel le listener est attaché pour être sûr
        const idToDelete = Number(e.currentTarget.dataset.pic);
        const newArray = exerciseArray.filter(function (exo) {
          // Quand une fonction ne retourne rien, filter reçoit undefined (équivalent à false) et donc ne garde aucun élément
          return exo.id !== idToDelete;
        });
        exerciseArray = newArray;
        vues.param();
        // `this` is the clicked element here; call utils.store() to persist
        utils.store();
      });
    });
  },

  reboot: function () {
    exerciseArray = defaultArray;
    vues.param();
    this.store();
  },

  store: function () {
    // Quand est ce qu'on a besoin d'enregistrer l'état de exerciseArray dans le localStorage ?
    // => À chaque fois que l'exerciseArray évolue : delete, reboot, leftArrow
    localStorage.exercises = JSON.stringify(exerciseArray);
  },
};

const vues = {
  param: function () {
    document.querySelector(".app").classList.remove("routine-view");
    let mapArray = exerciseArray
      .map((exo) => {
        return `
        <li class="exercise-card">
          <div class="input-container">
            <input type="number" id="${exo.id}" class="duration-input" min="1" max="10" value="${exo.min}"></input> 
            <span>min</span> 
          </div> 

          <img src="./assets/fitness_positions/${exo.id}.png" class="exercise-img" alt="Exercice ${exo.id}"></img>

          <div class="icons">
            <i class="fas fa-arrow-alt-circle-left icon-left" data-pic=${exo.id}></i>
            <i class="fas fa-times-circle icon-delete" data-pic="${exo.id}"></i> 
            <!-- ajout d'un dataset (data-pic) pour cibler l'elem car l'id est déjà pris par l'input alors que les id doivent être uniques dans le DOM -->
          </div>
        </li>
      `;
      })
      .join("");

    utils.vuesContent(
      `Parametrage <i id="reboot" class ="fas fa-undo"></i>`,
      "<ul class='exercises-list'>" + mapArray + "</ul>",
      `<button id="start">Commencer <i class="far fa-play-circle"></i></button>`
    );

    utils.handleInputEvent();
    utils.handleLeftArrowEvent();
    utils.deleteItem();
    // id sur un i (une icône), input type checkbox, button => pas besoin d'être pointé/déclaré en JS
    /*reboot.addEventListener("click", utils.reboot);*/

    //pointer explicitement rebootBtn pour plus de sûreté,
    // bind to utils so `this` inside reboot refers to utils
    // Sans quoi this.strore() ne réferre pas à utils mais à l'elem qui est pointé par l'eventListener
    const rebootBtn = document.getElementById("reboot");
    if (rebootBtn) {
      rebootBtn.addEventListener("click", utils.reboot.bind(utils));
    }

    start.addEventListener("click", () => vues.routine());
  },
  routine: function () {
    const exercise = new Exercise();

    document.querySelector(".app").classList.add("routine-view"); // ajout de la classe
    utils.vuesContent("Routine", exercise.updateCountdown(), null); //** TODO: bouton passer */
  },
  finish: function () {
    document.querySelector(".app").classList.remove("routine-view");
    document.querySelector(".app").classList.add("finish-view");

    utils.vuesContent(
      "C'est terminé ! 🎉",
      `
      <div class="finish-content">
        <img src="./assets/congrats.jpg" alt="Félicitations" class="finish-img" />
        <p class="finish-text">Bravo ! Tu as complété ta séance avec succès.</p>
      </div>
    `,
      `
      <div class="finish-buttons">
        <button id="restart" class="primary-btn">
          <i class="fas fa-redo-alt"></i> Recommencer
        </button>
        <button id="reset" class="secondary-btn">
          <i class="fas fa-times-circle"></i> Réinitialiser
        </button>
      </div>
    `
    );

    // Gestion des actions des boutons
    const restartBtn = document.getElementById("restart");
    const resetBtn = document.getElementById("reset");

    restartBtn.addEventListener("click", () => vues.routine());
    resetBtn.addEventListener("click", utils.reboot.bind(utils));
  },
};
vues.param();
