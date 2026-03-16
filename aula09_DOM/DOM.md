# Aula 09 — DOM (Document Object Model)

## O que é o DOM?

O **DOM** é uma representação em árvore de todos os elementos de uma página HTML. O JavaScript pode acessar e manipular qualquer elemento dessa árvore em tempo real, alterando conteúdo, estilos e estrutura da página sem recarregá-la.

O ponto de entrada é o objeto global `window.document` (ou simplesmente `document`).

```
window
  └── document
        ├── head
        └── body
              ├── h1
              ├── p
              ├── div#msg
              └── div.divs
```

---

## Técnicas de Seleção de Elementos

Existem 5 formas principais de selecionar elementos no DOM:

### 1. `getElementsByTagName(tag)` — por TagName

Retorna uma **coleção** (array-like) de todos os elementos com aquela tag. Use um índice para acessar um elemento específico.

```js
var p1 = window.document.getElementsByTagName("p")[1]
// seleciona o segundo <p> da página (índice 1)
```

### 2. `getElementById(id)` — por ID

Retorna o **único** elemento que possui aquele `id`. IDs devem ser únicos na página.

```js
var d = window.document.getElementById("msg")
// seleciona <div id="msg">
```

### 3. `getElementsByName(name)` — por Name

Retorna uma coleção de elementos que possuem o atributo `name` informado. Muito usado com campos de formulário.

```js
var campos = window.document.getElementsByName("usuario")
// seleciona todos os elementos com name="usuario"
```

### 4. `getElementsByClassName(classe)` — por ClassName

Retorna uma coleção de todos os elementos que possuem aquela classe CSS.

```js
var divs = window.document.getElementsByClassName("divs")
// seleciona todos os elementos com class="divs"
divs[0].style.background = "red"
```

### 5. `querySelector(seletor)` / `querySelectorAll(seletor)` — por seletor CSS

O método mais flexível. Aceita qualquer seletor CSS válido.  
- `querySelector` → retorna o **primeiro** match  
- `querySelectorAll` → retorna **todos** os matches

| Seletor        | Exemplo                         | Seleciona                      |
|----------------|---------------------------------|--------------------------------|
| `"tag"`        | `querySelector("p")`            | Primeiro `<p>`                 |
| `"#id"`        | `querySelector("#msg")`         | Elemento com `id="msg"`        |
| `".classe"`    | `querySelector(".divs")`        | Primeiro com `class="divs"`    |
| `"tag#id"`     | `querySelector("div#msg")`      | `<div id="msg">`               |
| `"tag.classe"` | `querySelector("div.divs")`     | Primeiro `<div class="divs">`  |

```js
var d   = window.document.querySelector("div#msg")    // por ID via querySelector
var dvs = window.document.querySelector("div.divs")   // por classe via querySelector
```

---

## Comparativo das Técnicas

| Método                       | Atributo usado | Retorno              |
|------------------------------|----------------|----------------------|
| `getElementsByTagName("p")`  | tag HTML       | coleção (array-like) |
| `getElementById("msg")`      | `id`           | elemento único       |
| `getElementsByName("campo")` | `name`         | coleção (array-like) |
| `getElementsByClassName("x")`| `class`        | coleção (array-like) |
| `querySelector(".x")`        | seletor CSS    | primeiro match       |
| `querySelectorAll(".x")`     | seletor CSS    | todos os matches     |

---

## Lendo e Alterando Conteúdo

### `innerText`

Lê ou define o **texto puro** do elemento, ignorando tags HTML internas.

```js
window.document.write(`innerText: ${p1.innerText}`)
// Aprendendo a usar o DOM em JavaScript.
```

### `innerHTML`

Lê ou define o **conteúdo HTML** do elemento, incluindo tags filhas.

```js
window.document.write(`innerHTML: ${p1.innerHTML}`)
// Aprendendo a usar o <strong>DOM</strong> em JavaScript.
```

---

## Alterando Estilos via JavaScript

Acesse a propriedade `.style` do elemento e defina qualquer propriedade CSS em **camelCase**.

```js
var corpo = window.document.body
corpo.style.background = "black"        // cor de fundo do body

p1.style.color = "blue"                 // cor do texto do parágrafo

var d = window.document.getElementById("msg")
d.style.background = "green"            // fundo do elemento #msg
d.innerText = "Estou aguardando..."     // altera o texto

var d   = window.document.querySelector("div#msg")
var dvs = window.document.querySelector("div.divs")
d.style.color = "black"
dvs.style.background = "red"
```

> Propriedades CSS com hífen são escritas em camelCase no JS:
> `background-color` → `.style.backgroundColor`
