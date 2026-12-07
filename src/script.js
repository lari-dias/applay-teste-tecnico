
// Lista inicial de candidatos
let candidatosIniciais = [];

// Exibir mensagem de aviso
function exibirAviso(mensagem) {
  return Swal.fire({
    icon: "warning",
    title: "Atenção!",
    text: mensagem,
    confirmButtonText: "OK",
    confirmButtonColor: "#0d6efd",
    returnFocus: false
  });
}

// Exibir mensagem de erro
function exibirErro(mensagem) {
  return Swal.fire({
    icon: "error",
    title: "Ops! Ocorreu um erro",
    text: mensagem,
    confirmButtonText: "OK",
    confirmButtonColor: "#dc3545",
    returnFocus: false
  });
}

// Exibir mensagem de sucesso
function exibirSucesso(mensagem) {
  return Swal.fire({
    icon: "success",
    title: "Sucesso!",
    text: mensagem,
    confirmButtonText: "OK",
    confirmButtonColor: "#198754"
  });
}

// Controlar possíveis falhas na leitura do armazenamento
let armazenamentoDisponivel = true;

// Recuperar candidatos armazenados no Local Storage
function carregarCandidatos() {
  try {
    const dados = localStorage.getItem("candidatos");

    if (dados !== null) {
      const lista = JSON.parse(dados);

      // Verificar se os dados recuperados são um array
      if (!Array.isArray(lista)) {
        throw new Error("Lista de candidatos inválida.");
      }

      return lista;
    }

    return candidatosIniciais;

  } catch (erro) {
    armazenamentoDisponivel = false;

    console.error("Erro ao carregar candidatos:", erro);

    exibirErro("Não foi possível carregar os candidatos armazenados!");

    return candidatosIniciais;
  }
}

let candidatos = carregarCandidatos();

// Armazenar candidatos no Local Storage
function salvarLocalStorage(lista) {
  try {

    // Evitar sobrescrever dados que não puderam ser recuperados
    if (!armazenamentoDisponivel) {
      throw new Error("Armazenamento indisponível.");
    }

    localStorage.setItem(
      "candidatos",
      JSON.stringify(lista)
    );

  } catch (erro) {
    console.error("Erro ao armazenar candidatos:", erro);

    // Enviar o erro para a função responsável pela operação
    throw erro;
  }
}

// Aplicar máscaras de CPF e celular
function aplicarMascaras() {
  $("#cpf").mask("000.000.000-00");
  $("#celular").mask("(00) 00000-0000");
}

// Limpar os campos do formulário
function limparFormulario() {
  document.getElementById("id").value = "";
  document.getElementById("cpf").value = "";
  document.getElementById("nome").value = "";
  document.getElementById("celular").value = "";
  document.getElementById("email").value = "";
  document.getElementById("sexoMasculino").checked = true;
  document.getElementById("nascimento").value = "";
  document.getElementById("skillHtml").checked = false;
  document.getElementById("skillCss").checked = false;
  document.getElementById("skillJs").checked = false;
}

// Abrir modal de cadastro ou edição
function abrirModal(candidato) {

  // Limpar dados de operações anteriores
  limparFormulario();

  if (candidato) {
    document.getElementById("id").value = candidato.id;
    document.getElementById("cpf").value = candidato.cpf;
    document.getElementById("nome").value = candidato.nome;
    document.getElementById("celular").value = candidato.celular;
    document.getElementById("email").value = candidato.email;

    if (candidato.sexo == "Masculino") {
      document.getElementById("sexoMasculino").checked = true;
    } else {
      document.getElementById("sexoFeminino").checked = true;
    }

    document.getElementById("nascimento").value = candidato.nascimento.split("/").reverse().join("-");
    document.getElementById("skillHtml").checked = candidato.skills.html;
    document.getElementById("skillCss").checked = candidato.skills.css;
    document.getElementById("skillJs").checked = candidato.skills.js;

    // Formatar os dados carregados durante a edição
    $("#cpf").val($("#cpf").masked(candidato.cpf));
    $("#celular").val($("#celular").masked(candidato.celular));
  }

  // Permitir a interação com os alertas do SweetAlert2
  const modal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("candidatoModal"),
    { focus: false }
  );

  modal.show();
}

