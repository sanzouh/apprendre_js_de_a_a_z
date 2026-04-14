const dateParser = (chaineAFormater) => {
  let newDate = new Date(chaineAFormater).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  return newDate;
};

const joursAdhesion = (dateInscription) => {
  let nbJours = new Date() - new Date(dateInscription); // resultat en millisec
  return Math.floor(nbJours / (1000 * 60 * 60 * 24));
};

fetch("https://randomuser.me/api/?results=24")
  .then((res) => res.json())
  .then((data) => {
    console.log(data.results);
    data.results.forEach((element) => {
      document.body.innerHTML += `

        <div class ="user">
            <img id="avatar" src="${
              element.picture.medium
            }" alt="User Avatar" />
            <h2 id="name">${element.name.last + " " + element.name.first}</h2>
            <p id="cityAndDob">${
              element.location.city + ", " + dateParser(element.dob.date)
            }</p>
            <p>membre depuis: <span id="registered">${joursAdhesion(
              element.registered.date
            )}</span> jours</p>
        </div>

        `;
    });
  })
  .catch((error) => console.log(error));
