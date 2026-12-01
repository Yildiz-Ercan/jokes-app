import "./styles/main.scss";
import { fetchJoke } from "./api/jokesApiClient.js";
import { getSavedJokes, saveJoke } from "./storage/savedJokesStorage.js";
const jokesListEl = document.querySelector(".jokes__list");
const jokeTemplateEl = document.getElementById("joke-template");
const saveBtn = document.getElementById("save-joke");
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

function renderSavedJokes(savedJokes) {
  jokesListEl.replaceChildren();

  for (const joke of savedJokes) {
    const item = jokeTemplateEl.content.cloneNode(true);
    item.querySelector(".jokes__text").textContent = joke;
    jokesListEl.append(item);
  }
}

function handleSaveJoke() {
  try {
    const savedJokes = saveJoke(jokeTextEl.textContent);
    renderSavedJokes(savedJokes);
  } catch (error) {
    console.error("Witz konnte nicht gespeichert werden:", error);
  }
}

newJokeBtn.addEventListener("click", loadJoke);
saveBtn.addEventListener("click", handleSaveJoke);

renderSavedJokes(getSavedJokes());