// Fechar o modal e limpar o formulário
function fecharModal() {
  const modal = bootstrap.Modal.getInstance(
    document.getElementById("candidatoModal")
  );

  // Retirar o foco do elemento ativo antes de fechar o modal
  document.activeElement?.blur();

  if (modal) {
    modal.hide();
  }

  limparFormulario();
}

// Calcular idade do candidato
function calcularIdade(nascimento) {
  const [dia, mes, ano] = nascimento.split("/").map(Number);

  const hoje = new Date();

  let idade = hoje.getFullYear() - ano;

  const diferencaMes = hoje.getMonth() + 1 - mes;

  // Verificar se o candidato ainda não fez aniversário neste ano
  if (
    diferencaMes < 0 ||
    (diferencaMes === 0 && hoje.getDate() < dia)
  ) {
    idade--;
  }

  return idade;
}

// Validar CPF pelos dígitos verificadores
function validarCPF(cpf) {

  // Verificar se o CPF possui 11 dígitos
  if (!/^\d{11}$/.test(cpf)) {
    return false;
  }

  // Impedir CPFs com todos os números iguais
  if (/^(\d)\1{10}$/.test(cpf)) {
    return false;
  }

  let soma = 0;

  // Calcular o primeiro dígito verificador
  for (let i = 0; i < 9; i++) {
    soma += Number(cpf[i]) * (10 - i);
  }

  let primeiroDigito = (soma * 10) % 11;

  if (primeiroDigito === 10) {
    primeiroDigito = 0;
  }

  if (primeiroDigito !== Number(cpf[9])) {
    return false;
  }

  soma = 0;

  // Calcular o segundo dígito verificador
  for (let i = 0; i < 10; i++) {
    soma += Number(cpf[i]) * (11 - i);
  }

  let segundoDigito = (soma * 10) % 11;

  if (segundoDigito === 10) {
    segundoDigito = 0;
  }

  if (segundoDigito !== Number(cpf[10])) {
    return false;
  }

  return true;
}

// Cadastrar ou editar candidato
function salvar() {

  let editando = false;

  try {
    let id = document.getElementById("id").value;

    // Identificar se a operação é cadastro ou edição
    editando = id !== "";

    // Recuperar CPF e celular sem os caracteres da máscara
    let cpf = $("#cpf").cleanVal();
    let celular = $("#celular").cleanVal();

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let nascimento = document.getElementById("nascimento").value.split("-").reverse().join("/");
    let sexo = document.getElementById("sexoMasculino").checked;
    let skillHtml = document.getElementById("skillHtml").checked;
    let skillCss = document.getElementById("skillCss").checked;
    let skillJs = document.getElementById("skillJs").checked;

    // Validar campos obrigatórios
    if (
      !cpf ||
      !nome.trim() ||
      !celular ||
      !email.trim() ||
      !nascimento
    ) {
      exibirAviso("Todos os campos são obrigatórios!");
      return;
    }

    // Validar nome completo
    if (nome.trim().split(/\s+/).length < 2) {
      exibirAviso("Informe o nome completo (nome e sobrenome)!");
      return;
    }

    // Validar idade do candidato
    const idade = calcularIdade(nascimento);

    if (idade <= 16) {
      exibirAviso("O candidato deve ter mais de 16 anos!");
      return;
    }

    // Validar habilidades do candidato
    if (!skillHtml && !skillCss && !skillJs) {
      exibirAviso("Selecione pelo menos uma habilidade!");
      return;
    }

    // Validar número de celular
    if (!/^[1-9]{2}9[0-9]{8}$/.test(celular)) {
      exibirAviso("Informe um número de celular válido com DDD!");
      return;
    }

    // Validar formato do e-mail
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      exibirAviso("Informe um e-mail válido!");
      return;
    }

    // Validar CPF
    if (!validarCPF(cpf)) {
      exibirAviso("Informe um CPF válido!");
      return;
    }

    // Verificar se o CPF já pertence a outro candidato
    const cpfExistente = candidatos.some(candidato =>
      candidato.cpf === cpf &&
      String(candidato.id) !== String(id)
    );

    if (cpfExistente) {
      exibirAviso("Este CPF já está cadastrado!");
      return;
    }

    let candidato = {
      id: editando ? id : new Date().getTime(),
      cpf: cpf,
      nome: nome.trim(),
      celular: celular,
      email: email.trim(),
      sexo: sexo ? "Masculino" : "Feminino",
      nascimento: nascimento,
      skills: {
        html: skillHtml,
        css: skillCss,
        js: skillJs
      }
    };

    // Criar uma cópia da lista antes de realizar alterações
    let listaAtualizada = [...candidatos];

    if (editando) {

      // Localizar a posição do candidato pelo ID
      const indice = listaAtualizada.findIndex(c =>
        String(c.id) === String(id)
      );

      // Verificar se o candidato foi encontrado
      if (indice === -1) {
        throw new Error("Candidato não encontrado.");
      }

      // Atualizar o candidato na lista temporária
      listaAtualizada[indice] = candidato;

    } else {

      // Adicionar o novo candidato à lista temporária
      listaAtualizada.push(candidato);
    }

    // Tentar armazenar a lista atualizada
    salvarLocalStorage(listaAtualizada);

    // Atualizar a lista principal somente após salvar com sucesso
    candidatos = listaAtualizada;

  } catch (erro) {
    console.error("Erro ao salvar candidato:", erro);

    exibirErro("Não foi possível salvar o candidato. Tente novamente!");

    return;
  }

  // Atualizar a interface após a gravação
  fecharModal();
  listarCandidatos();

  // Exibir mensagem conforme a operação realizada
  if (editando) {
    exibirSucesso("Candidato atualizado com sucesso!");
  } else {
    exibirSucesso("Candidato cadastrado com sucesso!");
  }
}

