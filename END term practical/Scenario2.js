
const button = document.getElementById("themeBtn");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    button.textContent = "Light mode";
}

button.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        button.textContent = "Light mode";
        localStorage.setItem("theme", "dark");
    } else {
        button.textContent = "Dark mode";
        localStorage.setItem("theme", "light");
    }

});
