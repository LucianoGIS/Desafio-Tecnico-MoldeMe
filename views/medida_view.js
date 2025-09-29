class VisualizacaoMedidas {
    constructor() {
        this.formulario = document.getElementById('formulario-medidas');
        this.inputNome = document.getElementById('nome');
        this.inputValor = document.getElementById('valor');
        this.inputUnidade = document.getElementById('unidade');
        this.corpoTabela = document.querySelector('#tabela-medidas tbody');
    }

    obterDadosFormulario() {
        return {
            nome: this.inputNome.value,
            valor: parseFloat(this.inputValor.value),
            unidade: this.inputUnidade.value
        };
    }

    resetarFormulario() {
        this.formulario.reset();
    }

    renderizarMedidas(medidas) {
        this.corpoTabela.innerHTML = '';
        medidas.forEach(medida => {
            const linha = document.createElement('tr');
            linha.innerHTML = `
                <td>${medida.nome}</td>
                <td>${medida.valor}</td>
                <td>${medida.unidade}</td>
                <td><button class="botao-remover" data-id="${medida.id}">Remover</button></td>
            `;
            this.corpoTabela.appendChild(linha);
        });
    }

    vincularAdicionarMedida(manipulador) {
        this.formulario.addEventListener('submit', evento => {
            evento.preventDefault();
            const dados = this.obterDadosFormulario();
            if (dados.nome && !isNaN(dados.valor)) {
                manipulador(dados);
            }
        });
    }

    vincularRemoverMedida(manipulador) {
        this.corpoTabela.addEventListener('click', evento => {
            if (evento.target.classList.contains('botao-remover')) {
                const id = parseInt(evento.target.getAttribute('data-id'));
                manipulador(id);
            }
        });
    }
}