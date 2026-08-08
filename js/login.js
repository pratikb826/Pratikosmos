
function switchAuthTab(tab) {
  const isLogin = tab === "login";

  document.getElementById("tabLogin").classList.toggle("active", isLogin);
  document.getElementById("tabSignup").classList.toggle("active", !isLogin);
  document.getElementById("loginPanel").style.display = isLogin ? "block" : "none";
  document.getElementById("signupPanel").style.display = isLogin ? "none" : "block";
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("tabLogin").addEventListener("click", () => switchAuthTab("login"));
  document.getElementById("tabSignup").addEventListener("click", () => switchAuthTab("signup"));


  document.getElementById("loginForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();

    const existing = getCurrentUser();
    const name = (existing && existing.email === email) ? existing.name : email.split("@")[0];

    localStorage.setItem(USER_KEY, JSON.stringify({ name, email }));
    showToast("Logged in!");
    setTimeout(() => (window.location.href = "index.html"), 700);
  });

  
  document.getElementById("signupForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();

    localStorage.setItem(USER_KEY, JSON.stringify({ name, email }));
    showToast("Account created!");
    setTimeout(() => (window.location.href = "index.html"), 700);
  });
});
