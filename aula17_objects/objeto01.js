let amigo = {
    nome: "João",
    sexo: "M",
    peso: 85.3,
    engordar(p = 0) {
        console.log(`Ele engordou ${p}Kg`)
        this.peso += p
    }
}

console.log(`${amigo.nome} pesa ${amigo.peso}Kg`)
amigo.engordar(8)
console.log(`Agora ${amigo.nome} pesa ${amigo.peso}Kg`)