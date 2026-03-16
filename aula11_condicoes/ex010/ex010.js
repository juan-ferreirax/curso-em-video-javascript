document.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        document.getElementById("Verificar").click();
    }
});

function verificar() {
    var carvel = Number(document.getElementById("carvel").value)
    var vm1 = window.document.getElementById("vm1")
    if (carvel > 80) {
        vm1.innerHTML = `<p>Você estava a <strong>${carvel} Km/h</strong>. Isso é ${carvel - 80} Km/h acima da velocidade permitida e por isso você foi multado.</p>`
    } else {
        vm1.innerHTML = `<p>Você estava a <strong>${carvel} Km/h</strong> e não foi multado.</p>`
    }
}