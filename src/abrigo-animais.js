class AbrigoAnimais {
  constructor() {
    this.animais = {
      'Rex': { especie: 'cão', brinquedos: ['RATO', 'BOLA'] },
      'Mimi': { especie: 'gato', brinquedos: ['BOLA', 'LASER'] },
      'Fofo': { especie: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      'Zero': { especie: 'gato', brinquedos: ['RATO', 'BOLA'] },
      'Bola': { especie: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      'Bebe': { especie: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      'Loco': { especie: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };


    this.brinquedosValidos = new Set();
    for (const animal in this.animais) {
      this.animais[animal].brinquedos.forEach(brinquedo => {
        this.brinquedosValidos.add(brinquedo);
      });
    }
  }

  validarAnimais(animaisArray) {
    if (new Set(animaisArray).size !== animaisArray.length) return false;
    for (const nome of animaisArray) {
      if (!this.animais[nome]) return false;
    }
    return true;
  }

  validarBrinquedos(brinquedosArray) {
    if (new Set(brinquedosArray).size !== brinquedosArray.length) return false;
    if (brinquedosArray.some(b => !this.brinquedosValidos.has(b))) return false;
    return true;
  }

  verificarSequenciaBrinquedos(sequenciaNecessaria, brinquedosPessoa) {
    let indiceNecessario = 0;
    for (const brinquedo of brinquedosPessoa) {
      if (brinquedo === sequenciaNecessaria[indiceNecessario]) {
        indiceNecessario++;
        if (indiceNecessario === sequenciaNecessaria.length) return true;
      }
    }
    return false;
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {

    //Regras de entrada, retorna feedback amigável ao usuário em caso de input incorreto.
    if (typeof brinquedosPessoa1 !== 'string' ||
      typeof brinquedosPessoa2 !== 'string' ||
      typeof ordemAnimais !== 'string') {
      return { erro: 'Entrada inválida. Os parâmetros devem ser textos com itens separados por vírgula.' };
    }

    const arrayBrinquedosPessoa1 = brinquedosPessoa1.split(",");
    const arrayBrinquedosPessoa2 = brinquedosPessoa2.split(",");
    const arrayOrdemAnimais = ordemAnimais.split(",");

    if (!this.validarAnimais(arrayOrdemAnimais)) {
      return { erro: 'Animal inválido' };
    }

    if (!this.validarBrinquedos(arrayBrinquedosPessoa1) ||
      !this.validarBrinquedos(arrayBrinquedosPessoa2)) {
      return { erro: 'Brinquedo inválido' };
    }

    const resultado = [];
    const animaisAdotadosPessoa1 = [];
    const animaisAdotadosPessoa2 = [];
    const brinquedosUsadosPessoa1 = new Set();
    const brinquedosUsadosPessoa2 = new Set();

    for (const nomeAnimal of arrayOrdemAnimais) {
      const animal = this.animais[nomeAnimal];
      let adotadoPor = 'abrigo';

      let pessoa1PodeAdotar = animaisAdotadosPessoa1.length < 3 && this.verificarSequenciaBrinquedos(animal.brinquedos, arrayBrinquedosPessoa1);
      let pessoa2PodeAdotar = animaisAdotadosPessoa2.length < 3 && this.verificarSequenciaBrinquedos(animal.brinquedos, arrayBrinquedosPessoa2);

      //Regra especial para Loco
      if (nomeAnimal === 'Loco') {
        if (animaisAdotadosPessoa1.length > 0) {
          pessoa1PodeAdotar = animaisAdotadosPessoa1.length < 3 &&
            animal.brinquedos.every(brinquedo => arrayBrinquedosPessoa1.includes(brinquedo));
        }
        if (animaisAdotadosPessoa2.length > 0) {
          pessoa2PodeAdotar = animaisAdotadosPessoa2.length < 3 &&
            animal.brinquedos.every(brinquedo => arrayBrinquedosPessoa2.includes(brinquedo));
        }
      }

      //Regra gatos não dividem brinquedos
      if (animal.especie === 'gato') {
        pessoa1PodeAdotar = pessoa1PodeAdotar && !animal.brinquedos.some(brinquedo => brinquedosUsadosPessoa1.has(brinquedo));
        pessoa2PodeAdotar = pessoa2PodeAdotar && !animal.brinquedos.some(brinquedo => brinquedosUsadosPessoa2.has(brinquedo));
      }

      // Se ambas pessoas podem adotar o mesmo animal valor de adotadoPor se mantem = 'abrigo', seguindo a regra
      if (pessoa1PodeAdotar && !pessoa2PodeAdotar) {
        adotadoPor = 'pessoa 1';
        animaisAdotadosPessoa1.push(nomeAnimal);
        animal.brinquedos.forEach(brinquedo => brinquedosUsadosPessoa1.add(brinquedo));
      }
      if (pessoa2PodeAdotar && !pessoa1PodeAdotar) {
        adotadoPor = 'pessoa 2';
        animaisAdotadosPessoa2.push(nomeAnimal);
        animal.brinquedos.forEach(brinquedo => brinquedosUsadosPessoa2.add(brinquedo));
      }
      resultado.push(`${nomeAnimal} - ${adotadoPor}`);
    }

    return { lista: resultado.sort() };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
