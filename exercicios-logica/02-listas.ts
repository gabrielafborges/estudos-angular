import { conferir } from './conferir.ts';

// 1. Está na lista?
// Devolva true se o nome estiver na lista de convidados. Senão, false.
function foiConvidado(convidados: string[], nome: string) {
  // seu código aqui
}

conferir('1a. está na lista', foiConvidado(['Ana', 'Beto'], 'Beto'), true);
conferir('1b. não está', foiConvidado(['Ana', 'Beto'], 'Caio'), false);

// 2. Qual é o lugar?
// Devolva o lugar da fruta na lista. O primeiro lugar é o 0.
function lugarDaFruta(frutas: string[], fruta: string) {
  // seu código aqui
}

conferir('2a. primeira', lugarDaFruta(['maçã', 'uva', 'pera'], 'maçã'), 0);
conferir('2b. última', lugarDaFruta(['maçã', 'uva', 'pera'], 'pera'), 2);

// 3. O último da fila
// Devolva o último item. A lista pode ter qualquer tamanho.
function ultimoDaFila(fila: string[]) {
  // seu código aqui
}

conferir('3a. fila de 3', ultimoDaFila(['Ana', 'Beto', 'Caio']), 'Caio');
conferir('3b. fila de 1', ultimoDaFila(['Ana']), 'Ana');

// 4. Só os pares
// Devolva uma lista só com os números pares.
// Pense: o que sobra quando você divide um número par por 2?
function soOsPares(numeros: number[]) {
  // seu código aqui
}

conferir('4a. misturados', soOsPares([1, 2, 3, 4, 6]), [2, 4, 6]);
conferir('4b. nenhum par', soOsPares([1, 3]), []);

// 5. Aumento de preço
// Todos os preços sobem 5 reais. Devolva a lista com os preços novos.
function aumentarPrecos(precos: number[]) {
  // seu código aqui
}

conferir('5. todos sobem', aumentarPrecos([10, 20, 35]), [15, 25, 40]);

// 6. Tirar da lista
// Devolva a lista sem o item. Se ele não estiver lá, a lista fica igual.
function tirarDaLista(lista: string[], item: string) {
  // seu código aqui
}

conferir('6a. do meio', tirarDaLista(['arroz', 'feijão', 'café'], 'feijão'), ['arroz', 'café']);
conferir('6b. item que não existe', tirarDaLista(['arroz', 'café'], 'leite'), ['arroz', 'café']);
