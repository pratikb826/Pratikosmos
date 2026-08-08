
function renderMyBooksPage() {
  const loginBox = document.getElementById("loginRequiredBox");
  const grid = document.getElementById("myBooksGrid");
  const user = getCurrentUser();

  if (!user) {
    loginBox.style.display = "flex";
    grid.style.display = "none";
    return;
  }

  loginBox.style.display = "none";
  grid.style.display = "grid";
  grid.innerHTML = "";

  const savedIds = getSavedBookIds();
  const savedBooks = BOOKS.filter(book => savedIds.includes(book.id));

  if (savedBooks.length === 0) {
    grid.innerHTML = emptyStateHTML(
      "No saved books yet",
      "Browse the library and tap \"Save to My Books\" on anything you'd like to come back to."
    );
    return;
  }

  savedBooks.forEach(book => grid.appendChild(createBookCard(book)));
}


function onSavedBooksChanged() {
  renderMyBooksPage();
}

document.addEventListener("DOMContentLoaded", () => {
  renderMyBooksPage();
  initBookModal();
});
