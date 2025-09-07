import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA', 'RATO,NOVELO', 'Rex,Bebe');
    expect(resultado.lista[0]).toBe('Bebe - abrigo');
    expect(resultado.lista[1]).toBe('Rex - pessoa 1');
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER', 'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');
    expect(resultado.lista[0]).toBe('Bola - abrigo');
    expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
    expect(resultado.lista[2]).toBe('Mimi - abrigo');
    expect(resultado.lista[3]).toBe('Rex - abrigo');
    expect(resultado.lista.length).toBe(4);
    expect(resultado.erro).toBeFalsy();
  });

  test('Gato não deve ser adotado se algum animal adotado usou o mesmo brinquedo(Gatos não dividem brinquedos)', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('SKATE,RATO,BOLA', 'BOLA,LASER', 'Loco,Zero');
    expect(resultado.lista[0]).toBe('Loco - pessoa 1');
    expect(resultado.lista[1]).toBe('Zero - abrigo');
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test('Animal deve ficar no abrigo se usar algum brinquedo de um gato adotado(Gatos não dividem brinquedos)', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,SKATE', 'RATO,BOLA', 'Zero,Loco');
    expect(resultado.lista[0]).toBe('Loco - abrigo');
    expect(resultado.lista[1]).toBe('Zero - pessoa 2');
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test('Animal deve ficar no abrigo se as duas pessoas puderem adotar ele', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO,NOVELO', 'CAIXA,NOVELO', 'Bebe,Bola');
    expect(resultado.lista[0]).toBe('Bebe - abrigo');
    expect(resultado.lista[1]).toBe('Bola - abrigo');
    expect(resultado.erro).toBeFalsy();
  });

  test('Animal deve ficar no abrigo se a pessoa que o adotou já tiver adotado 3 animais)', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA', 'LASER,RATO,BOLA,CAIXA,NOVELO,SKATE', 'Rex,Bebe,Bola,Loco');
    expect(resultado.lista[0]).toBe('Bebe - pessoa 2');
    expect(resultado.lista[1]).toBe('Bola - pessoa 2');
    expect(resultado.lista[2]).toBe('Loco - abrigo');
    expect(resultado.lista[3]).toBe('Rex - pessoa 2');
    expect(resultado.lista.length).toBe(4);
    expect(resultado.erro).toBeFalsy();
  });

  test('Loco deve ignorar ordem dos brinquedos e ser adotado se tiver companhia(Outro animal adotado)', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA,SKATE', 'NOVELO,CAIXA', 'Rex,Loco');
    expect(resultado.lista[0]).toBe('Loco - pessoa 1');
    expect(resultado.lista[1]).toBe('Rex - pessoa 1');
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test('Loco deve ficar no abrigo se não tiver companhia e brinquedos não estiverem na ordem certa', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,SKATE', 'RATO,BOLA', 'Zero,Loco');
    expect(resultado.lista[0]).toBe('Loco - abrigo');
    expect(resultado.lista[1]).toBe('Zero - pessoa 2');
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test('Deve rejeitar parâmetros não string', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(123, 'RATO,BOLA', 'Rex');
    expect(resultado.erro).toBe('Entrada inválida. Os parâmetros devem ser textos com itens separados por vírgula.');
  });

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve rejeitar animal duplicado', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER', 'CAIXA, NOVELO', 'Mimi,Mimi');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve rejeitar brinquedo duplicado', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('LASER,BOLA,RATO,LASER', 'RATO,CAIXA', 'Fofo,Bola');
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve rejeitar brinquedo inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('LASER,BOLA,RATO', 'PEIXE,RATO', 'Fofo,Bola');
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  });
});