// Remover candidato da lista
async function removerCandidato(id) {
  try {

    // Solicitar confirmação antes de excluir
    const resultado = await Swal.fire({
      icon: "warning",
      title: "Confirmar exclusão?",
      text: "Tem certeza de que deseja remover este candidato?",
      showCancelButton: true,
      confirmButtonText: "Sim, remover",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      focusCancel: true
    });

    // Interromper a exclusão caso o usuário cancele
    if (!resultado.isConfirmed) {
      return;
    }

    // Criar uma nova lista sem o candidato selecionado
    const listaAtualizada = candidatos.filter(candidato =>
      String(candidato.id) !== String(id)
    );

    // Verificar se o candidato foi encontrado
    if (listaAtualizada.length === candidatos.length) {
      throw new Error("Candidato não encontrado.");
    }

    // Tentar armazenar a lista atualizada
    salvarLocalStorage(listaAtualizada);

    // Atualizar a lista principal somente após salvar com sucesso
    candidatos = listaAtualizada;

  } catch (erro) {
    console.error("Erro ao remover candidato:", erro);

    exibirErro("Não foi possível remover o candidato. Tente novamente!");

    return;
  }

  // Atualizar a tabela após a gravação
  listarCandidatos();

  // Exibir mensagem de sucesso
  exibirSucesso("Candidato removido com sucesso!");
}

// Exibir mensagem quando não houver candidatos
function exibirListaVazia(pesquisa = false) {
  const tabela = document.getElementById("table-body");

  const linha = document.createElement("tr");
  linha.className = "linha-vazia";

  const coluna = document.createElement("td");

  // Ocupar todas as nove colunas da tabela
  coluna.colSpan = 9;

  // Definir a mensagem conforme a situação
  coluna.innerHTML = pesquisa
    ? `
      <div class="lista-vazia" role="status">
        <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
        <h5>Nenhum candidato encontrado</h5>
        <p>Tente pesquisar utilizando outro termo.</p>
      </div>
    `
    : `
      <div class="lista-vazia" role="status">
        <i class="fa-solid fa-users" aria-hidden="true"></i>
        <h5>Nenhum candidato cadastrado</h5>
        <p>Clique em Novo Candidato para realizar um cadastro.</p>
      </div>
    `;

  linha.appendChild(coluna);
  tabela.appendChild(linha);
}

