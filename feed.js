// captura o botão "Carregar Mais Posts"
const loadButton = document.querySelector(".load-more button");
const feed = document.querySelector(".feed");

// Função para adicionar interatividade aos botões de ação
function addPostActions(postElement) {
  const likeBtn = postElement.querySelector(".like-btn");
  const commentBtn = postElement.querySelector(".comment-btn");
  const shareBtn = postElement.querySelector(".share-btn");

  // Curtida com toggle
  likeBtn.addEventListener("click", () => {
    let icon = likeBtn.querySelector("i");
    let count = parseInt(likeBtn.textContent.replace(/\D/g, ""));

    if (icon.classList.contains("fa-regular")) {
      icon.classList.replace("fa-regular", "fa-solid");
      icon.classList.add("liked");
      count++;
    } else {
      icon.classList.replace("fa-solid", "fa-regular");
      icon.classList.remove("liked");
      count--;
    }

    likeBtn.innerHTML = `<i class="${icon.className}"></i> ${count}`;
  });

  // Comentário
  commentBtn.addEventListener("click", () => {
    let count = parseInt(commentBtn.textContent.replace(/\D/g, ""));
    count++;
    commentBtn.innerHTML = `<i class="fa-regular fa-comment"></i> ${count}`;
    alert("Você comentou neste post!");
  });

  // Compartilhamento
  shareBtn.addEventListener("click", () => {
    alert("Post compartilhado com sucesso!");
  });
}

// Adiciona interatividade aos posts já existentes
document.querySelectorAll(".post").forEach(post => addPostActions(post));

loadButton.addEventListener("click", function() {
  // cria um novo post dinamicamente
  const newPost = document.createElement("article");
  newPost.classList.add("post");

  newPost.innerHTML = `
    <div class="post-top">
      <div class="user">
        <img src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=400" alt="">
        <div class="user-info">
          <h3>João Pedro</h3>
          <p>@joaopedro</p>
          <span>12/06/2026</span>
        </div>
      </div>
      <div class="tag esportes">Esportes</div>
    </div>

    <p class="caption">
      Treino de futebol concluído hoje! ⚽💪
    </p>

    <div class="post-image">
      <img src="https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?q=80&w=900" alt="">
    </div>

    <div class="post-actions">
      <span class="like-btn"><i class="fa-regular fa-heart"></i> 120</span>
      <span class="comment-btn"><i class="fa-regular fa-comment"></i> 12</span>
      <span class="share-btn"><i class="fa-solid fa-share-nodes"></i> Compartilhar</span>
    </div>
  `;

  // insere o novo post antes do botão "Carregar Mais"
  feed.insertBefore(newPost, document.querySelector(".load-more"));

  // adiciona interatividade ao novo post
  addPostActions(newPost);
});
