let users = [];

const fetchUsers = async () => {
  await fetch("https://randomuser.me/api/?results=24")
    .then((res) => res.json())
    .then((data) => (users = data.results));
  //.then(() => console.log(users)) aternative à async/await pour log-er users au bon moment, utilisation de setTimeout aussi possible
  console.log(users[0]); // Pour garder un oeil sur la struct de l'API
};

const userDisplay = async () => {
  await fetchUsers(); // Tant que jethUsers() ne sera pas complètement exécuté, il ne commencera pas le map

  const dateParser = (date) => {
    // Si un seul param, peut s'écrire sans parenthèses
    let newDate = new Date(date).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    return newDate;
  };

  const dayCalc = (date) => {
    /* // Copilot version
    const now = new Date();
    const past = new Date(date);
    const diffTime = Math.abs(now - past);
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));*/
    const today = new Date();
    const todayTimestamp = Date.parse(today);
    const timestamp = Date.parse(date);
    return Math.ceil((todayTimestamp - timestamp) / 8.64e7);
  };

  document.body.innerHTML = users
    .map(
      (user) =>
        `
        <div class="card">
            <img src="${user.picture.large}" alt="photo de ${user.name.last}" />
            <h3>${user.name.last + " " + user.name.first}</h3>
            <p>${user.location.city}, ${dateParser(user.dob.date)}</p>
            <em>Membre depuis: ${dayCalc(user.registered.date)} jours</em>
        </div>
    ` // Ici, map retourne implicitement `<h3>...</h3>` car pas d'accolades après => , particlarité des arrow functions
    )
    .join("");
};

userDisplay();
