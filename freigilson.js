// script.js

document.addEventListener("DOMContentLoaded", () => {
  // Botões de seguir/deixar de seguir
  const followBtn = document.querySelector(".follow-btn");
  const unfollowBtn = document.querySelector(".unfollow-btn");
  const followersCount = document.querySelector(".stats div:nth-child(2) strong");

  let isFollowing = false;
  let followers = 44800; // 44,8K convertido em número

  followBtn.addEventListener("click", () => {
    if (!isFollowing) {
      isFollowing = true;
      followers++;
      followersCount.textContent = formatFollowers(followers);
      followBtn.style.display = "none";
      unfollowBtn.style.display = "inline-block";
    }
  });

  unfollowBtn.addEventListener("click", () => {
    if (isFollowing) {
      isFollowing = false;
      followers--;
      followersCount.textContent = formatFollowers(followers);
      unfollowBtn.style.display = "none";
      followBtn.style.display = "inline-block";
    }
  });

  // Função para formatar seguidores (ex: 44,8K)
  function formatFollowers(num) {
    if (num >= 1000 && num < 1000000) {
      return (num / 1000).toFixed(1) + "K";
    } else if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    }
    return num;
  }

  // Alternância de abas
  const tabs = document.querySelectorAll(".tabs button");
  const postSection = document.querySelector(".post");

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      if (index === 0) {
        postSection.style.display = "block";
      } else {
        postSection.style.display = "none";
      }
    });
  });

  // Curtidas nos posts
  const likeBtn = document.querySelector(".actions .liked");
  let likes = 842;

  likeBtn.addEventListener("click", () => {
    if (likeBtn.classList.contains("active")) {
      likes--;
      likeBtn.classList.remove("active");
    } else {
      likes++;
      likeBtn.classList.add("active");
    }
    likeBtn.innerHTML = `<i class="fa-solid fa-heart"></i> ${likes}`;
  });
  // script.js

document.addEventListener("DOMContentLoaded", () => {
  // Botões de seguir/deixar de seguir
  const followBtn = document.querySelector(".follow-btn");
  const unfollowBtn = document.querySelector(".unfollow-btn");
  const followersCount = document.querySelector(".stats div:nth-child(2) strong");

  let isFollowing = false;
  let followers = 44800; // 44,8K convertido em número

  followBtn.addEventListener("click", () => {
    if (!isFollowing) {
      isFollowing = true;
      followers++;
      followersCount.textContent = formatFollowers(followers);
      followBtn.style.display = "none";
      unfollowBtn.style.display = "inline-block";
    }
  });

  unfollowBtn.addEventListener("click", () => {
    if (isFollowing) {
      isFollowing = false;
      followers--;
      followersCount.textContent = formatFollowers(followers);
      unfollowBtn.style.display = "none";
      followBtn.style.display = "inline-block";
    }
  });

  // Função para formatar seguidores (ex: 44,8K)
  function formatFollowers(num) {
    if (num >= 1000 && num < 1000000) {
      return (num / 1000).toFixed(1) + "K";
    } else if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    }
    return num;
  }

  // Alternância de abas
  const tabs = document.querySelectorAll(".tabs button");
  const postSection = document.querySelector(".post");

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      if (index === 0) {
        postSection.style.display = "block";
      } else {
        postSection.style.display = "none";
      }
    });
  });

// Curtidas nos posts
const likeBtn = document.querySelector(".actions .liked");
let likes = 842;

likeBtn.addEventListener("click", () => {
  if (likeBtn.classList.contains("active")) {
    likes--;
    likeBtn.classList.remove("active");
  } else {
    likes++;
    likeBtn.classList.add("active");
  }
  likeBtn.innerHTML = `<i class="fa-solid fa-heart"></i> ${likes}`;
});

});

});
