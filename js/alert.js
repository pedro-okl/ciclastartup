// Script para exibir o aviso automaticamente e permitir fechar
document.addEventListener("DOMContentLoaded", () => {
  const alerta = document.getElementById("alerta-backend");
  const fechar = document.getElementById("fechar-alerta");

  // Mostra o alerta e bloqueia o scroll
  alerta.classList.add("ativo");
  document.body.style.overflow = "hidden";

  fechar.addEventListener("click", () => {
    // Remove o alerta e volta o scroll
    alerta.classList.remove("ativo");
    document.body.style.overflow = "auto";

    // Redireciona para a página inicial
    window.location.href = "../html/index.html";
  });
});
