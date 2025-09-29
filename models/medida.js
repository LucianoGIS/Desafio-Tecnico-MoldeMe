class Medida {
    constructor(nome, valor, unidade) {
        this.id = Date.now();
        this.nome = nome;
        this.valor = valor;
        this.unidade = unidade;
    }
}