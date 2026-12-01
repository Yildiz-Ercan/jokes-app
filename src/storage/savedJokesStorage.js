const storageKey = "jokes";

export function getSavedJokes() {
  return JSON.parse(localStorage.getItem(storageKey) ?? "[]");
}

export function saveJoke(joke) {
  if (!joke) {
    throw new Error("Es wurde kein Witz zum Speichern gefunden.");
  }

  const jokes = getSavedJokes();
  jokes.push(joke);
  localStorage.setItem(storageKey, JSON.stringify(jokes));
  return jokes;
}
