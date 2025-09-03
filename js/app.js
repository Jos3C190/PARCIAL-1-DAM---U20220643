// lógica principal
import { fetchMovieByTitle } from "./api.js";
import { renderMovie, clearResults, renderError } from "./ui.js";

const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const resultsContainer = document.getElementById("results-container");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = input.value.trim();

  if (!title) return;

  clearResults(resultsContainer);

  try {
    const movie = await fetchMovieByTitle(title);
    renderMovie(movie, resultsContainer);
  } catch (error) {
    renderError(error.message, resultsContainer);
  }
});
