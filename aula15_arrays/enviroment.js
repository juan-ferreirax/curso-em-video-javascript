let array = [0, 9, 1, 8, 4, 5]
// array.sort((a, b) => a - b) ordem crescente
//array.sort()
console.log(`${array}`)
console.log(`O número da 6ª posição é o número ${array[5]}`)
console.log(array.push(10)) // adiciona 10 ao final do array
console.log(`${array}`) // 10 adicionado
console.log(`Agora o vetor tem ${array.length} posições`)

for (let i = 0; i < array.length; i++) {
    console.log(`Posição ${i}, valor ${array[i]}`)
}
console.log("")

for (let pos in array) {
    console.log(`Posição ${pos}, valor ${array[pos]}`)
}

console.log(array.indexOf(8))