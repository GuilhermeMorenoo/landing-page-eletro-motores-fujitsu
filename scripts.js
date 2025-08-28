const imagens = document.querySelectorAll(".carrossel img");
    let indice = 0;

    function trocarImagem() {
      imagens[indice].classList.remove("active");
      indice = (indice + 1) % imagens.length;
      imagens[indice].classList.add("active");
    }

    setInterval(trocarImagem, 3000); // troca a cada 3 segundos

    // Seleciona o botão
const topo = document.getElementById("topo");

// Mostra o botão quando o usuário rolar 200px para baixo
window.onscroll = function() {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    topo.style.display = "block";
  } else {
    topo.style.display = "none";
  }
};

// Volta suavemente ao topo quando clicar
topo.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});