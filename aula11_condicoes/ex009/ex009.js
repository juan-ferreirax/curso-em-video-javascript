document.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        document.getElementById("verificar").click();
    }
});

function verificar() {
    var país = document.getElementById("país").value.toLowerCase()
    var res = document.getElementById("res")
    if (país == "brasil") {
        res.innerHTML = "Brasileiro"
    } else {
        res.innerHTML = "Gringo"
    }
}