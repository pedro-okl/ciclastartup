const abrirMenu = document.getElementById("abrir-menu");
const fecharMenu = document.getElementById("fechar-menu");
const menuOpcoes = document.getElementById("menu-opcoes");

// Abrir menu
abrirMenu.addEventListener("click", (e) => {
  e.preventDefault();
  menuOpcoes.classList.add("ativo");
  document.body.style.overflow = "hidden"; // 🔒 trava o scroll
});

// Fechar no X
fecharMenu.addEventListener("click", () => {
  menuOpcoes.classList.remove("ativo");
  document.body.style.overflow = ""; // 🔓 libera o scroll
});

// Fechar clicando fora
menuOpcoes.addEventListener("click", (e) => {
  if (e.target === menuOpcoes) {
    menuOpcoes.classList.remove("ativo");
    document.body.style.overflow = ""; // 🔓 libera também
  }
});
