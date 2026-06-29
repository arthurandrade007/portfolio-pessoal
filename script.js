const formulario = document.getElementById("formulario");
const nome = document.getElementById("nome");
const email = document.getElementById("email");
const mensagem = document.getElementById("mensagem");
const aviso = document.getElementById("aviso-formulario");

if (formulario) {
  formulario.addEventListener("submit", async function(evento) {
    evento.preventDefault();

    if (nome.value.trim() === "") {
      mostrarAviso("Preencha seu nome.", "erro");
      nome.focus();
      return;
    }

    if (email.value.trim() === "") {
      mostrarAviso("Preencha seu e-mail.", "erro");
      email.focus();
      return;
    }

    if (!validarEmail(email.value)) {
      mostrarAviso("Digite um e-mail válido.", "erro");
      email.focus();
      return;
    }

    if (mensagem.value.trim() === "") {
      mostrarAviso("Digite sua mensagem.", "erro");
      mensagem.focus();
      return;
    }

    mostrarAviso("Enviando mensagem...", "sucesso");

    const dadosFormulario = new FormData(formulario);

    try {
      const resposta = await fetch(formulario.action, {
        method: formulario.method,
        body: dadosFormulario,
        headers: {
          "Accept": "application/json"
        }
      });

      if (resposta.ok) {
        mostrarAviso("Mensagem enviada com sucesso!", "sucesso");
        formulario.reset();
      } else {
        mostrarAviso("Erro ao enviar. Tente novamente.", "erro");
      }
    } catch (erro) {
      mostrarAviso("Erro de conexão. Tente novamente.", "erro");
    }
  });
}

function validarEmail(emailDigitado) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailDigitado.trim());
}

function mostrarAviso(texto, tipo) {
  aviso.textContent = texto;
  aviso.classList.remove("erro", "sucesso");
  aviso.classList.add(tipo);
}