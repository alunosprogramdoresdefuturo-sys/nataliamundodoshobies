// ==========================================
// 1. SISTEMA UNIFICADO DO BOTÃO SEGUIR
// ==========================================
const followBtn = document.getElementById('followBtn');

followBtn.addEventListener('click', () => {
    const textSpan = followBtn.querySelector('span');
    const icon = followBtn.querySelector('i');

    if (followBtn.classList.contains('default')) {
        // Mudar para "Seguindo"
        followBtn.classList.remove('default');
        followBtn.classList.add('following');
        textSpan.textContent = 'Seguindo';
        icon.className = 'fa-solid fa-user-check';
    } else {
        // Retornar para "Seguir"
        followBtn.classList.remove('following');
        followBtn.classList.add('default');
        textSpan.textContent = 'Seguir';
        icon.className = 'fa-solid fa-user-plus';
    }
});

// ==========================================
// 2. SISTEMA DE CURTIR (CORAÇÃO VERMELHO)
// ==========================================
const likeBtn = document.getElementById('likeBtn');
let liked = false;

likeBtn.addEventListener('click', () => {
    const countSpan = likeBtn.querySelector('.count');
    let currentLikes = parseInt(countSpan.textContent);
    const icon = likeBtn.querySelector('i');

    if (!liked) {
        likeBtn.classList.add('liked');
        icon.className = 'fa-solid fa-heart'; // Coração preenchido
        countSpan.textContent = currentLikes + 1;
        liked = true;
    } else {
        likeBtn.classList.remove('liked');
        icon.className = 'fa-regular fa-heart'; // Coração vazio
        countSpan.textContent = currentLikes - 1;
        liked = false;
    }
});

// ==========================================
// 3. SEÇÃO DE COMENTÁRIOS, EMOJIS E ÁUDIO
// ==========================================
const commentBtn = document.getElementById('commentBtn');
const commentSection = document.getElementById('commentSection');
const emojiBtn = document.getElementById('emojiBtn');
const emojiPicker = document.getElementById('emojiPicker');
const commentInput = document.getElementById('commentInput');
const sendComment = document.getElementById('sendComment');
const commentsList = document.getElementById('commentsList');
const micBtn = document.getElementById('micBtn');

// Mostrar/Ocultar aba de comentários
commentBtn.addEventListener('click', () => {
    commentSection.classList.toggle('hidden');
    commentInput.focus();
});

// Mostrar/Ocultar seletor de emojis
emojiBtn.addEventListener('click', () => {
    emojiPicker.classList.toggle('hidden');
});

// Inserir emoji selecionado no input
emojiPicker.querySelectorAll('span').forEach(emoji => {
    emoji.addEventListener('click', () => {
        commentInput.value += emoji.textContent;
        emojiPicker.classList.add('hidden'); // fecha ao clicar
        commentInput.focus();
    });
});

// Enviar comentário na lista por clique ou Enter
function postNewComment() {
    const text = commentInput.value.trim();
    if (text !== '') {
        const commentDiv = document.createElement('div');
        commentDiv.className = 'single-comment';
        commentDiv.innerHTML = `<strong>Você</strong>: ${text}`;
        commentsList.prepend(commentDiv);
        commentInput.value = '';
    }
}
sendComment.addEventListener('click', postNewComment);
commentInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') postNewComment(); });

// Recurso do Microfone (API Web Speech Recognition)
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'pt-BR';

    micBtn.addEventListener('click', () => {
        micBtn.style.color = '#ff3a3a';
        commentInput.placeholder = "Ouvindo você...";
        recognition.start();
    });

    recognition.onresult = (event) => {
        const speechToText = event.results[0][0].transcript;
        commentInput.value += speechToText;
        micBtn.style.color = '#64748B';
        commentInput.placeholder = "Escreva um comentário...";
    };

    recognition.onerror = () => {
        micBtn.style.color = '#64748B';
        commentInput.placeholder = "Falha no áudio. Tente novamente.";
    };
} else {
    micBtn.addEventListener('click', () => { alert("Seu navegador não suporta gravação de voz."); });
}

// ==========================================
// 4. MENU DE COMPARTILHAMENTO
// ==========================================
const shareBtn = document.getElementById('shareBtn');
const shareMenu = document.getElementById('shareMenu');

shareBtn.addEventListener('click', () => {
    shareMenu.classList.toggle('hidden');
});

// ==========================================
// 5. SELEÇÃO DE ABAS DINÂMICAS (POSTS / SOBRE)
// ==========================================
const tabPosts = document.getElementById('tab-posts');
const tabAbout = document.getElementById('tab-about');
const contentPosts = document.getElementById('content-posts');
const contentAbout = document.getElementById('content-about');

tabPosts.addEventListener('click', () => {
    tabPosts.classList.add('active');
    tabAbout.classList.remove('active');
    contentPosts.classList.add('active');
    contentAbout.classList.add('hidden');
    contentPosts.classList.remove('hidden');
});

tabAbout.addEventListener('click', () => {
    tabAbout.classList.add('active');
    tabPosts.classList.remove('active');
    contentAbout.classList.add('active');
    contentPosts.classList.add('hidden');
    contentAbout.classList.remove('hidden');
});