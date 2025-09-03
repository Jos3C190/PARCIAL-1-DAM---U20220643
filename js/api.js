// módulo para consumir la API
const API_KEY = "49f98335"; 
const BASE_URL = "https://www.omdbapi.com/";

export async function fetchMovieByTitle(title) {
  try {
    const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&t=${title}`);
    const data = await response.json();

    if (data.Response === "False") {
      throw new Error(data.Error);
    }
    return data;
  } catch (error) {
    console.error("Error al obtener la película:", error.message);
    throw error;
  }
}
