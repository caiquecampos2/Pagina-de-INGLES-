const botao = document.getElementById("vol");

function atualizarBotaoTopo() {
  botao.hidden = window.scrollY <= 100;
}

window.addEventListener("scroll", atualizarBotaoTopo, { passive: true });
botao.addEventListener("click", function() {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

atualizarBotaoTopo();
 