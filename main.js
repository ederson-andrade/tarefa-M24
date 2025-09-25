class Produto {
  constructor(nome, preco, estoque) {
    this.nome = nome;
    this.preco = preco;
    this.estoque = estoque;
  }
}

class OculosSol extends Produto {
  constructor(nome, preco, estoque, protecaoUV) {
    super(nome, preco, estoque);
    this.protecaoUV = protecaoUV;
  }

  info() {
    return ` Nome: Óculos de Sol ${this.nome}\n Preço: R$${this.preco}\n Estoque: ${this.estoque}\n Proteção: UV: ${this.protecaoUV}\n`;
  }
}

class OculosGrau extends Produto {
  constructor(nome, preco, estoque, grau) {
    super(nome, preco, estoque);
    this.grau = grau;
  }

  info() {
    return ` Nome: Óculos de Grau ${this.nome}\n Preço: R$${this.preco}\n Estoque: ${this.estoque}\n Grau: ${this.grau}\n`;
  }
}

const oculos1 = new OculosSol("preto", 540, 10, "90%");
console.log(oculos1.info());
const Rayban = new OculosSol("rayban", 1000, 1, "90%");
console.log(Rayban.info());
const grau1 = new OculosGrau("okeley", 4000, 5, "100%");
console.log(grau1.info());
