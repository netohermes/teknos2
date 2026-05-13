document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("newsletterForm");
  if (!form) return;

  function clearErrors() {
    document.querySelectorAll(".error-msg").forEach((el) => el.remove());
    document
      .querySelectorAll(".input-error")
      .forEach((el) => el.classList.remove("input-error"));
  }

  function showError(field, msg) {
    field.classList.add("input-error");
    const error = document.createElement("div");
    error.className = "error-msg";
    error.textContent = msg;
    field.parentElement.appendChild(error);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    let valid = true;

    // Nome: mínimo 2 palavras
    const nome = document.getElementById("nome");
    if (nome.value.trim().split(/\s+/).filter(Boolean).length < 2) {
      showError(nome, "Informe nome e sobrenome");
      valid = false;
    }

    // E-mail: regex
    const email = document.getElementById("email");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      showError(email, "E-mail inválido");
      valid = false;
    }

    // Pelo menos 1 interesse
    const interesses = document.querySelectorAll(
      'input[name="interesses"]:checked'
    );
    if (interesses.length === 0) {
      const group = document.querySelector(".interesses-group");
      showError(group, "Escolha pelo menos um interesse");
      valid = false;
    }

    // Termos
    const termos = document.getElementById("termos");
    if (!termos.checked) {
      showError(termos.parentElement, "Você precisa aceitar os termos");
      valid = false;
    }

    if (valid) {
      const successState = document.getElementById("successState");
      const successEmail = document.getElementById("successEmail");
      if (successEmail) successEmail.textContent = email.value.trim();
      form.style.display = "none";
      if (successState) successState.style.display = "block";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
});
