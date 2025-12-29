function checkPassword() {
  const pass = document.getElementById("password").value;
  const error = document.getElementById("error");

  if (pass === "1822022") {   // غير الباسورد
    window.location.href = "message.html";
  } else {
    error.textContent = "❌ Wrong password!";
  }
}
