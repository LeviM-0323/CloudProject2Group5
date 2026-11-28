import { loginUser } from "./auth.js";

const form = document.getElementById("loginForm");
const message = document.getElementById("message");
const button = document.getElementById("loginButton");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.textContent = "";
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  button.disabled = true;
  try {
    await loginUser(email, password);
    window.location.replace("index.html");
  } catch (error) {
    message.textContent = "Login failed: " + error.message;
    console.error("Login error:", error);
    button.disabled = false;
  }
});
