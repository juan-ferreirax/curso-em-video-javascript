function fatorial(n) {
    if (n == 1) { // n = 1 sai da chamada especifica, seu valor vai para a próxima chamada
        return 1
    } else {
        fat = n * fatorial(n - 1) // Cada função na pilha aguarda o resultado da outra
        return fat
    }
}

console.log(fatorial(5))