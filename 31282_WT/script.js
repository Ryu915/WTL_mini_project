
const boomButton = document.getElementById("boomBtn");
const unboomButton = document.getElementById("unboomBtn");
const enterLogin = document.getElementById("enterLogin");

boomButton.addEventListener("click", () => {
    document.body.style.backgroundColor = "red";
});

unboomButton.addEventListener("click", () => {
    document.body.style.backgroundColor = "#000f14";
});

enterLogin.addEventListener("click", () => {
    window.location.href = "login.html";
});