# Projetos em Angular

Um projeto só, com um componente para cada exercício. Dentro da pasta `exercicios-logica`:

```bash
ng new mini-projetos
```

Entre na pasta criada e gere um componente por exercício:

```bash
ng generate component components/contador
```

Faça na ordem. Primeiro a lógica funcionando, depois o visual.

## 1. Contador

**Treina:** clique, variável na tela, condição.

- [ ] Mostra um número que começa em 0
- [ ] Botões de somar 1, diminuir 1 e zerar
- [ ] Nunca fica menor que 0
- [ ] O número muda de cor quando passa de 10

**Teste:** clique em diminuir com o contador em 0.

## 2. Calculadora

**Treina:** `ngModel`, condições, conversão de texto em número.

- [ ] Dois campos de número e a escolha da operação (+, -, *, /)
- [ ] Botão que mostra o resultado
- [ ] Botão que limpa tudo
- [ ] Mensagem na tela ao dividir por zero, sem `alert`
- [ ] Mensagem na tela se algum campo estiver vazio

**Teste:** 2 + 3 tem que dar 5, e não 23. Se der 23, o que está sendo somado?

**Desafio:** troque os campos por um teclado de botões, como uma calculadora de verdade.

## 3. Lista de compras

**Treina:** lista de objetos, soma, exclusão.

- [ ] Adiciona produto com nome, preço e quantidade
- [ ] Não aceita nome vazio, nem preço ou quantidade menor ou igual a 0
- [ ] Botões de + e - na quantidade de cada produto
- [ ] Remove um produto
- [ ] Mostra o total da compra, sempre atualizado
- [ ] Mostra uma mensagem quando a lista está vazia

**Teste:** remova o produto do meio e confira se o total está certo.

## 4. Agenda de contatos

**Treina:** busca, edição, favoritos.

- [ ] Adiciona contato com nome e telefone
- [ ] Marca e desmarca como favorito
- [ ] Edita o nome e o telefone de um contato
- [ ] Remove um contato
- [ ] Campo de busca que filtra pelo nome, sem diferenciar maiúsculas de minúsculas

**Teste:** busque um nome, apague a busca e veja se todos os contatos voltam.

## 5. To-do do zero

**Treina:** tudo junto, de memória.

Faça sem abrir o `todo-list`. Compare os dois só no final.

- [ ] Adiciona, marca, desmarca e remove tarefas
- [ ] Não aceita tarefa vazia nem só com espaços
- [ ] Adiciona também com a tecla Enter
- [ ] Mostra "2 pendentes de 3"
- [ ] Filtros: todas, pendentes e concluídas
- [ ] Botão que remove todas as concluídas
- [ ] As tarefas continuam lá depois de atualizar a página (`localStorage`)

**Teste:** com o filtro em "pendentes", remova uma tarefa e volte para "todas". Só ela deve ter sumido.
