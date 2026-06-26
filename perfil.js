// script.js

document.addEventListener("DOMContentLoaded", () => {
  // Alternar abas
  const tabs = document.querySelectorAll(".tabs button");
  const emptyPosts = document.querySelector(".empty-posts");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      // Remove classe ativa de todas as abas
      tabs.forEach(t => t.classList.remove("active"));
      // Adiciona classe ativa na aba clicada
      tab.classList.add("active");

      // Exibe conteúdo correspondente
      if (tab.textContent === "Postagens") {
        emptyPosts.style.display = "block";
      } else {
        emptyPosts.style.display = "none";

        // Cria seção "Sobre" dinamicamente
        let aboutSection = document.querySelector(".about-section");
        if (!aboutSection) {
          aboutSection = document.createElement("section");
          aboutSection.classList.add("about-section");
          aboutSection.innerHTML = `
            <h2>Sobre Catarina</h2>
            <p>Catarina é apaixonada por hobbies e adora compartilhar experiências com a comunidade.</p>
          `;
          document.querySelector(".container").appendChild(aboutSection);
        }
      }
    });
  });

  // Mini perfil dropdown
  const profileMini = document.querySelector(".profile-mini");
  profileMini.addEventListener("click", () => {
    alert("Abrir opções de perfil (Configurações, Sair, etc.)");
  });
});
