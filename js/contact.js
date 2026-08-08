

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const note = document.getElementById("contactFormNote");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();

    note.textContent = `Thanks, ${name}! This demo form doesn't send real messages, but a working version would notify us shortly.`;
    showToast("Message sent!");
    form.reset();
  });
});
