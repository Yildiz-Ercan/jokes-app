const baseUrl = "https://witzapi.de/api/joke/?limit=1&language=de";

export async function fetchJoke() {
  const response = await fetch(baseUrl);

  if (!response.ok) {
    throw new Error(`API-Fehler: ${response.status}`);
  }

  const body = await response.json();

  if (!body[0]?.text) {
    throw new Error("Die API hat keinen Witz geliefert.");
  }

  return body[0].text;
}
