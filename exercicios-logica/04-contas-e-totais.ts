import { conferir } from './conferir.ts';

interface IProduto {
  nome: string;
  preco: number;
  quantidade: number;
}

interface ITarefa {
  nome: string;
  concluida: boolean;
}

// 1. Somar tudo
// Devolva a soma de todos os números. Lista vazia dá 0.
function somar(numeros: number[]) {
  // seu código aqui
}

conferir('1a. três números', somar([10, 5, 20]), 35);
conferir('1b. lista vazia', somar([]), 0);

// 2. Média
// Devolva a média das notas. Lista vazia dá 0.
function media(notas: number[]) {
  // seu código aqui
}

conferir('2a. duas notas', media([6, 9]), 7.5);
conferir('2b. sem notas', media([]), 0);

// 3. Total do carrinho
// Cada produto vale preço vezes quantidade. Devolva o total de tudo.
function totalDoCarrinho(produtos: IProduto[]) {
  // seu código aqui
}

conferir(
  '3. dois produtos',
  totalDoCarrinho([
    { nome: 'Caderno', preco: 20, quantidade: 2 },
    { nome: 'Caneta', preco: 3, quantidade: 5 },
  ]),
  55,
);

// 4. Desconto
// Compras acima de 200 ganham 10% de desconto. Devolva o valor final.
function aplicarDesconto(total: number) {
  // seu código aqui
}

conferir('4a. acima de 200', aplicarDesconto(300), 270);
conferir('4b. exatamente 200', aplicarDesconto(200), 200);

// 5. Resumo das tarefas
// Devolva um texto neste formato: '2 pendentes de 3'.
function resumoDasTarefas(tarefas: ITarefa[]) {
  // seu código aqui
}

conferir(
  '5a. uma concluída',
  resumoDasTarefas([
    { nome: 'Estudar', concluida: true },
    { nome: 'Treinar', concluida: false },
    { nome: 'Ler', concluida: false },
  ]),
  '2 pendentes de 3',
);
conferir('5b. nenhuma tarefa', resumoDasTarefas([]), '0 pendentes de 0');

// 6. Cérebro da calculadora
// O operador pode ser '+', '-', '*' ou '/'. Devolva o resultado.
// Se for dividir por zero, devolva 'Não dá para dividir por zero'.
function calcular(a: number, operador: string, b: number) {
  // seu código aqui
}

conferir('6a. soma', calcular(8, '+', 2), 10);
conferir('6b. subtração', calcular(8, '-', 2), 6);
conferir('6c. multiplicação', calcular(8, '*', 2), 16);
conferir('6d. divisão', calcular(8, '/', 2), 4);
conferir('6e. divisão por zero', calcular(8, '/', 0), 'Não dá para dividir por zero');
