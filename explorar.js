// script.js

document.addEventListener("DOMContentLoaded", () => {
  
  // 🔍 Pesquisa dinâmica
  const searchInput = document.querySelector(".search input");
  const guideCards = document.querySelectorAll(".guide-card");
  const personCards = document.querySelectorAll(".person-card");

  searchInput.addEventListener("input", () => {
    const term = searchInput.value.toLowerCase();

    // Filtra guias
    guideCards.forEach(card => {
      const text = card.innerText.toLowerCase();
      card.style.display = text.includes(term) ? "block" : "none";
    });

    // Filtra pessoas
    personCards.forEach(card => {
      const text = card.innerText.toLowerCase();
      card.style.display = text.includes(term) ? "block" : "none";
    });
  });

  // 🎯 Filtro por categorias
  const categoryButtons = document.querySelectorAll(".category-list span, .category-list button");

  categoryButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const category = btn.innerText.toLowerCase();

      // Remove active de todos
      categoryButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      guideCards.forEach(card => {
        const tag = card.querySelector(".tag").innerText.toLowerCase();
        card.style.display = category === "todos" || tag === category ? "block" : "none";
      });
    });
  });

  // 👥 Botões de seguir/seguindo
  const followButtons = document.querySelectorAll(".follow, .following");

  followButtons.forEach(button => {
    button.addEventListener("click", () => {
      if (button.classList.contains("follow")) {
        button.classList.remove("follow");
        button.classList.add("following");
        button.textContent = "Seguindo";
      } else {
        button.classList.remove("following");
        button.classList.add("follow");
        button.textContent = "Seguir";
      }
    });
  });

});
