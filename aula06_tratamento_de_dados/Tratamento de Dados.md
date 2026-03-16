# Aula 06 — Tratamento de Dados

## Comentários

Cada linguagem da tríade web tem sua própria sintaxe para comentários:

| Linguagem  | Uma linha         | Múltiplas linhas  |
|------------|-------------------|-------------------|
| HTML       | `<!-- -- >`       | `<!-- -- >`       |
| CSS        | `/* */`           | `/* */`           |
| JavaScript | `//`              | `/* */`           |

```js
// Comentário de uma linha em JS
/* Comentário de
   várias linhas em JS */
```

---

## Caixas de Diálogo do Navegador (`window`)

O objeto global `window` fornece três métodos para interagir com o usuário via pop-ups:

| Método               | Descrição                                      | Retorno              |
|----------------------|------------------------------------------------|----------------------|
| `window.alert(msg)`  | Exibe uma mensagem informativa                 | `undefined`          |
| `window.confirm(msg)`| Pergunta sim/não ao usuário                    | `true` ou `false`    |
| `window.prompt(msg)` | Solicita uma entrada de texto ao usuário       | `string` ou `null`   |

```js
window.alert("Seja bem vindo, " + nome + "!")
window.confirm("Está visualizando o site?")
var nome = window.prompt("Informe seu nome: ")
```

---

## Variáveis

Declaradas com `var`. O valor capturado por `window.prompt()` é sempre do tipo `string`.

```js
var nome = window.prompt("Informe seu nome: ")
```

---

## Concatenação vs. Soma com `+`

O operador `+` tem comportamento diferente dependendo dos tipos envolvidos:

- **`number + number`** → realiza **soma aritmética**
- **`string + qualquer coisa`** → realiza **concatenação**

```js
var s = n1 + n2  // soma, pois n1 e n2 são números
```

---

## Conversão de Tipos

Como `window.prompt()` retorna `string`, é necessário converter antes de operar matematicamente:

| Função              | Descrição                                       |
|---------------------|-------------------------------------------------|
| `Number(valor)`     | Converte para número (JS decide inteiro ou float)|
| `Number.parseInt()` | Converte explicitamente para inteiro            |
| `parseFloat(valor)` | Converte explicitamente para número decimal     |

```js
// Number()/String() JS decide, Number.parseInt() especifica
var n1 = parseFloat(window.prompt("Digite um número: "))
var n2 = parseFloat(window.prompt("Digite um número: "))
```

---

## Template Literals (Template Strings)

Usando **backticks** (`` ` ``), é possível embutir variáveis diretamente em strings com a sintaxe `${}`, evitando concatenações verbosas. Também é possível incluir tags HTML dentro dos backticks.

```js
window.alert(`A soma entre ${n1} e ${n2} é ${s}`)
// equivale a:
window.alert("A soma entre " + n1 + " e " + n2 + " é " + s)

// com HTML dentro
document.write(`Olá <strong>${nome}</strong>. Seu nome tem ${nome.length} letras<br>`)
```

---

## `document.write()`

Escreve conteúdo diretamente no corpo do HTML. Aceita texto e tags HTML.

```js
document.write(`Seu nome em maiusculas é <strong>${nome.toUpperCase()}</strong><br>`)
```

---

## Propriedades e Métodos de String

Toda string em JavaScript é um objeto e possui propriedades e métodos nativos:

| Propriedade / Método | Descrição                              | Exemplo                        |
|----------------------|----------------------------------------|--------------------------------|
| `.length`            | Retorna o número de caracteres         | `"João".length` → `4`          |
| `.toUpperCase()`     | Converte para letras maiúsculas        | `"joão".toUpperCase()` → `"JOÃO"` |
| `.toLowerCase()`     | Converte para letras minúsculas        | `"JOÃO".toLowerCase()` → `"joão"` |

```js
var nome = window.prompt("Informe o seu nome: ")
document.write(`Seu nome tem ${nome.length} letras<br>`)
document.write(`Maiúsculas: ${nome.toUpperCase()}<br>`)
document.write(`Minúsculas: ${nome.toLowerCase()}`)
```

---

## Formatação de Números

### `toFixed(n)` — casas decimais fixas

Retorna uma **string** com o número formatado com `n` casas decimais.

```js
var n1 = 1545.5
n1.toFixed(2)         // "1545.50"
```

### `.replace(de, para)` — troca separador decimal

Como `toFixed()` retorna uma string, é possível encadear `.replace()` para adaptar ao padrão brasileiro:

```js
n1.toFixed(2).replace('.', ',')   // "1545,50"
```

### `toLocaleString()` — formatação por localidade

Formata o número de acordo com as convenções de uma região. Aceita um locale e um objeto de opções.

```js
n1.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
// "R$ 1.545,50"

n1.toLocaleString('pt-BR', { style: 'currency', currency: 'USD' })
// "US$ 1.545,50"

n1.toLocaleString('pt-BR', { style: 'currency', currency: 'EUR' })
// "€ 1.545,50"
```

> O `toLocaleString()` é a forma mais completa e correta de formatar valores monetários, pois aplica automaticamente separadores de milhar, casas decimais e símbolo da moeda conforme a localidade.
