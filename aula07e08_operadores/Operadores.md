# Aula 07 — Operadores

## Operadores Aritméticos

Utilizados para realizar cálculos matemáticos entre valores numéricos:

| Operador | Nome             | Exemplo      | Resultado |
|----------|------------------|--------------|-----------|
| `+`      | Adição           | `5 + 2`      | `7`       |
| `-`      | Subtração        | `5 - 2`      | `3`       |
| `*`      | Multiplicação    | `5 * 2`      | `10`      |
| `/`      | Divisão          | `5 / 2`      | `2.5`     |
| `%`      | Módulo (resto)   | `5 % 2`      | `1`       |
| `**`     | Potenciação      | `5 ** 2`     | `25`      |

```js
5 + 2   // 7
5 - 2   // 3
5 * 2   // 10
5 / 2   // 2.5
5 % 2   // 1  (resto da divisão inteira)
5 ** 2  // 25 (5 elevado a 2)
```

---

## Precedência de Operadores

Quando há múltiplos operadores em uma expressão, o JavaScript segue uma ordem de avaliação (da maior para a menor prioridade):

| Prioridade | Operador(es)    |
|------------|-----------------|
| 1ª (maior) | `( )`           |
| 2ª         | `**`            |
| 3ª         | `*`  `/`  `%`   |
| 4ª (menor) | `+`  `-`        |

> Operadores de mesma prioridade são avaliados da **esquerda para a direita**.  
> Use parênteses `()` para forçar uma ordem diferente.

---

## Atribuição Simples — Exemplos com Precedência

A seguir, exemplos que demonstram como a precedência afeta o resultado das expressões:

```js
var a = 5 + 3        // a = 8

var b = a % 5        // b = 8 % 5 = 3

var c = 5 * b ** 2   // b**2 = 9, 5 * 9 = 45  →  c = 45
                     // ** tem precedência sobre *

var d = 10 - a / 2   // a/2 = 4, 10 - 4 = 6   →  d = 6
                     // / tem precedência sobre -

var e = 6 * 2 / d    // 6*2 = 12, 12/6 = 2    →  e = 2
                     // * e / têm mesma precedência: esquerda → direita

var f = b % e + 4 / e  // 4/e = 2, b%e = 3%2 = 1, 1+2 = 3  →  f = 3
                       // % e / têm precedência sobre +
```

---

## Operadores Relacionais

Comparam dois valores e retornam `true` ou `false`:

| Operador | Nome                      | Exemplo       | Resultado |
|----------|---------------------------|---------------|-----------|
| `>`      | Maior que                 | `5 > 3`       | `true`    |
| `<`      | Menor que                 | `5 < 3`       | `false`   |
| `>=`     | Maior ou igual            | `5 >= 5`      | `true`    |
| `<=`     | Menor ou igual            | `5 <= 4`      | `false`   |
| `==`     | Igual (valor)             | `5 == '5'`    | `true`    |
| `!=`     | Diferente (valor)         | `5 != '5'`    | `false`   |
| `===`    | Idêntico (valor + tipo)   | `5 === '5'`   | `false`   |
| `!==`    | Não idêntico (valor+tipo) | `5 !== '5'`   | `true`    |

### `==` vs `===` — Igualdade vs Identidade

- `==` compara apenas o **valor**, realizando conversão de tipo automaticamente
- `===` compara o **valor e o tipo** — não faz conversão

```js
var x = 5      // typeof x → 'number'
var y = '5'    // typeof y → 'string'

x == y    // true  (5 == '5', JS converte tipos)
x === y   // false (number !== string)
x != y    // false
x !== y   // true
```

> Use `===` e `!==` por padrão para evitar comportamentos inesperados de conversão de tipo.

---

## Operadores Lógicos

Combinam expressões booleanas:

| Operador | Nome        | Descrição                                         |
|----------|-------------|---------------------------------------------------|
| `!`      | Negação     | Inverte o valor booleano (`!true` → `false`)      |
| `&&`     | Conjunção   | `true` somente se **ambos** forem `true`          |
| `\|\|`   | Disjunção   | `true` se **pelo menos um** for `true`            |

```js
!true            // false
!false           // true

true && true     // true
true && false    // false
false && false   // false

true || false    // true
false || false   // false
true || true     // true
```

### Exemplos práticos

```js
idade >= 15 && idade <= 17        // a idade está entre 15 e 17?
estado == 'RJ' || estado == 'SP'  // o estado é RJ ou SP?
salário > 1500 && sexo != 'M'     // o salário é acima de 1500 e não é homem?

var a = 5
var b = 8
a > b && b % 2 == 0   // false (a > b já é false)
a <= b || b / 2 == 2  // true  (a <= b é true)
```

---

## Precedência Completa (com Relacionais e Lógicos)

Ordem de avaliação, da maior para a menor prioridade:

| Prioridade | Operador(es)                    |
|------------|---------------------------------|
| 1ª (maior) | `( )`                           |
| 2ª         | `**`                            |
| 3ª         | `*`  `/`  `%`                   |
| 4ª         | `+`  `-`                        |
| 5ª         | `>`  `<`  `>=`  `<=`  `==` etc. |
| 6ª         | `!`                             |
| 7ª         | `&&`                            |
| 8ª (menor) | `\|\|`                          |

---

## Operador Ternário

Forma compacta de expressar uma condição. Substitui um `if/else` simples.

**Sintaxe:**
```
condição ? valor_se_true : valor_se_false
```

```js
var média = 5.5
média > 7 ? 'APROVADO' : 'REPROVADO'   // 'REPROVADO'

média += 3   // média agora é 8.5
média > 7 ? 'APROVADO' : 'REPROVADO'   // 'APROVADO'
```

### Mais exemplos

```js
var x = 8
var res = x % 2 == 0 ? 5 : 9   // x é par? sim → res = 5

var idade = 19
var r = idade >= 18 ? 'MAIOR' : 'MENOR'  // r = 'MAIOR'
```