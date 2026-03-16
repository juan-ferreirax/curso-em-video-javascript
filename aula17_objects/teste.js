// 1) Primitivo (number): cópia por valor
let mudar = 1
const fixo = mudar
mudar = mudar + 1

console.log('Primitivo:')
console.log('mudar =', mudar) // 2
console.log('fixo =', fixo)   // 1

// 2) Objeto: cópia da referência (mesmo objeto)
const objA = { numero: 1 }
const objB = objA
objB.numero = 2

console.log('\nObjeto:')
console.log('objA.numero =', objA.numero) // 2
console.log('objB.numero =', objB.numero) // 2