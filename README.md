
# Teste Técnico Applay — Sistema de Cadastro de Candidatos

## Sobre o projeto

Este projeto foi desenvolvido como parte do processo seletivo para a vaga de estágio em programação na Applay.

O objetivo foi analisar uma aplicação existente de cadastro de candidatos, corrigir problemas, implementar os requisitos solicitados e desenvolver melhorias na interface, nas funcionalidades e na experiência do usuário.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Bootstrap
- jQuery
- jQuery Mask
- Local Storage
- SweetAlert2
- Font Awesome
- Git e GitHub

## Requisitos obrigatórios implementados

- [x] Melhoria do layout com Bootstrap.
- [x] Máscara de CPF.
- [x] Máscara de celular.
- [x] Estilização dos checkboxes de habilidades com Bootstrap.
- [x] Validação de CPF válido e único.
- [x] Validação de nome completo.
- [x] Validação de idade superior a 16 anos.
- [x] Seleção obrigatória de pelo menos uma habilidade.
- [x] Validação dos campos obrigatórios.
- [x] Persistência de dados no Local Storage.
- [x] Correção da funcionalidade de exclusão.

## Diferenciais implementados

- Ícones nos botões utilizando Font Awesome.
- Alertas personalizados com SweetAlert2.
- Identidade visual com CSS personalizado.
- Layout responsivo para computadores e dispositivos móveis.
- Validação do formato de celular e e-mail.
- Confirmação antes da exclusão de candidatos.
- Tratamento de erros com try/catch.
- Proteção dos dados em caso de falhas no armazenamento.
- Ajustes de semântica HTML e gerenciamento de foco.
- Mensagem quando não houver candidatos cadastrados.
- Mensagem quando a pesquisa não encontrar resultados.
- Manutenção do filtro de pesquisa após cadastro, edição e exclusão.

## Funcionalidades

O sistema permite realizar as quatro operações do CRUD:

| Operação | Descrição |
| --- | --- |
| Create | Cadastrar novos candidatos. |
| Read | Listar e pesquisar candidatos. |
| Update | Editar os dados dos candidatos. |
| Delete | Remover candidatos mediante confirmação. |

Todas as operações de alteração são integradas ao Local Storage, permitindo que os dados permaneçam armazenados após atualizar ou fechar o navegador.

## Validações

As validações foram implementadas utilizando JavaScript.

- **CPF:** verificação dos dígitos verificadores e da duplicidade.
- **Nome:** preenchimento de pelo menos nome e sobrenome.
- **Idade:** cálculo considerando a data de nascimento e a data atual.
- **Celular:** verificação do formato utilizando expressão regular.
- **E-mail:** verificação do formato utilizando expressão regular.
- **Habilidades:** seleção de pelo menos uma opção.
- **Campos obrigatórios:** impedimento do cadastro com informações ausentes.

Durante a edição, o próprio CPF do candidato não é considerado duplicado.

## Tratamento de erros

Foi implementado o tratamento de exceções com `try/catch` durante o cadastro, a edição, a exclusão e a recuperação dos dados.

As alterações são realizadas inicialmente em uma lista temporária. A lista principal é atualizada somente após a gravação bem-sucedida no Local Storage.

Essa abordagem evita que alterações malsucedidas sejam apresentadas como concluídas e preserva os dados anteriores em caso de falhas na gravação.

Também foram implementadas mensagens personalizadas para informar ao usuário quando uma operação não puder ser concluída.

## Imagens da aplicação

### Tela principal

Listagem de candidatos com campo de pesquisa e botões de cadastro, edição e exclusão.

![Tela principal](assets/tela-principal.png)

### Formulário de cadastro

Formulário com máscaras, campos obrigatórios e seleção de habilidades.

![Formulário de cadastro](assets/formulario.png)

### Alertas personalizados

Mensagens de feedback ao usuário utilizando SweetAlert2.

![Alerta de sucesso](assets/alerta-sucesso.png)

### Lista vazia

Mensagem de orientação apresentada quando não existem candidatos cadastrados.

![Lista vazia](assets/lista-vazia.png)

### Responsividade mobile

Interface adaptada para dispositivos móveis, com formulário responsivo e rolagem horizontal na tabela.

<p align="center">
  <img src="assets/mobile-1.png" alt="Lista de candidatos no celular" width="250">
  <img src="assets/mobile-2.png" alt="Formulário de cadastro no celular" width="250">
</p>

## Testes realizados

Foram realizados testes manuais para verificar:

- Cadastro, edição, listagem e exclusão.
- Máscaras de CPF e celular.
- Validações dos campos obrigatórios.
- CPF inválido e duplicado.
- Persistência após atualizar e reabrir o navegador.
- Confirmação e cancelamento de exclusões.
- Pesquisa de candidatos.
- Mensagens de lista vazia e busca sem resultados.
- Responsividade em computadores e dispositivos móveis.
- Navegação por teclado.
- Simulação de falhas na gravação do Local Storage.
- Simulação de falhas na leitura de dados.
- Recuperação dos dados após falhas simuladas.

As simulações de erros foram realizadas através do Console do DevTools, sem modificar permanentemente o código da aplicação.

## Estrutura do projeto

```text
applay-teste-tecnico/
├── assets/
│   ├── tela-principal.png
│   ├── formulario.png
│   ├── alerta-sucesso.png
│   ├── lista-vazia.png
│   ├── mobile-1.png
│   └── mobile-2.png
├── src/
│   ├── script.js
│   └── styles.css
├── index.html
└── README.md
```

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/lari-dias/applay-teste-tecnico.git
```

### 2. Acessar a pasta do projeto

```bash
cd applay-teste-tecnico
```

### 3. Executar a aplicação

- Abra a pasta do projeto no Visual Studio Code.
- Instale a extensão Live Server, caso ainda não possua.
- Clique com o botão direito no arquivo `index.html`.
- Selecione a opção `Open with Live Server`.

A aplicação será aberta no navegador.

Não é necessário instalar um banco de dados, configurar um servidor back-end ou executar o `npm install`.

É necessária uma conexão com a internet para carregar as bibliotecas utilizadas através de CDN.

## Armazenamento de dados

Os registros são armazenados localmente no navegador através do Local Storage.

O sistema inicia com uma lista vazia quando não existem registros armazenados no navegador.

Os candidatos podem ser cadastrados, editados, pesquisados e removidos diretamente pela interface da aplicação.

Por se tratar de um projeto demonstrativo, não é recomendado armazenar dados pessoais reais.

## Versionamento

Durante o desenvolvimento, as alterações foram organizadas em commits separados por funcionalidade.

Este repositório apresenta a versão final do projeto, disponibilizada para avaliação do teste técnico.

## Projeto original

O código inicial foi disponibilizado pela Applay como parte do desafio técnico.

- [Repositório original](https://github.com/lvdias98/teste-applay)

## Autora

**Larissa de Araujo Dias da Silva**

Estudante de Análise e Desenvolvimento de Sistemas e Desenvolvedora Full Stack.

- [GitHub](https://github.com/lari-dias)
- [LinkedIn](https://www.linkedin.com/in/alarissa-dias/)

---

Projeto desenvolvido para o processo seletivo de estágio em programação da Applay.
