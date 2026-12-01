import "./styles/main.scss";
import { fetchJoke } from "./api/jokesApiClient";
const jokeTextEl = document.querySelector(".jokes__view .jokes__text");
const newJokeBtn = document.getElementById("new-joke");

async function loadJoke() {
  try {
    const joke = await fetchJoke();
    renderJoke(joke);
  } catch (error) {
    console.error("Witz konnte nicht geladen werden:", error);
    jokeTextEl.textContent = "Der Witz konnte nicht geladen werden.";
  }
}

function renderJoke(jokeText) {
  jokeTextEl.textContent = jokeText;
}

newJokeBtn.addEventListener("click", loadJoke);
