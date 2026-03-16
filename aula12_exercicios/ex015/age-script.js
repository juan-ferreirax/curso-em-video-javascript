function verificar() {
    var data = new Date()
    var ano = data.getFullYear()
    var ano_informado = window.document.getElementById("txtano")
    var res = window.document.querySelector("div#res")
    if (ano_informado.value.length == 0 || Number(ano_informado.length) > ano) {
        window.alert("O campo Ano de Nascimento está em branco ou é maior que o ano atual!")
    } else {
        var sexo_informado = document.getElementsByName("radsex")
        var idade = ano - Number(ano_informado.value)
        res.innerHTML = `Idade calculada: ${idade}`
        var genero = ""
        var img = document.createElement("img")
        img.setAttribute("id","foto")
        if (sexo_informado[0].checked) {
            genero = "Homem"
            if (idade > 0 && idade < 12) {
                // Criança
                img.setAttribute("src", "img/criança-homem.png")
            } else if (idade < 18) {
                // Adolescente
                img.setAttribute("src", "img/adolecente-homem.png")
            } else if (idade < 60) {
                // Adulto
                img.setAttribute("src", "img/homem-adulto.png")
            } else {
                // Idoso
                img.setAttribute("src", "img/homem-idoso.png")
            }
        } else {
            genero = "Mulher"
            if (idade > 0 && idade < 12) {
                // Criança
                img.setAttribute("src", "img/criança-mulher.png")
            } else if (idade < 18) {
                // Adolescente
                img.setAttribute("src", "img/adolecente-mulher.png")
            } else if (idade < 60) {
                // Adulto
                img.setAttribute("src", "img/mulher-adulta.png")
            } else {
                // Idoso
                img.setAttribute("src", "img/mulher-idosa.png")
            }
        }
        res.style.textAlign = "center"
        res.innerHTML = `Detectamos ${genero} com ${idade} anos.`
        res.appendChild(img)
    }
}