// Filtrar os candidatos conforme o campo de busca
function filtrarCandidatos() {
  const pesquisa = $("#search").val().trim().toLowerCase();

  // Remover mensagens de pesquisas anteriores
  $("#table-body .linha-vazia").remove();

  // Verificar se não existem candidatos cadastrados
  if (candidatos.length === 0) {
    exibirListaVazia();
    return;
  }

  let encontrados = 0;

  // Percorrer somente as linhas dos candidatos
  $("#table-body tr").each(function () {

    const texto = $(this).text().toLowerCase();

    // Verificar se a linha corresponde à pesquisa
    const corresponde = texto.includes(pesquisa);

    // Exibir ou ocultar a linha
    $(this).toggle(corresponde);

    // Contabilizar os candidatos encontrados
    if (corresponde) {
      encontrados++;
    }
  });

  // Exibir mensagem caso a pesquisa não encontre resultados
  if (encontrados === 0) {
    exibirListaVazia(true);
  }
}

// Listar candidatos na tabela
function listarCandidatos() {
  let tabela = document.getElementById("table-body");
  tabela.innerHTML = "";

  for (let candidato of candidatos) {
    let linha = document.createElement("tr");

    let colunaCpf = document.createElement("td");
    let colunaNome = document.createElement("td");
    let colunaCelular = document.createElement("td");
    let colunaEmail = document.createElement("td");
    let colunaSexo = document.createElement("td");
    let colunaNascimento = document.createElement("td");
    let colunaSkills = document.createElement("td");
    let colunaEditar = document.createElement("td");
    let colunaRemover = document.createElement("td");

    // Criação e estilização do botão Editar com Font Awesome
    let botaoEditar = document.createElement("button");

    botaoEditar.innerHTML =
      '<i class="fa-solid fa-pen-to-square me-1" aria-hidden="true"></i> Editar';

    botaoEditar.className = "btn btn-warning btn-sm";

    botaoEditar.onclick = function () {
      abrirModal(candidato);
    };

    // Criação e estilização do botão Remover com Font Awesome
    let botaoRemover = document.createElement("button");

    botaoRemover.innerHTML =
      '<i class="fa-solid fa-trash me-1" aria-hidden="true"></i> Remover';

    botaoRemover.className = "btn btn-danger btn-sm";

    // Executar a função de remoção pelo ID
    botaoRemover.onclick = function () {
      removerCandidato(candidato.id);
    };

    let arrSkills = [];

    if (candidato.skills.html) {
      arrSkills.push("HTML");
    }

    if (candidato.skills.css) {
      arrSkills.push("CSS");
    }

    if (candidato.skills.js) {
      arrSkills.push("JS");
    }

    // Exibir CPF e celular formatados na tabela
    colunaCpf.appendChild(document.createTextNode(
      $("#cpf").masked(candidato.cpf)
    ));

    colunaCelular.appendChild(document.createTextNode(
      $("#celular").masked(candidato.celular)
    ));

    colunaNome.appendChild(document.createTextNode(candidato.nome));
    colunaEmail.appendChild(document.createTextNode(candidato.email));
    colunaSexo.appendChild(document.createTextNode(candidato.sexo));
    colunaNascimento.appendChild(document.createTextNode(candidato.nascimento));
    colunaSkills.appendChild(document.createTextNode(arrSkills.join(", ")));
    colunaEditar.appendChild(botaoEditar);
    colunaRemover.appendChild(botaoRemover);

    linha.appendChild(colunaCpf);
    linha.appendChild(colunaNome);
    linha.appendChild(colunaCelular);
    linha.appendChild(colunaEmail);
    linha.appendChild(colunaSexo);
    linha.appendChild(colunaNascimento);
    linha.appendChild(colunaSkills);
    linha.appendChild(colunaEditar);
    linha.appendChild(colunaRemover);

    tabela.appendChild(linha);
  }

  // Aplicar o filtro após atualizar a tabela
  filtrarCandidatos();
}

// Executar quando o documento estiver pronto
$(document).ready(function () {

  try {

    const elementoModal = document.getElementById("candidatoModal");

    // Retirar o foco ao fechar o modal pelo X, Escape ou botão Fechar
    elementoModal.addEventListener("hide.bs.modal", function () {
      if (elementoModal.contains(document.activeElement)) {
        document.activeElement?.blur();
      }
    });

    // Inicializar as máscaras antes de listar os candidatos
    aplicarMascaras();
    listarCandidatos();

    // Executar a pesquisa sempre que o campo for alterado
    $("#search").on("input", function () {
      filtrarCandidatos();
    });

  } catch (erro) {
    console.error("Erro ao inicializar a aplicação:", erro);

    exibirErro("Não foi possível inicializar a aplicação!");
  }
});
