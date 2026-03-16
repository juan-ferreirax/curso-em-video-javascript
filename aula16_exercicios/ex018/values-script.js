let array = []
let num = window.document.getElementById("number")
let list = window.document.getElementById("list")
let res = window.document.getElementById("res")
const inputnum = window.document.querySelector('input[type="number"]')

document.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        document.getElementById("adicionar").click();
    }
});

function adicionar() {
    if (inputnum.value === "") {
        window.alert("É necessário inserir um valor para adicionar!")
    }
    else if (num.value > 0 && num.value <= 100) {
        if (array.includes(num.value)) {
            window.alert("Esse número já foi adicionado!")
            window.document.getElementById("number").value = ""
        } else {
            if (array.length == 0) {
                list.innerHTML = ""
            }
            let tab = document.createElement("option")
            tab.innerText += `Foi adicionado o número ${num.value}`
            array.push(num.value)
            list.appendChild(tab)
            window.document.getElementById("number").value = ""
            res.innerHTML = ""
        }
    } else  {
        window.alert("O valor esta fora do intervalo de 1 a 100!")
        window.document.getElementById("number").value = ""
    }
}

function calcular() {
    array.sort((a, b) => a - b)
    if (array.length == 0) {
        window.alert("É necessário adicionar números primeiro")
    } else {
        res.innerHTML = `O maior valor informado foi ${array.at(-1)}<br><br>`
        res.innerHTML += `O menor valor informado foi ${array[0]}<br><br>`
        let total = 0
        for (let pos in array) {
            total += Number(array[pos])
        }
        res.innerHTML += `A soma de todos os valores é igual a ${total}<br><br>`
        res.innerHTML += `A média dos valores informados é ${total / array.length}`
    }
}