// captura o formulário
const form = document.querySelector(".cadastro-form");

form.addEventListener("submit", function(event) {
  event.preventDefault(); // evita envio automático

  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value.trim();
  const feedback = document.getElementById("feedback");

  // validações básicas
  if (email === "" || senha === "") {
    feedback.textContent = "Por favor, preencha todos os campos.";
    feedback.style.color = "red";
    return;
  }

  if (!email.includes("@")) {
    feedback.textContent = "Digite um e-mail válido.";
    feedback.style.color = "red";
    return;
  }

  if (senha.length < 6) {
    feedback.textContent = "A senha deve ter pelo menos 6 caracteres.";
    feedback.style.color = "red";
    return;
  }

  // se passou nas validações
  feedback.textContent = "Cadastro realizado com sucesso!";
  feedback.style.color = "green";

  // aqui você poderia redirecionar para outra página:
  // location.href = "login.html";
});

