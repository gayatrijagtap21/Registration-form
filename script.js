const form = document.querySelector("form");
const password = document.getElementById("password");
const toggle = document.getElementById("toggle");

toggle.addEventListener("click", () => {
  password.type = password.type === "password" ? "text" : "password";
  toggle.innerText = password.type === "password" ? "Show" : "Hide";
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const pass = password.value.trim();
  const dob = document.getElementById("dob").value;
  const gender = document.querySelector('input[name="gender"]:checked');

  if (!name || !email || !pass || !dob || !gender) {
    alert("Please fill all fields");
    return;
  }

  // 🔒 PASSWORD VALIDATION
  const passwordRegex =
    /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  if (!passwordRegex.test(pass)) {
    alert("Password must be 8+ chars, 1 capital, 1 number & 1 symbol");
    return;
  }

  // 🎂 AGE CHECK
  const age =
    new Date().getFullYear() - new Date(dob).getFullYear();

  if (age < 18) {
    alert("You must be at least 18 years old");
    return;
  }

  alert("Registration successful ✨💖");
  form.reset();
});