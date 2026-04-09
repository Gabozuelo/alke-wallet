var loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    if (email === "usuario@alkewallet.com" && password === "1234") {
        window.location.href = "menu.html";
    } else {
        document.getElementById("mensajeError").style.display = "block";
    }
});

var slide1 = document.getElementById("slide1");
var slide2 = document.getElementById("slide2");
var primera = true;

setInterval(function() {
    if (primera) {
        slide1.className = "login-slide";
        slide2.className = "login-slide active";
    } else {
        slide2.className = "login-slide";
        slide1.className = "login-slide active";
    }
    primera = !primera;
}, 5000);
