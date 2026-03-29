document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "admin" && pass === "password") {
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("error").innerText = "Credenciales incorrectas";
    }
});