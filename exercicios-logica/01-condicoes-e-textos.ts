import { conferir } from './conferir.ts';

// 1. Campo vazio
// Devolva true se o texto estiver vazio ou tiver só espaços. Senão, false.
function campoVazio(texto: string) {
  const textoLimpo = texto.trim();
  if(!textoLimpo){
    return true;
  }else{
    return false;
  }
}

conferir('1a. nada digitado', campoVazio(''), true);
conferir('1b. só espaços', campoVazio('   '), true);
conferir('1c. com texto', campoVazio(' estudar '), false);

// 2. Entrada na festa
// Só entra quem tem 18 anos ou mais E tem ingresso. Devolva true ou false.
function podeEntrar(idade: number, temIngresso: boolean) {
  if(idade >= 18 && temIngresso){
    return true//pode entrar 
  }else{
    return false;
  }
}

conferir('2a. 18 anos com ingresso', podeEntrar(18, true), true);
conferir('2b. 30 anos sem ingresso', podeEntrar(30, false), false);
conferir('2c. 17 anos com ingresso', podeEntrar(17, true), false);

// 3. Interruptor
// Recebe se a luz está ligada e devolve o contrário.
function apertarInterruptor(ligada: boolean) {
  return !ligada;
}

conferir('3a. estava ligada', apertarInterruptor(true), false);
conferir('3b. estava desligada', apertarInterruptor(false), true);

// 4. Situação do aluno
// 7 ou mais: 'aprovado'. De 5 até menos de 7: 'recuperação'. Menos de 5: 'reprovado'.
function situacaoDoAluno(nota: number) {
  if(nota >= 7){
    return `aprovado`
  }else if(nota >= 5 && nota < 7){
    return `recuperação`
  }else{
    return `reprovado`
  }
}

conferir('4a. nota 7', situacaoDoAluno(7), 'aprovado');
conferir('4b. nota 6.9', situacaoDoAluno(6.9), 'recuperação');
conferir('4c. nota 5', situacaoDoAluno(5), 'recuperação');
conferir('4d. nota 2', situacaoDoAluno(2), 'reprovado');




// 5. Arrumar o nome
// Tire os espaços das pontas e deixe só a primeira letra maiúscula.
function arrumarNome(nome: string) {
  // seu código aqui
  let nomeRefatorado = nome.trim();
  let nomeMinusculo = nomeRefatorado.toLocaleLowerCase();
  let stringFinal = nomeMinusculo[0].toLocaleUpperCase();
  let strCortada = nomeMinusculo.slice(1)
  return stringFinal + strCortada;
}

conferir('5a. tudo misturado', arrumarNome('  mARIA '), 'Maria');
conferir('5b. tudo minúsculo', arrumarNome('joão'), 'João');
