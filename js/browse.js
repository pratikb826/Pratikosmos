

let currentGenre = "all";
let currentSearch = "";

function renderGenrePills() {
  const wrap = document.getElementById("genrePills");
  wrap.innerHTML = "";

  const allPill = document.createElement("button");
  allPill.className = "genre-pill active";
  allPill.textContent = "All Genres";
  allPill.dataset.genre = "all";
  wrap.appendChild(allPill);

  GENRES.forEach(genre => {
    const pill = document.createElement("button");
    pill.className = "genre-pill";
    pill.textContent = genre;
    pill.dataset.genre = genre;
    wrap.appendChild(pill);
  });

  
  wrap.addEventListener("click", (event) => {
    const button = event.target.closest(".genre-pill");
    if (!button) return;

    currentGenre = button.dataset.genre;

  
    wrap.querySelectorAll(".genre-pill").forEach(p => p.classList.remove("active"));
    button.classList.add("active");

    renderBrowseGrid();
  });
}

function renderBrowseGrid() {
  const grid = document.getElementById("browseGrid");
  grid.innerHTML = "";

  const results = BOOKS.filter(book => {
    const matchesGenre = currentGenre === "all" || book.genre === currentGenre;
    const search = currentSearch.toLowerCase();
    const matchesSearch =
      book.title.toLowerCase().includes(search) ||
      book.author.toLowerCase().includes(search);
    return matchesGenre && matchesSearch;
  });

  if (results.length === 0) {
    grid.innerHTML = emptyStateHTML(
      "No books found",
      "Try a different search term or choose another genre."
    );
    return;
  }

  results.forEach(book => grid.appendChild(createBookCard(book)));
}

document.addEventListener("DOMContentLoaded", () => {
  renderGenrePills();
  renderBrowseGrid();
  initBookModal();

  document.getElementById("searchInput").addEventListener("input", (event) => {
    currentSearch = event.target.value;
    renderBrowseGrid();
  });
});
