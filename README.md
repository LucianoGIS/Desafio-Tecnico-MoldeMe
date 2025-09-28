# Desafio de Lógica e Programação - Molde.me

Esta é uma solução para o desafio de estágio para Desenvolvedor Web da Molde.me.

## Objetivo

[cite_start]A aplicação web permite que o usuário adicione, visualize e remova medidas em uma tabela de forma interativa. [cite: 19]

## Tecnologias Utilizadas

* **HTML5**
* **CSS3**
* **JavaScript (ES6+)**

## Arquitetura e Princípios

[cite_start]O projeto foi desenvolvido seguindo a arquitetura **MVC (Model-View-Controller)** para garantir a separação de camadas, conforme solicitado. [cite: 41] [cite_start]Além disso, foram aplicados princípios de **Programação Orientada a Objetos (POO)** e **SOLID**. [cite: 41]

* **Model**: A classe `Measure` representa a estrutura de dados de uma medida.
* **View**: A classe `MeasureView` é responsável por toda a manipulação do DOM e pela apresentação dos dados.
* **Controller**: A classe `MeasureController` orquestra a comunicação entre o Model e a View, tratando as ações do usuário.

## Como Executar o Projeto

[cite_start]Nenhuma instalação adicional é necessária para este projeto, pois ele utiliza apenas tecnologias web padrão (HTML, CSS e JavaScript). [cite: 36]

1.  **Clone o repositório ou extraia o arquivo ZIP.**
2.  [cite_start]**Abra o arquivo `index.html` em qualquer navegador web moderno (Google Chrome, Firefox, etc.).** [cite: 32]

A aplicação estará pronta para uso.

## Funcionalidades

* [cite_start]Formulário para adicionar nome, valor e unidade de uma medida. [cite: 22, 23, 24, 25]
* [cite_start]Botão para adicionar a medida à tabela. [cite: 26, 30]
* [cite_start]Tabela que lista todas as medidas cadastradas. [cite: 27]
* [cite_start]Botão de remoção para cada medida na tabela. [cite: 31]
* [cite_start]Layout responsivo. [cite: 34]