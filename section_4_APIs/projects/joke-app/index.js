const getJoke = () => {
  const jokeDisplay = document.getElementById("jokeDisplay");

  fetch("https://api.blablagues.net/?rub=blagues")
    .then((res) => res.json())
    .then(({ data }) => {
      // {data} équivaut à dire, dans data, trouve moi data
      const { content } = data; //.data; // Destructuring
      // const data = data.data.content; // Aleternative au destructuring
      console.log(content);
      let jokeQuestion = content.text_head;
      let jokeResponse = () => {
        if (content.text_hidden !== "") return content.text_hidden;
        else return content.text;
      };
      jokeDisplay.innerHTML = `
        <p>${jokeQuestion}</p> </br>
        <p>${jokeResponse()}</p>
    `;
    })
    .catch((err) => {
      console.log(err);
    });
};

jokeBtn.addEventListener("click", getJoke);
