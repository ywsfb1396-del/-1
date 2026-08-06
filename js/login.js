
let username = document.querySelector("#Username");
let password = document.querySelector("#password");
let loginbtn = document.querySelector("#Sign-in");

let storedUsername = localStorage.getItem("username");
let storedPassword = localStorage.getItem("password");

loginbtn.addEventListener("click", function (e) {
    e.preventDefault();

    if (username.value === "" || password.value === "") {
        alert("Please fill data");
    } else {
        if (
            storedUsername &&
            storedPassword &&
            storedUsername.trim() === username.value.trim() &&
            storedPassword.trim() === password.value.trim()
        ) {
            setTimeout(() => {
                window.location = "index.html";
            }, 1500);
        } else {
            alert("Username or Password is incorrect");
        }
    }
});
