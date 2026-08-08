

document.addEventListener("DOMContentLoaded", () => {
  const featuredGrid = document.getElementById("featuredGrid");

  // Just take the first 4 books from our data file as "featured"
  const featuredBooks = BOOKS.slice(0, 4);

  featuredBooks.forEach(book => {
    featuredGrid.appendChild(createBookCard(book));
  });

  initBookModal();
});
