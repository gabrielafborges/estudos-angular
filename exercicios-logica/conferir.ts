export function conferir(nome: string, recebido: unknown, esperado: unknown) {
  const certo = JSON.stringify(recebido) === JSON.stringify(esperado);

  if (certo) {
    console.log('✅', nome);
  } else {
    console.log('❌', nome);
    console.log('   esperado:', esperado);
    console.log('   recebido:', recebido);
  }
}
