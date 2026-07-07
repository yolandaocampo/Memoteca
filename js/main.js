import ui from "./ui.js";
import api from "./api.js";

document.addEventListener("DOMContentLoaded", () => {
  ui.renderizarPensamentos();

  const formularioPensamento = document.getElementById("pensamento-form");
  formularioPensamento.addEventListener("submit", manipularSubmissaoFormulario);

  // Botão de cancelar implementado:
  const botaoCancelar = document.getElementById("botao-cancelar");
  botaoCancelar.addEventListener("click", limparFormulario);
});

// Função para limpar o formulário de forma segura
function limparFormulario() {
  document.getElementById("pensamento-form").reset();
  document.getElementById("pensamento-id").value = "";
}

async function manipularSubmissaoFormulario(event) {
  event.preventDefault();
  const id = document.getElementById("pensamento-id").value;
  const conteudo = document.getElementById("pensamento-conteudo").value;
  const autoria = document.getElementById("pensamento-autoria").value;

  try {
    if (id) {
      await api.editarPensamento({ id, conteudo, autoria });
    } else {
      await api.salvarPensamento({ conteudo, autoria });
    }
    ui.renderizarPensamentos();
    limparFormulario(); // Limpa o formulário automaticamente após o sucesso
  } catch {
    alert("Erro ao salvar pensamento");
  }
}
