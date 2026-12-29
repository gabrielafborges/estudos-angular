import { conferir } from './conferir.ts';

interface IContato {
  id: number;
  nome: string;
  favorito: boolean;
}

// Cada teste começa com esta lista. Repare que os ids não são 0, 1, 2.
function criarContatos(): IContato[] {
  return [
    { id: 10, nome: 'Ana', favorito: true },
    { id: 25, nome: 'Beto', favorito: false },
    { id: 31, nome: 'Caio', favorito: false },
  ];
}

// 1. Só os nomes
// Devolva uma lista só com os nomes.
function listarNomes(contatos: IContato[]) {
  // seu código aqui
}

conferir('1. nomes', listarNomes(criarContatos()), ['Ana', 'Beto', 'Caio']);

// 2. Nome pelo id
// Devolva o nome do contato com esse id. Se não existir, devolva 'não encontrado'.
function nomePeloId(contatos: IContato[], id: number) {
  // seu código aqui
}

conferir('2a. id 25', nomePeloId(criarContatos(), 25), 'Beto');
conferir('2b. id que não existe', nomePeloId(criarContatos(), 1), 'não encontrado');

// 3. Lugar pelo id
// Devolva o lugar na lista do contato com esse id.
function lugarPeloId(contatos: IContato[], id: number) {
  // seu código aqui
}

conferir('3a. id 10', lugarPeloId(criarContatos(), 10), 0);
conferir('3b. id 31', lugarPeloId(criarContatos(), 31), 2);

// 4. Favoritar
// Se o contato com esse id for favorito, deixa de ser. Se não for, vira.
// Mude o contato na própria lista. Não precisa devolver nada.
function alternarFavorito(contatos: IContato[], id: number) {
  // seu código aqui
}

const listaFavoritos = criarContatos();
alternarFavorito(listaFavoritos, 10);
alternarFavorito(listaFavoritos, 31);
conferir('4. Ana sai, Caio entra', listaFavoritos.map((c) => c.favorito), [false, false, true]);

// 5. Trocar o nome
// Troque o nome do contato com esse id, na própria lista.
// Se o nome novo estiver vazio ou só com espaços, não mude nada.
function trocarNome(contatos: IContato[], id: number, nomeNovo: string) {
  // seu código aqui
}

const listaNomes = criarContatos();
trocarNome(listaNomes, 25, 'Bruno');
trocarNome(listaNomes, 31, '   ');
conferir('5. só o Beto muda', listaNomes.map((c) => c.nome), ['Ana', 'Bruno', 'Caio']);

// 6. Excluir pelo id
// Devolva a lista sem o contato com esse id. Se o id não existir, a lista fica igual.
function excluirPeloId(contatos: IContato[], id: number) {
  // seu código aqui
}

conferir('6a. id 25', excluirPeloId(criarContatos(), 25), [
  { id: 10, nome: 'Ana', favorito: true },
  { id: 31, nome: 'Caio', favorito: false },
]);
conferir('6b. id que não existe', excluirPeloId(criarContatos(), 2), criarContatos());
