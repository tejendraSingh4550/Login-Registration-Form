// Login Form Show
function showLogin() {

    document.getElementById("loginForm").style.display = "block";
    document.getElementById("registerForm").style.display = "none";

    document.getElementById("formTitle").innerHTML = "Login";

}

// Register Form Show
function showRegister() {

    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "block";

    document.getElementById("formTitle").innerHTML = "Register";

}

// Login Password Show / Hide
function toggleLoginPassword() {

    let password = document.getElementById("loginPassword");

    if (password.type === "password") {

        password.type = "text";

    } else {

        password.type = "password";

    }

}

// Register Password Show / Hide
function toggleRegisterPassword() {

    let password = document.getElementById("registerPassword");

    if (password.type === "password") {

        password.type = "text";

    } else {

        password.type = "password";

    }

}

// Login Form Submit
document.getElementById("loginForm").addEventListener("submit", function (e) {

    e.preventDefault();

    alert("Login Successful!");

});

// Register Form Submit
document.getElementById("registerForm").addEventListener("submit", function (e) {

    e.preventDefault();

    let password = document.getElementById("registerPassword").value;

    let confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {

        alert("Passwords do not match!");

        return;

    }

    alert("Registration Successful!");

    showLogin();

});