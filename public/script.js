// Adresy przekierowañ
const loginURL = "https://example.com/panel"; 
const forgotURL = "https://example.com/reset";

// Obs³uga przycisku "Zaloguj siê"
document.getElementById("login-button").addEventListener("click", function() {
    const login = document.getElementById("login-input").value;
    const password = document.getElementById("password-input").value;

    // Wysy³amy dane na serwer
    fetch("/save-login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ login, password })
    })
    .then(res => res.text())
    .then(() => {
        window.location.href = loginURL;
    })
    .catch(err => console.error(err));
});

// Obs³uga linków "Nie pamiêtasz has³a?"
document.getElementById("forgot-link").addEventListener("click", function(e) {
    e.preventDefault();
    window.location.href = forgotURL;
});

document.getElementById("forgot-link-2").addEventListener("click", function(e) {
    e.preventDefault();
    window.location.href = forgotURL;
});
