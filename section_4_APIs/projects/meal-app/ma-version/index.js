const ul = document.getElementById("results");
const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // Empêche le rechargement de la page

  let searchedWord = document.querySelector("input[id='meal']").value;
  ul.innerHTML = ""; // Vide les anciens résultats

  fetch("https://themealdb.com/api/json/v1/1/search.php?s=" + searchedWord)
    .then((res) => res.json())

    .then((data) => {
      console.log(data.meals[0]);

      data.meals.forEach((element) => {
        let ingredientsEtQuantites = "";

        for (i = 1; i <= 20; i++) {
          let ingredient = element["strIngredient" + i];
          let quantite = element["strMeasure" + i];

          if (ingredient && ingredient.trim() !== "") {
            ingredientsEtQuantites += `<li>${ingredient} : ${quantite}</li>`;
          }
        }

        ul.innerHTML += `
                <li>
                    <h2>${element.strMeal}</h2></br>
                    <span>${element.strArea}</span></br>
                    <img src="${element.strMealThumb}"</img></br>
                    <ul>
                        ${ingredientsEtQuantites}
                    </ul>
                </li>
            `;
      });
    });
});
