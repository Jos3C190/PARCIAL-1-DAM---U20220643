// módulo de interfaz de usuario
export function renderMovie(movie, container) {
  const card = document.createElement("div");
  card.classList.add("movie-card");

  card.innerHTML = `
    <div class="movie-info">
      <h3>${movie.Title} (${movie.Year})</h3>
    </div>
    <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}" alt="${movie.Title}">
    <div class="movie-info">
      <p>${movie.Plot}</p>
    </div>
  `;

  container.appendChild(card);
}

export function clearResults(container) {
  container.innerHTML = "";
}

export function renderError(message, container) {
  container.innerHTML = `<p style="color:red; text-align:center;">${message}</p>`;
}
