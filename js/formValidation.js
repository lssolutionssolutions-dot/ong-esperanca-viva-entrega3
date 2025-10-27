// === VALIDAÇÃO DE FORMULÁRIO (GLOBAL PARA SPA) ===
window.attachFormValidation = function attachFormValidation() {
  const form = document.getElementById("cadastroForm");
  if (!form) return; // se não estiver na página, sai

  const msg = document.getElementById("msg");

  // evita duplicar listeners
  if (form.dataset.bound === "1") return;
  form.dataset.bound = "1";

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome")?.value.trim() || "";
    const email = document.getElementById("email")?.value.trim() || "";
    const mensagem = document.getElementById("mensagem")?.value.trim() || "";

    // === Validação de campos ===
    if (!nome || !email || !mensagem) {
      msg.textContent = "⚠️ Preencha todos os campos corretamente!";
      msg.className = "error";
      return;
    }

    // === Armazena no localStorage ===
    localStorage.setItem("cadastroVoluntario", JSON.stringify({ nome, email, mensagem }));

    // === Mensagem de sucesso ===
    msg.textContent = "✅ Cadastro realizado com sucesso!";
    msg.className = "success";

    // limpa os campos depois de 2 segundos
    setTimeout(() => {
      form.reset();
      msg.textContent = "";
    }, 2000);
  });
};

// executa quando a página é carregada fora do SPA
document.addEventListener("DOMContentLoaded", () => window.attachFormValidation());
