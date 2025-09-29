# Desafio de Lógica e Programação - Molde.me

Solução para o desafio de estágio para Desenvolvedor Web da Molde.me.

## Objetivo

A aplicação web permite que o usuário adicione, visualize e remova medidas em uma tabela de forma interativa. [cite: 19]

## Tecnologias Utilizadas

* **HTML5**
* **CSS3**
* **JavaScript (ES6+)**

## Arquitetura e Princípios

O projeto foi desenvolvido seguindo a arquitetura **MVC (Model-View-Controller)** para garantir a separação de camadas, conforme solicitado. Além disso, foram aplicados princípios de **Programação Orientada a Objetos (POO)** e **SOLID**.

* **Model**: A classe `Measure` representa a estrutura de dados de uma medida.
* **View**: A classe `MeasureView` é responsável por toda a manipulação do DOM e pela apresentação dos dados.
* **Controller**: A classe `MeasureController` orquestra a comunicação entre o Model e a View, tratando as ações do usuário.

## Como Executar o Projeto

Nenhuma instalação adicional é necessária para este projeto, pois ele utiliza apenas tecnologias web padrão (HTML, CSS e JavaScript).

1.  **Clone o repositório ou extraia o arquivo ZIP.**
2.  **Abra o arquivo `index.html` em qualquer navegador web moderno (Google Chrome, Firefox, etc.).**

A aplicação estará pronta para uso.

## Funcionalidades

* Formulário para adicionar nome, valor e unidade de uma medida.
* Botão para adicionar a medida à tabela.
* Tabela que lista todas as medidas cadastradas.
* Botão de remoção para cada medida na tabela.
* Layout responsivo.