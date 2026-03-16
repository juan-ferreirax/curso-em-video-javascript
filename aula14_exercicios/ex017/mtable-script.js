function calcular() {
    let num = Number(window.document.getElementById("number").value)
    let tabuada = window.document.getElementById("tabuada")

    tabuada.innerHTML = `<option>Tabuada do número ${num}</option>`
    for (let i = 1; i <= 10; i++) {
        let tab = document.createElement("option")
        tab.innerText = `${num} x ${i} = ${num * i}`
        tabuada.appendChild(tab)
    }
}