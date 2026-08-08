
function starsHTML(count) {
  let html = "";
  for (let i = 1; i <= 5; i++) {
    const filledClass = i <= count ? "" : "empty";
    html += `
      <svg class="${filledClass}" viewBox="0 0 24 24">
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
      </svg>`;
  }
  return html;
}


function coverHTML(book) {
  return `
    <div class="book-cover" style="background-image:url('${book.coverImg}')">
      <span class="cover-genre-tag">${book.genre}</span>
      <div>
        <div class="cover-title">${book.title}</div>
        <div class="cover-author">${book.author}</div>
      </div>
    </div>
  `;
}

function createBookCard(book) {
  const card = document.createElement("div");
  card.className = "book-card";
  card.innerHTML = `
    ${coverHTML(book)}
    <div class="book-title">${book.title}</div>
    <div class="book-author">${book.author}</div>
    <div class="rating-row">${starsHTML(book.stars)}</div>
  `;
  card.addEventListener("click", () => openBookModal(book));
  return card;
}


function emptyStateHTML(title, message) {
  return `
    <div class="empty-state">
      <h3>${title}</h3>
      <p>${message}</p>
    </div>
  `;
}


function getSavedBookIds() {
  const raw = localStorage.getItem(SAVED_BOOKS_KEY);
  return raw ? JSON.parse(raw) : [];
}

function isBookSaved(bookId) {
  return getSavedBookIds().includes(bookId);
}

function toggleSavedBook(bookId) {
  const saved = getSavedBookIds();
  const index = saved.indexOf(bookId);

  if (index > -1) {
    saved.splice(index, 1); // already saved -> remove it
  } else {
    saved.push(bookId); // not saved yet -> add it
  }

  localStorage.setItem(SAVED_BOOKS_KEY, JSON.stringify(saved));
  return saved.includes(bookId);
}



let modalActiveBook = null;

function openBookModal(book) {
  modalActiveBook = book;

  document.getElementById("modalCoverSlot").innerHTML = coverHTML(book);
  document.getElementById("modalGenreTag").textContent = book.genre;
  document.getElementById("modalTitle").textContent = book.title;
  document.getElementById("modalAuthor").textContent = `by ${book.author}`;
  document.getElementById("modalStars").innerHTML = starsHTML(book.stars);
  document.getElementById("modalRatingNum").textContent = book.rating;
  document.getElementById("modalDesc").textContent = book.description;

  updateSaveButton();

  document.getElementById("modalOverlay").classList.add("open");
}

function closeBookModal() {
  document.getElementById("modalOverlay").classList.remove("open");
  modalActiveBook = null;
}

function updateSaveButton() {
  const btn = document.getElementById("modalSaveBtn");
  if (!btn || !modalActiveBook) return;

  const saved = isBookSaved(modalActiveBook.id);
  btn.textContent = saved ? "Saved to My Books" : "Save to My Books";
  btn.classList.toggle("btn-outline", saved);
  btn.classList.toggle("btn-primary", !saved);
}


function initBookModal() {
  document.getElementById("modalCloseBtn").addEventListener("click", closeBookModal);

  document.getElementById("modalOverlay").addEventListener("click", (event) => {
    if (event.target.id === "modalOverlay") closeBookModal();
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeBookModal();
  });

  document.getElementById("modalReadBtn").addEventListener("click", () => {
    if (modalActiveBook) window.open(modalActiveBook.readUrl, "_blank");
  });

  document.getElementById("modalSaveBtn").addEventListener("click", () => {
    if (!modalActiveBook) return;

    // Saving requires a logged-in user, same as a real library card
    if (!getCurrentUser()) {
      showToast("Please log in to save books.");
      return;
    }

    const nowSaved = toggleSavedBook(modalActiveBook.id);
    updateSaveButton();
    showToast(nowSaved ? "Saved to My Books!" : "Removed from My Books.");

    if (typeof onSavedBooksChanged === "function") onSavedBooksChanged();
  });
}
