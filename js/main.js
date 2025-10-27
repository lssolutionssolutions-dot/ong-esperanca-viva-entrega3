// main.js
document.addEventListener("DOMContentLoaded", function () {
  console.log("Site da ONG Esperança Viva carregado com sucesso!");

  // === INTERAÇÃO ADICIONAL: BOTÃO VOLTAR AO TOPO ===
  const btnTopo = document.getElementById("btnTopo");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      btnTopo.style.display = "block";
    } else {
      btnTopo.style.display = "none";
    }
  });

  btnTopo.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});

