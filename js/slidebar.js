document.addEventListener("DOMContentLoaded", () => {
  const abrirMenu = document.getElementById("abrir-menu");
  const fecharMenu = document.getElementById("fechar-menu");
  const menu = document.getElementById("menu-lateral");

  abrirMenu.addEventListener("click", () => {
    menu.classList.add("ativo");
    document.body.classList.add("menu-aberto");
  });

  fecharMenu.addEventListener("click", () => {
    menu.classList.remove("ativo");
    document.body.classList.remove("menu-aberto");
  });
});
