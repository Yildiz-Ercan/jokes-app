const storageKey = "jokes";

export function getSavedJokes() {
  return JSON.parse(localStorage.getItem(storageKey) ?? "[]");
}

export function saveJoke(joke) {
  if (!joke) {
    throw new Error("Es wurde kein Witz zum Speichern gefunden.");
  }

  const jokes = getSavedJokes();

  const alreadySavedJoke = jokes.some(
    (jokeElement) => jokeElement.text === joke.text,
  );

  if (alreadySavedJoke) {
    alert("Der Witz wurde schon gespeichert!");
    return jokes;
  }

  jokes.push(joke);
  localStorage.setItem(storageKey, JSON.stringify(jokes));
  return jokes;
}

export function deleteJoke(joke) {
  if (!joke) {
    throw new Error("Es wurde kein Witz zum Löschen gefunden.");
  }

  const jokes = getSavedJokes();

  const remainingJokes = jokes.filter((jokeElement) => {
    return jokeElement.id !== joke.id;
  });
  localStorage.setItem(storageKey, JSON.stringify(remainingJokes));
  return remainingJokes;
}
