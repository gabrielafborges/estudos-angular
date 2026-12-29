# Exercícios de lógica

Prática da lógica usada no dia a dia: textos, condições, listas, objetos e contas. Depois, pequenos projetos em Angular que juntam tudo.

## Ordem

- [ ] [01 - Condições e textos](01-condicoes-e-textos.ts)
- [ ] [02 - Listas](02-listas.ts)
- [ ] [03 - Objetos e ids](03-objetos-e-ids.ts)
- [ ] [04 - Contas e totais](04-contas-e-totais.ts)
- [ ] [Projetos em Angular](projetos.md)

## Como resolver

1. Abra o arquivo e escreva no lugar de `// seu código aqui`.
2. Rode dentro desta pasta:

   ```bash
   node 01-condicoes-e-textos.ts
   ```

3. Cada linha mostra ✅ ou ❌, com o que era esperado e o que chegou.

No começo tudo aparece com ❌. Não mude as linhas com `conferir`: são elas que testam o código.

## Antes de escrever código

1. O que a função **recebe**?
2. O que ela precisa **devolver** ou **mudar**?
3. Como eu faria isso com papel e caneta? Escreva em uma frase.
4. Só então passe a frase para código.

## Se travar

Tente por uns 15 minutos antes de olhar esta tabela.

| Preciso... | Procure por |
|---|---|
| tirar espaços das pontas de um texto | `trim` |
| deixar tudo maiúsculo ou minúsculo | `toUpperCase`, `toLowerCase` |
| pegar um pedaço de um texto | `slice` |
| inverter `true` e `false` | `!` |
| saber se um item está na lista | `includes` |
| saber o lugar de um item | `indexOf` |
| saber o lugar usando uma regra | `findIndex` |
| achar um item usando uma regra | `find` |
| ficar só com alguns itens | `filter` |
| transformar todos os itens | `map` |
| tirar um item pelo lugar | `splice` |
| juntar tudo em um valor só | `for...of` ou `reduce` |
| escolher entre várias opções | `if / else if` ou `switch` |

Lembrete: **id não é lugar**. O lugar começa em 0 e muda quando algo sai da lista. O id é sempre o mesmo.
