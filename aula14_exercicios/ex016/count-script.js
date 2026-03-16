function contar() {
    var start = window.document.getElementById("start").value
    var end = window.document.getElementById("end").value
    var pass = window.document.getElementById("pass").value
    var res = window.document.querySelector("div#res")
    if (start.length == 0 || end.length == 0 || pass.length == 0) {
        window.alert("Não pode haver campos vazios!")
    } else if (pass <= 0) {
        window.alert("O passo não pode ser menor ou igual a 0.")
        return
    } else {
        var start = Number(start)
        var end = Number(end)
        var pass = Number(pass)
        res.innerHTML = ""
        if (start < end) {
            for (start; start <= end; start += pass) {
                if (start != end) {
                    res.innerHTML += `${start} ➡️ `
                } else {
                    res.innerHTML += `${start}.`
                }
            }
        } else if (start > end) {
            for (start; start >= end; start -= pass) {
                if (start != end) {
                    res.innerHTML += `${start} ➡️ `
                } else {
                    res.innerHTML += `${start}.`
                }
            }
        } else {
            window.alert("Impossível contar, início e fim iguais!")
        }
    }
}