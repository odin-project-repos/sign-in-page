const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirm-password");

confirmPassword.addEventListener("input", function coonfirmPassword() {
  if (confirmPassword.value !== password.value) {
    confirmPassword.setCustomValidity("Password does not match");
  } else {
    confirmPassword.setCustomValidity("");
  }
});
