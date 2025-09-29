class ControladorMedidas {
    constructor() {
        this.medidas = [];
        this.visualizacao = new VisualizacaoMedidas();

        this.visualizacao.vincularAdicionarMedida(this.manipularAdicionarMedida.bind(this));
        this.visualizacao.vincularRemoverMedida(this.manipularRemoverMedida.bind(this));

        this.atualizarVisualizacao();
    }

    manipularAdicionarMedida(dados) {
        const novaMedida = new Medida(dados.nome, dados.valor, dados.unidade);
        this.medidas.push(novaMedida);
        this.atualizarVisualizacao();
        this.visualizacao.resetarFormulario();
    }

    manipularRemoverMedida(id) {
        this.medidas = this.medidas.filter(medida => medida.id !== id);
        this.atualizarVisualizacao();
    }

    atualizarVisualizacao() {
        this.visualizacao.renderizarMedidas(this.medidas);
    }
}