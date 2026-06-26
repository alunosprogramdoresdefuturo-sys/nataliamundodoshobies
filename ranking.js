// script.js

// Espera o carregamento da página
document.addEventListener("DOMContentLoaded", () => {
  
  // Animação das barras do ranking
  const bars = document.querySelectorAll(".bar");
  bars.forEach(bar => {
    const finalHeight = bar.style.height;
    bar.style.height = "0px"; // começa do zero

    setTimeout(() => {
      bar.style.transition = "height 1s ease";
      bar.style.height = finalHeight; // anima até o valor final
    }, 300);
  });

  // Destaque no menu ativo
  const menuLinks = document.querySelectorAll(".menu a");
  menuLinks.forEach(link => {
    link.addEventListener("click", () => {
      menuLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  // Mensagem dinâmica no título
  const title = document.querySelector(".title p");
  const frases = [
    "Os criadores mais ativos do ano serão reconhecidos!",
    "Continue postando para subir no ranking 🚀",
    "Quem será o próximo líder?"
  ];
  let index = 0;

  setInterval(() => {
    index = (index + 1) % frases.length;
    title.textContent = frases[index];
  }, 4000);

});
